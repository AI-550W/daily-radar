import {createRequire} from 'node:module'
import path from 'node:path'
const local={name:'local',setup(b){
 b.onResolve({filter:/.*/},args=>({path:args.kind==='entry-point'?path.resolve(args.path):createRequire(args.importer).resolve(args.path),namespace:'local'}))
 b.onLoad({filter:/.*/,namespace:'local'},args=>({contents:fs.readFileSync(args.path,'utf8'),loader:'jsx'}))
}}
import fs from 'node:fs'
import {build} from 'esbuild'
import postcss from 'postcss'
import tailwind from 'tailwindcss'
const data=JSON.parse(fs.readFileSync('data.json'))
const {css}=await postcss([tailwind({content:['./app.jsx']})]).process(fs.readFileSync('style.css','utf8'),{from:'style.css'})
const result=await build({plugins:[local],entryPoints:['app.jsx'],bundle:true,write:false,minify:true,define:{"process.env.NODE_ENV":JSON.stringify("production"),REPORT:JSON.stringify(data.map(({base,...report})=>report))}})
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/index.html','<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GitHub Daily Radar · 开源日报</title><style>'+css+'</style><body><div id="root"></div><script>'+result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')+'</script></body></html>')

