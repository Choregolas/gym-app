const DIA='DLMMJVS'
export default function Chart({v,c,id}){
  const max=Math.max(100,...v),pts=v.map((y,i)=>[14+i*47,100-y/max*85])
  const d=pts.reduce((a,[x,y],i)=>{if(!i)return`M${x} ${y}`;const[px,py]=pts[i-1];return a+`C${px+23} ${py} ${x-23} ${y} ${x} ${y}`},'')
  return <svg className="chart" viewBox="0 0 310 122" style={{color:c}}>
    <defs><linearGradient id={'g'+id} x1="0" y1="0" x2="0" y2="1"><stop stopColor={c} stopOpacity=".45"/><stop offset="1" stopColor={c} stopOpacity="0"/></linearGradient></defs>
    {[15,43,71,100].map(y=><path key={y} className="gl" d={`M14 ${y}H296`}/>)}
    <path fill={`url(#g${id})`} d={d+'L296 100L14 100Z'}/><path className="curve" pathLength="1" d={d}/>
    {pts.map(([x],i)=><text key={i} x={x} y="117">{DIA[new Date(Date.now()-(6-i)*864e5).getDay()]}</text>)}
  </svg>
}
