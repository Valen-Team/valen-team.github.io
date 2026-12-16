// Draw the Open Skydive cover in both languages. Requires only Node.
import {writeFileSync} from 'node:fs';

const ink = '#22201c', paper = '#f8f1e3', white = '#fff', blue = '#8fb0de';
const pale = '#e4ecf7', gold = '#edc25e', orange = '#e39a5b', green = '#8fc2a0';
const path = (d, fill='none', w=4, stroke=ink) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const circle = (x,y,r,fill,w=4) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke-width="${w}"/>`;
const group = (transform, body) => `<g transform="${transform}">${body}</g>`;
const label = (x,y,s,size=28,weight=650,color=ink) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" stroke="none">${s}</text>`;

// The sound bars are illustrative and do not encode measured timing.
function voice(phrase) {
  const bars = [3,5,13,9,22,30,13,16,6,3,11,26,35,22,11,4,3,6,15,21,12,27,14,6,2];
  return `
  <g transform="rotate(-9 81 73)">
    ${path('M62 52C62 22 102 23 102 53L102 81C102 108 62 107 62 81Z',gold)}
    ${path('M63 55L74 55 M62 66L74 66 M102 55L91 55 M102 66L91 66', 'none',3)}
    ${path('M50 78C49 126 115 124 114 78M81 114V130M63 130Q81 129 99 130','none',5)}
  </g>
  ${bars.map((a,i)=>path(`M${140+i*8} ${77-a}l-.4 ${2*a}`,'none',5.5,
    i>=10 && i<=15?'#b54b25':'#3d63a8')).join('')}
  ${path('M394 38Q598 36 849 38C880 38 895 54 895 78Q896 116 851 117Q608 118 391 116C360 116 342 89 359 66L337 43L375 46Q382 38 394 38Z',ink)}
  ${path('M388 32Q586 30 844 32C875 32 889 48 889 72Q890 110 845 111Q597 112 385 110C354 110 337 83 353 60L331 37L369 40Q376 32 388 32Z',white)}
  ${label(616,84,phrase,35,650)}
  ${path('M76 153Q78 208 114 224','none',4.5)}
  ${path('M117 226L94 225L104 206Z',ink,2)}
  ${path('M914 55L927 44M917 74L935 73M914 91L929 103','none',4)}
  `;
}

function listener() {
  return `
  ${circle(232,299,132,'#efdfbc',0)}
  ${circle(232,299,113,paper,0)}
  ${path('M87 327Q77 338 83 353M66 326Q54 341 61 357M363 175L370 157M378 189L396 179')}
  <g transform="rotate(-5 233 278)">
    <!-- Torso and arms -->
    ${path('M186 349Q156 346 144 374L125 407Q117 422 136 427Q150 430 158 411L181 380L186 349Z',blue)}
    ${path('M272 354Q298 358 317 367Q330 370 340 355L351 338Q369 330 378 350Q367 389 339 399C316 406 285 395 271 383Z',blue)}
    ${circle(323,385,11,orange)}
    ${path('M341 348L349 327L352 308Q356 297 366 303L394 317Q407 324 393 334L380 335Q388 353 369 363Z',gold)}
    ${path('M169 369Q169 353 189 353L263 352Q285 352 286 371L279 414Q277 429 258 429L190 428Q173 426 173 408Z',blue)}
    ${path('M198 361L257 360Q268 361 268 374L266 401Q266 412 252 412L202 412Q190 412 190 401V371Q190 362 198 361Z',white,3)}
    ${path('M204 385L213 385L218 375L227 398L235 379L240 385L252 385','none',4.5,'#3d63a8')}
    ${path('M205 329L205 356Q227 365 250 355L250 332Z',orange)}
    <!-- Over-ear headset -->
    ${path('M134 262Q134 166 228 166C296 165 329 200 329 264L309 263C307 219 289 186 231 186Q156 187 153 263Z',gold)}
    ${path('M212 215L205 150','none',5)}
    ${circle(204,148,13,'#dc7045')}
    ${path('M167 208Q230 201 285 208Q317 211 318 242L317 303Q316 342 278 343L174 344Q132 343 132 306L131 248Q131 213 167 208Z',blue,5)}
    ${path('M179 226Q232 221 280 226Q303 228 302 250L301 290Q300 316 271 317L179 316Q154 314 154 293L154 249Q154 229 179 226Z',ink)}
    ${path('M192 259Q194 249 204 250Q215 251 214 262L213 275Q213 286 202 285Q191 284 191 273Z M258 260Q259 248 270 250Q281 251 280 262V275Q279 286 269 285Q257 285 258 273Z','#a6e8d6',0)}
    ${path('M226 286Q235 297 245 286','none',4,white)}
    ${path('M170 259Q167 241 186 240','none',4,'#75716b')}
    ${path('M122 244Q110 244 110 258L110 295Q110 306 122 306L141 306Q148 305 147 295V254Q147 244 138 244Z',orange)}
    ${path('M322 242Q313 242 313 251V294Q313 304 324 304L336 304Q346 304 346 292L345 254Q345 242 335 242Z',orange)}
    ${path('M123 259V291M334 257V289M186 330L205 330M215 330L219 330','none',3)}
  </g>`;
}

