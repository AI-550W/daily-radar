import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Radar,Bookmark,Moon,Sun,Search,CalendarDays,ArrowUpRight,Star,Flame,Blocks,TrendingUp,ChevronDown,X} from 'lucide-react'
const days=REPORT
const tabs=['今日热门','AI Skills','潜力项目','我的收藏']
const icons=[Flame,Blocks,TrendingUp,Bookmark]
function stored(key,fallback){
 const [v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}})
 return [v,next=>{set(next);try{localStorage.setItem(key,JSON.stringify(next))}catch{}}]
}
function App(){
 const [tab,go]=useState(0),[index,pick]=useState(0),[q,search]=useState(''),[detail,show]=useState(null)
 const [dark,toggle]=stored('radar-dark',false),[saved,save]=stored('radar-bookmarks',[])
 const d=days[index], rows=d.lists[tab]||saved
 const note=['近 7 天新建仓库 · 按总星数排序（Trending 备用榜）','agent-skills 主题 · 总星前 100 名候选','近 30 天新建仓库 · 总星前 100 名候选','保存在当前浏览器 · 数据截至收藏时'][tab]
 const rule=tab===0&&!d.fallback?'GitHub Trending · 每日榜':note+([1,2].includes(tab)?rows.some(x=>x.delta!=null)?' · 优先按较昨日净增排序':' · 暂无昨日对照，按总星排序':'')
 const results=rows.filter(x=>[x.name,x.zh,x.desc,x.lang].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 return <div className={dark?'night screen':'screen'}>
 <header><div className="wrap flex items-center justify-between"><b className="flex items-center gap-2"><Radar size={28} color="#15ac86"/>GitHub Daily Radar</b>
 <div className="flex items-center gap-3"><label className="flex items-center gap-2"><CalendarDays size={16}/><select aria-label="历史日报" value={index} onChange={e=>{pick(+e.target.value);if(tab===3)go(0);search('')}}>{days.map((x,i)=><option key={i} value={i}>{x.date}</option>)}</select></label>
 <button aria-label="切换主题" onClick={()=>toggle(!dark)}>{dark?<Sun/>:<Moon/>}</button></div></div></header>
 <main className="wrap pb-12">
 <section><div className="scope"><i/><i/><i/></div><small>GITHUB  /  DAILY DISCOVERY</small><h1>开源风向标</h1>
 <p>每日精选 · 北京时间 {new Date(d.time).toLocaleTimeString('zh-CN',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit'})} 采集</p></section>
 <div className="tools flex justify-between items-center flex-wrap gap-4"><nav className="flex">{tabs.map((t,i)=>{const Icon=icons[i];return <button key={i} className={tab===i?'on':''} onClick={()=>{go(i);search('')}}><Icon size={17}/>{t}{i===3?' '+saved.length:''}</button>})}</nav>
 <label className="search flex gap-2 items-center"><Search size={17}/><input type="search" placeholder="搜索项目、语言或关键词" value={q} onChange={e=>search(e.target.value)}/></label></div>
 <div className="muted my-4 text-sm">{rule}</div>
 {results.map(x=>{
 const marked=saved.some(y=>y.name===x.name),url='https://github.com/'+x.name
 return <article key={x.name}>
 <strong>{String(rows.indexOf(x)+1).padStart(2,'0')}</strong>
 <div className="min-w-0"><button className="name" onClick={()=>show(x)}><span>{x.name.split('/')[0]} / </span>{x.name.split('/')[1]}</button>
 <p>{x.zh||x.desc||'仓库未提供简介'}</p>
 <div className="flex flex-wrap gap-4 items-center text-sm muted">{x.lang&&<span>● {x.lang}</span>}<span className="flex gap-1 items-center"><Star size={15}/>{x.stars.toLocaleString('en-US')}</span>{x.delta!=null&&<em>今日 {x.delta>=0?'+':''}{x.delta}</em>}<button onClick={()=>show(x)}>详情 <ChevronDown className="inline" size={14}/></button></div></div>
 <div className="actions flex gap-3"><button aria-label={marked?'取消收藏':'收藏'} onClick={()=>save(marked?saved.filter(y=>y.name!==x.name):[x,...saved])}><Bookmark fill={marked?'#16bc92':'none'}/></button><a aria-label="访问 GitHub" href={url} target="_blank" rel="noreferrer"><ArrowUpRight/></a></div>
 </article>})}
 {!results.length&&<p className="text-center p-12">{q?'没有匹配的项目':'点击项目右侧的书签即可收藏'}</p>}
 {detail&&<dialog ref={el=>{if(el&&!el.open)el.showModal()}} onClose={()=>show(null)}><button aria-label="关闭" className="float-right" onClick={()=>show(null)}><X/></button><b>{detail.name}</b><p>{detail.zh}</p><p>{detail.desc||'仓库未提供简介'}</p><p>{detail.created&&'创建于 '+detail.created} · {detail.stars} Stars</p><a href={'https://github.com/'+detail.name} target="_blank" rel="noreferrer">访问 GitHub ↗</a></dialog>}
 </main></div>
}
createRoot(document.getElementById('root')).render(<App/>)
