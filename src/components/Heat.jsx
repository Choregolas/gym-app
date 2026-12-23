const M=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']
export default function Heat({v}){
  const dias=v.slice(-(52*7+new Date().getDay()+1))
  const fecha=i=>{const d=new Date();d.setDate(d.getDate()-(dias.length-1-i));return d}
  const semanas=Array.from({length:53},(_,w)=>{const d=fecha(w*7);return !w||d.getMonth()!==fecha((w-1)*7).getMonth()?M[d.getMonth()]:''})
  return <><div className="gh"><div className="dias"><span/>{['','Lun','','Mié','','Vie',''].map((d,i)=><span key={i}>{d}</span>)}</div>
    <div className="scroll" ref={e=>{if(e)e.scrollLeft=e.scrollWidth}}>
      <div className="meses">{semanas.map((m,i)=><span key={i}>{m}</span>)}</div>
      <div className="celdas">{dias.map((x,i)=><i key={i} className={'l'+(x?Math.min(4,Math.ceil(x/30)):0)} title={`${fecha(i).toLocaleDateString('es-CL')}: ${x} XP`}/>)}</div>
    </div></div>
    <div className="ley">Menos{[0,1,2,3,4].map(n=><i key={n} className={'l'+n}/>)}Más</div></>
}