function desktop() {
  const frame = 'M625 159Q753 157 882 159Q905 159 905 182Q907 285 905 396Q904 417 883 417Q759 419 622 417Q600 417 600 393Q599 296 600 183Q600 159 625 159Z';
  return `
  ${group('translate(7 7)',path(frame,ink))}
  ${path(frame,white)}
  ${path('M600 206L600 181Q600 159 624 159Q759 157 882 159Q905 159 905 181L905 205Q746 206 600 206Z',blue)}
  ${circle(624,183,6,'#e18b75',3)}${circle(645,183,6,gold,3)}${circle(666,183,6,green,3)}
  ${path('M718 183Q792 182 881 183','none',6,white)}
  ${path('M628 231Q741 230 871 231L871 284L628 284Z','#fff2c6',0)}
  ${path('M644 266C645 243 677 243 679 266Z',orange,3)}
  ${path('M638 266H684M661 238V243M641 247L645 251M681 247L677 251M648 273H675','none',3)}
  ${label(758,267,'Sunset',29,700)}
  ${path('M661 297L640 326L650 326L642 337H680L672 326H681Z',green,3)}
  ${path('M661 337L661 343','none',3)}
  ${label(754,331,'Forest',29,570)}
  ${path('M641 364Q664 363 681 364L681 393L641 393Z',pale,3)}
  ${path('M642 365L661 380L680 365','none',3)}
  ${label(750,389,'Inbox',29,570)}
  ${path('M801 223C713 214 612 222 612 256C611 296 725 298 819 291C911 284 901 230 818 224L765 221','none',4.5,'#b3361f')}
  ${path('M831 264L854 358L872 333L897 373L919 359L891 320L925 315Z',ink)}
  ${path('M826 257L849 351L867 326L892 366L914 352L886 313L920 308Z',gold,4.5)}
  ${path('M833 245L841 233M849 257L865 254M816 282L820 273','none',4)}
  `;
}

function draw(zh) {
  const t = (en,cn)=>zh?cn:en;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="528" viewBox="0 0 960 528" role="img" aria-labelledby="title desc" lang="${t('en','zh-Hans')}">
<title id="title">${t('Open Skydive listens while acting','Open Skydive 边听边操作')}</title>
<desc id="desc">${t('A voice command continues as the agent prepares a click on Sunset. Approval and a target recheck precede the click. The agent observes the screen again.','语音指令还没说完，助手就开始准备点击 Sunset。经用户确认并复查目标后，助手点击按钮，再看屏幕。')}</desc>
<rect width="960" height="528" fill="${paper}"/>
<g stroke="${ink}" stroke-linecap="round" stroke-linejoin="round" text-anchor="middle" font-family="Avenir Next, Avenir, Helvetica Neue, PingFang SC, Microsoft YaHei, sans-serif">
  ${voice(t('“Click Sunset, then…”','“点一下 Sunset，然后……”'))}
  ${listener()}
  ${desktop()}
  ${label(228,475,t('Listen and plan','边听边准备'),30,700)}
  ${label(489,210,t('Approve','用户确认'),28,700)}
  ${label(489,245,t('and recheck','复查目标'),27,700)}
  ${path('M417 299L550 299L550 284L584 310L550 336L550 321L417 321Z',gold)}
  ${circle(486,310,33,green)}
  ${path('M471 309L482 320L503 298','none',7)}
  ${path('M757 440C750 524 478 524 430 374','none',4.2)}
  ${path('M425 366L447 385L424 393Z',ink,2)}
  ${label(593,462,t('Look again','再看屏幕'),28,650)}
</g></svg>`;}
for (const lang of ['en','zh']) {
  writeFileSync(new URL(`../static/img/blogs/duplex-${lang}.svg`,import.meta.url),draw(lang==='zh').replace(/^ +$/gm,'')+'\n');
}
