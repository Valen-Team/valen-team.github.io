import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
// Keep in step with docGroups in src/components/modern/shared.tsx; this order drives the previous / next links.
const sidebars: SidebarsConfig = {main: [
 {type:'category',label:'Getting started',collapsed:false,items:['valen/overview','valen/getting-started','valen/choosing','valen/agent-skill']},
 {type:'category',label:'Run and deploy',items:['valen/quickstart','valen/onnx','valen/gguf',{type:'category',label:'SGLang deployment',link:{type:'doc',id:'valen/sglang'},items:['valen/sglang-plugin','valen/sglang-image']},{type:'category',label:'vLLM deployment',link:{type:'doc',id:'valen/vllm'},items:['valen/vllm-plugin','valen/vllm-image']}]},
 {type:'category',label:'Fine-tune and evaluate',items:[{type:'category',label:'Fine-tuning',link:{type:'doc',id:'valen/training'},items:['valen/checkpoints','valen/checkpoint-inference']},'valen/calibration','valen/evaluation',{type:'category',label:'JevalKit',link:{type:'doc',id:'jevalkit/overview'},items:['jevalkit/quickstart','jevalkit/models','jevalkit/benchmarks']}]},
 {type:'category',label:'Concepts',items:['valen/architecture','valen/qwen-shared-state','valen/question-design','valen/bbox','valen/probabilities','valen/reliability','valen/decision-index','valen/known-limitations']},
 {type:'category',label:'Reference',items:[{type:'category',label:'API calls',collapsed:false,link:{type:'doc',id:'valen/api'},items:['valen/api/systemone','valen/api/decisions','valen/api/list-models','valen/api/data-handling']},'valen/data-format','valen/configuration']},
 'resources',{type:'link',label:'Community projects',href:'/#community-projects'},'contributing'
]};
export default sidebars;
