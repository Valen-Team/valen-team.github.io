// Usage: node probe-voice-boundaries.mjs /path/to/open-skydive
// Local PCM replay with the project's GeminiLive and an in-memory socket.
// No microphone, provider, system input, screen capture, speech or model.
import { EventEmitter } from 'node:events'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
if (!process.argv[2]) throw new Error('Usage: node probe-voice-boundaries.mjs /path/to/open-skydive')
const file = resolve(process.argv[2], 'desktop/gemini-live.mjs')
const sha256 = createHash('sha256').update(readFileSync(file)).digest('hex')
const { GeminiLive } = await import(pathToFileURL(file).href)
class MemorySocket extends EventEmitter {
  readyState = 1
  bufferedAmount = 0
  send() {}
  close() { this.readyState = 3 }
}

// Input coordinates are milliseconds of a 16 kHz PCM signal.
function replay(speed, blockMs, spans) {
  const lastEnd = spans.at(-1)[1]
  const samples = new Float32Array(16 * (lastEnd + 1000))
  for (const [start, end] of spans) samples.fill(0.12, 16 * start, 16 * end)
  let t = 0
  const voice = [], bargeIn = []
  const live = new GeminiLive({ speed, geminiKey: 'offline-dummy' }, {
    ready() {},
    bargeIn() { bargeIn.push(t) },
    voice() { voice.push(t) },
    error(error) { throw new Error(String(error)) },
  }, MemorySocket)
  try {
    assert.equal(live.sampleRate, 16000)
    live.socket.emit('open')
    live.receive({ setupComplete: {} })
    live.setMic(true)
    for (t = blockMs; t <= lastEnd + 1000; t += blockMs) {
      live.audio(samples.subarray(16 * (t - blockMs), 16 * t))
    }
    return { bargeIn, voice }
  } finally {
    live.close()
  }
}

const trials = []
for (const speed of ['fast', 'normal']) {
  for (const blockMs of [10, 20, 40]) {
    const runs = Array.from({ length: 40 }, (_, offset) => {
      const end = 1000 + offset
      const { voice } = replay(speed, blockMs, [[0, end]])
      assert.equal(voice.length, 1)
      return voice[0] - end
    })
    const pause = replay(speed, blockMs, [[0, 600], [1040, 1440]])
    trials.push({
      speed, blockMs,
      singleBurst1000ms: replay(speed, blockMs, [[0, 1000]]),
      trailingSilence: {
        min: Math.min(...runs), mean: runs.reduce((a, b) => a + b, 0) / runs.length, max: Math.max(...runs),
      },
      pause440ms: pause,
    })
  }
}
console.log(JSON.stringify({
  module: 'desktop/gemini-live.mjs', sha256, node: process.version,
  units: 'ms on synthetic PCM timeline. No network or wall-clock latency measurement.',
  signal: '16 kHz mono Float32, 0.12 or 0. Single burst ends at each integer ms from 1000 through 1039. Pause test uses [0,600) and [1040,1440).',
  trials,
}, null, 2))
