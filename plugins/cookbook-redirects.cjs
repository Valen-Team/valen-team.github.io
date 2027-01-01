// Keep historical page and Markdown URLs usable after the product split.
const {mkdirSync, writeFileSync, existsSync, copyFileSync, readdirSync} = require('node:fs');
const {join, dirname} = require('node:path');

const LEGACY_NEWS_SLUGS = [
  'introducing-valen',
  'valen-multimodal',
  'valen-deployment',
  'jevalkit-leaderboard',
  'valen-decision-1.5',
  'roller-technical-report',
  'valen-decision-1.5-technical-report',
  'introducing-open-skydive',
];
const LEGACY_BLOGS_SLUGS = ['open-skydive-duplex'];

function writeRedirect(outDir, fromRel, target, zh) {
  const dir = join(outDir, fromRel);
  mkdirSync(dir, {recursive: true});
  writeFileSync(
    join(dir, 'index.html'),
    `<!doctype html><html lang="${zh ? 'zh-CN' : 'en'}"><head><meta charset="utf-8"><title>Moved</title><script>location.replace(${JSON.stringify(target)}+location.search+location.hash)</script><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="https://valen-team.github.io${target}"></head><body><a href="${target}">Continue to ${target}</a></body></html>`,
  );
}

const destinations = {
  'valen/cookbook': ["cookbook", "valen/docs/examples", "cookbook/migration", "cookbook/validation", "docs/resources"],
  'valen/cookbook/inference': ["cookbook/api-quickstart", "cookbook/api_quickstart", "cookbook/api_quickstart_zh", "cookbook/local-inference", "cookbook/local_inference", "cookbook/local_inference_zh"],
  'valen/cookbook/routing': ["valen/docs/examples/routing", "cookbook/ticket-routing", "cookbook/unknown-categories", "cookbook/skill-support-router"],
  'valen/cookbook/actions': ["cookbook/function-calling", "cookbook/value-extraction"],
  'valen/cookbook/evidence': ["valen/docs/examples/evidence", "cookbook/citation-check", "cookbook/rerank", "cookbook/llm-guardrails"],
  'valen/cookbook/images': ["valen/docs/examples/images", "cookbook/composite-scoring", "cookbook/document-check", "cookbook/product-screening"],
  'valen/cookbook/video': ["valen/docs/examples/video", "cookbook/event-monitoring", "cookbook/video-tagging"],
  'valen/cookbook/adapt': ["cookbook/domain-finetuning", "cookbook/calibrated-routing"],
  'community': ["docs/contributing", "projects"],
  'valen/docs': ["docs", "docs/valen/getting-started", "docs/valen", "valen/docs/quickstart"],
  'valen/docs/models/how-it-works': ["docs/valen/architecture", "docs/valen/known-limitations", "docs/valen/qwen-shared-state"],
  'valen/docs/training/checkpoints': ["docs/valen/checkpoints", "docs/valen/checkpoint-inference"],
  'valen/docs/deploy/backends': ["docs/valen/sglang-image", "docs/valen/sglang-plugin", "docs/valen/sglang", "docs/valen/vllm-image", "docs/valen/vllm-plugin", "docs/valen/vllm"],
  'valen/docs/api': ["docs/valen/agent-skill", "docs/valen/api/data-handling", "docs/valen/api/decisions", "docs/valen/api", "docs/valen/api/list-models", "docs/valen/api/systemone"],
  'valen/docs/models': ["docs/valen/choosing"],
  'valen/docs/locate': ["docs/valen/bbox"],
  'valen/docs/probabilities': ["docs/valen/calibration", "docs/valen/probabilities", "docs/valen/question-design"],
  'valen/docs/local': ["docs/valen/gguf", "docs/valen/onnx", "docs/valen/quickstart"],
  'valen/docs/training': ["docs/valen/configuration", "docs/valen/data-format", "docs/valen/training"],
  'valen/docs/evaluation': ["docs/valen/decision-index", "docs/valen/evaluation", "docs/valen/reliability", "reliability"],
  'valen-skydive/demo': ["open-skydive/demo"],
  'skydive': ["open-skydive", "valen-skydive"],
  'skydive/docs/reference/benchmark': ["open-skydive/reference/benchmark", "valen-skydive/reference/benchmark"],
  'skydive/docs/reference/observations': ["open-skydive/reference/observations", "valen-skydive/reference/observations"],
  'skydive/docs/reference/performance': ["open-skydive/reference/performance", "valen-skydive/reference/performance"],
  'skydive/docs/reference/testing': ["open-skydive/reference/testing", "valen-skydive/reference/testing"],
  'skydive/docs/start/mcp': ["open-skydive/start/mcp", "valen-skydive/start/mcp"],
  'skydive/docs/start/models-and-privacy': ["open-skydive/start/models-and-privacy", "valen-skydive/start/models-and-privacy"],
  'skydive/docs/start/packaging': ["open-skydive/start/packaging", "valen-skydive/start/packaging"],
  'skydive/docs/start/quickstart': ["open-skydive/start/quickstart", "valen-skydive/start/quickstart", "skydive/docs/quickstart"],
  'roller/docs/scoring': ["roller/benches/bench-format"],
  'roller/docs/benchmarks': ["roller/benches/benchmark-standard", "roller/benches/qwenclawbench-evaluation-2026-09-17", "roller/benches/wildclawbench", "roller/cookbook", "roller/cookbook/wildclawbench-open-models"],
  'roller/docs/benchmarks/vision': ["roller/benches/vials", "roller/benches/zerobench"],
  'roller/docs/benchmarks/catalog': ["roller/benches/claw-eval", "roller/benches/clawbench", "roller/benches/clawprobench", "roller/benches/pinchbench", "roller/benches/qwenclawbench", "roller/benches/skillsbench", "roller/benches/swebench-pro"],
  'roller/docs/harnesses': ["roller/harnesses/tool-availability"],
  'roller/docs/harnesses/setup': ["roller/harnesses/claude-code-configuration", "roller/harnesses/codex-configuration", "roller/harnesses/deepseek-configuration", "roller/harnesses/hermes-configuration", "roller/harnesses/openclaw-configuration", "roller/harnesses/opencode-configuration", "roller/harnesses/pi-configuration", "roller/harnesses/stirrup-configuration"],
  'roller/docs/cli': ["roller/start/cli-reference"],
  'roller/docs/collect': ["roller/start/docker-builds", "roller/start/getting-started"],
  'roller/docs': ["roller/start/introduction", "roller/traces/import", "roller/docs/quickstart"],
  'roller/docs/export/traces': ["roller/traces/trajectory-outputs", "roller/traces/token-ids", "roller/traces/subagent-capture-protocol"],
  'roller/docs/tasks': ["roller/tasks/task-bundle-and-storage", "roller/tasks/task-format", "roller/tasks/user-simulator"],
  'roller/docs/export': ["roller/traces/sft-format", "roller/traces/thinking-verification-matrix"],
  'roller/docs/viewer': ["roller/traces/viewer"],
  'valen': ["", "minimal", "about", "concept"],
  'docs/jevalkit/benchmarks': ["benchmarks"],
};

