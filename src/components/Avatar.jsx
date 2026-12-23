export default function Avatar({p}){
  return p.foto?<img className="av" src={p.foto} alt={p.nombre}/>:<span className="av">{p.nombre[0]}</span>
}
export const Flame=({on,n})=><span className={'flame'+(on?' on':'')}><svg viewBox="0 0 24 24"><path d="M13 2c1 5 7 7 7 13a8 8 0 0 1-16 0c0-4 3-6 4-9 2 1 2 3 2 4 3-2 3-5 3-8z"/></svg>{n}</span>
