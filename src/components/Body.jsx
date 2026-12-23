const F=[['Hombro','hombro_ant',60,84,10,12],['Pecho','pecho',83,92,15,13],['Brazo','biceps',46,122,8,18],['Brazo','antebrazo',42,170,7,21],['Core','abdominales',100,147,12,32],['Core','oblicuos',80,150,6,26],['Pierna','cuadriceps',85,243,13,50],['Pierna','gemelos',82,336,8,30]]
const B=[['Espalda','trapecio',100,78,18,22],['Hombro','hombro_post',58,86,10,12],['Espalda','dorsal',82,120,13,27],['Brazo','triceps',46,122,8,18],['Espalda','espalda_baja',100,164,16,15],['Pierna','gluteos',86,205,14,15],['Pierna','isquios',86,260,12,37],['Pierna','gemelos',83,336,9,28]]
export const color=s=>s==null?'#262626':s<.08?'#4ade80':s<.3?'#e6ff2a':s<.6?'#fb923c':'#ef4444'
export default function Body({p,back}){
  const fem=p.sexo==='F'
  const half=<g>
    <path className="sil" d={`M100 56 L${fem?72:66} 66 L${fem?80:72} 130 L${fem?84:78} 160 L${fem?68:76} 190 L72 262 L76 384 H94 L100 200Z`}/>
    <path className="sil" d="M70 68 Q46 70 42 92 L34 204 H49 L70 104Z"/>
    {(back?B:F).map(([,id,x,y,rx,ry])=>{const m=p.musculos[id];return <ellipse key={id} cx={x} cy={y} rx={rx} ry={ry} fill={color(m?.series?m.score:null)}><title>{id.replace('_',' ')} {m?.series?Math.round(Math.min(m.score,1)*100):0}%</title></ellipse>})}
  </g>
  return <svg viewBox="0 0 200 392" className="body"><circle className="sil" cx="100" cy="30" r="18"/>{half}<g transform="matrix(-1 0 0 1 200 0)">{half}</g></svg>
}