module.exports = function cookbookRedirects(context) {
  const zh = context.i18n.currentLocale === 'zh-Hans';
  const prefix = zh ? '/zh-Hans' : '';
  return {
    name: 'cookbook-filename-redirects',
    postBuild({outDir}) {
      const aliases = {...destinations};
      for (const entry of readdirSync(join(outDir, 'release'), {withFileTypes: true})) {
        if (entry.isDirectory() && entry.name.startsWith('open-skydive-')) {
          aliases['release/' + entry.name] = ['release/' + entry.name.replace(/^open-/, 'valen-')];
        }
      }
      for (const [target, paths] of Object.entries(aliases)) {
        const markdown = join(outDir, target + '.md');
        for (const path of paths) {
          const chinese = zh || path.endsWith('_zh');
          writeRedirect(outDir, path, `${chinese ? '/zh-Hans' : ''}/${target}/`, chinese);
          if (path && existsSync(markdown)) {
            const old = join(outDir, path + '.md');
            mkdirSync(dirname(old), {recursive: true});
            copyFileSync(markdown, old);
          }
        }
      }
      // The old product overviews also had downloadable Markdown.
      for (const product of ['roller', 'skydive']) {
        const old = product === 'roller' ? 'roller' : 'valen-skydive';
        copyFileSync(join(outDir, product, 'docs.md'), join(outDir, old + '.md'));
      }
      writeFileSync(join(outDir, 'docs/contributing.md'), `[Community](https://valen-team.github.io${prefix}/community/)\n`);
      for (const legacy of ['news', 'blogs']) {
        writeRedirect(outDir, legacy, `${prefix}/blog/`, zh);
        writeRedirect(outDir, join(legacy, 'tags'), `${prefix}/blog/tags/`, zh);
      }
      for (const slug of LEGACY_NEWS_SLUGS) {
        writeRedirect(outDir, join('news', slug), `${prefix}/blog/${slug}/`, zh);
      }
      for (const slug of LEGACY_BLOGS_SLUGS) {
        writeRedirect(outDir, join('blogs', slug), `${prefix}/blog/${slug}/`, zh);
      }
    },
  };
};
