export function rank(items,previous){
 return [...new Map(items.map(x=>[x.name,x])).values()]
 .map(x=>({...x,delta:Number.isFinite(previous[x.name])?x.stars-previous[x.name]:null}))
 .sort((a,b)=>(b.delta??-Infinity)-(a.delta??-Infinity)||b.stars-a.stars).slice(0,10)
}
