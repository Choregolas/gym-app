const D='DLMMJVS'
export default function Chart({v,id='c'}){
  const avg=a=>a.reduce((x,y)=>x+y,0)/a.length, bad=avg(v.slice(-3))<avg(v.slice(0,4))
  const c=bad?'#ff4d6d':'#19d9ff',max=Math.max(60,...v),p=v.map((y,i)=>[30+i*44,110-y/max*95])
  const d=p.reduce((a,[x,y],i)=>i?a+`C${p[i-1][0]+22} ${p[i-1][1]} ${x-22} ${y} ${x} ${y}`:`M${x} ${y}`,'')
  return <svg className="chart" viewBox="0 0 310 132" style={{color:c}}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor={c} stopOpacity=".4"/><stop offset="1" stopColor={c} stopOpacity="0"/></linearGradient></defs>
    {[0,.25,.5,.75,1].map(k=><g key={k}><path className="gl" d={`M30 ${110-k*95}H294`}/><text x="13" y={113-k*95}>{Math.round(max*k)}</text></g>)}
    <path fill={`url(#${id})`} d={d+'L294 110L30 110Z'}/><path className="curve" pathLength="1" d={d}/>
    {p.map(([x],i)=><text key={i} x={x} y="128">{D[new Date(Date.now()-(6-i)*864e5).getDay()]}</text>)}
  </svg>
}
