export default function Avatar({p}){
  return p.foto?<img className="av" src={p.foto} alt={p.nombre}/>:<span className="av">{p.nombre[0]}</span>
}
// amarilla, naranja (30), morada (60), azul (100), turquesa (200)
const etapa=n=>n>=200?5:n>=100?4:n>=60?3:n>=30?2:1
export const Flame=({on,n})=><span className={'flame e'+etapa(n)+(on?' on':'')} title={n+' días de racha'}><svg viewBox="0 0 24 24"><path d="M13 2c1 5 7 7 7 13a8 8 0 0 1-16 0c0-4 3-6 4-9 2 1 2 3 2 4 3-2 3-5 3-8z"/><path className="nucleo" d="M12 12c1 3 4 3.500 4 6.500a4 4 0 0 1-8 0c0-3 3-3.500 4-6.500z"/></svg>{n}</span>
