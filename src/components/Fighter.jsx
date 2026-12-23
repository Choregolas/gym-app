import {imc,puntajes} from '../lib/logic'
const seg=(l,a,b)=>`M${-a} 0C${-a*1.35} ${l*.35} ${-b} ${l*.7} ${-b} ${l}Q0 ${l+b} ${b} ${l}C${b} ${l*.7} ${a*1.35} ${l*.35} ${a} 0Q0 ${-a} ${-a} 0Z`
export default function Fighter({p,cls,color}){
  const f=p.sexo==='F',h=(p.altura||(f?162:175))/175,bmi=+imc(p)||22,s=puntajes(p)
  const fat=Math.max(.8,Math.min(1.5,1+(bmi-22)*.04)),m=x=>1+x/350
  const sh=(f?19:26)*m(s.Espalda)*Math.sqrt(fat),waist=(f?12:15)*fat**1.6,hip=(f?21:17)*fat
  const skin='url(#skin)'
  const Arm=({side,x})=><g transform={`translate(${x} -172)`} className={'arm '+side}><g className="sh">
    <path fill={skin} d={seg(36,(f?6:8.5)*fat*m(s.Brazo),(f?4:5.5)*fat)}/>
    <g transform="translate(0 36)"><g className="el"><path fill={skin} d={seg(32,(f?5:6.5)*fat,(f?3:4)*fat)}/><ellipse cy="39" rx="10" ry="11" fill={color}/><path d="M-6 30H6" stroke="#fff" strokeWidth="4"/></g></g></g></g>
  const Leg=({side,x})=><g transform={`translate(${x} -98)`} className={'leg '+side}><g className="sh">
    <path fill={skin} d={seg(48,(f?11:11.5)*fat*m(s.Pierna),(f?6:7)*fat)}/><path fill={color} d={seg(24,13*fat*m(s.Pierna),10*fat)}/>
    <g transform="translate(0 48)"><g className="el"><path fill={skin} d={seg(44,7.5*fat*m(s.Pierna),4*fat)}/><path fill="#ddd" d="M-6 36H6L17 49H-7Z"/></g></g></g></g>
  return <g className={cls}><g transform={`scale(${h*.98})`}>
    <Arm side="back" x={-sh*.6}/><Leg side="back" x={-hip*.45}/><Leg side="front" x={hip*.45}/>
    <path fill={skin} d={`M-7 -192H7L8 -182Q${sh} -181 ${sh} -171C${sh} -150 ${waist} -140 ${waist} -124Q${waist} -112 ${hip} -100L0 -88L${-hip} -100Q${-waist} -112 ${-waist} -124C${-waist} -140 ${-sh} -150 ${-sh} -171Q${-sh} -181 -8 -182Z`}/>
    {f?<path fill={color} d={`M${-sh*.85} -170H${sh*.85}L${waist+2} -146H${-waist-2}Z`}/>:<path className="def" d={`M${-sh*.7} -158Q${-sh*.3} -150 0 -159Q${sh*.3} -150 ${sh*.7} -158M0 -178V-112${bmi<26?'M-8 -142H8M-8 -130H8M-7 -119H7':''}`}/>}
    <path fill={color} d={`M${-waist-2} -112H${waist+2}L${hip+2} -94L0 -84L${-hip-2} -94Z`}/>
    <ellipse cy="-204" rx={13*Math.sqrt(fat)} ry="16" fill={skin}/>
    <path fill="#2b1a12" d={f?'M-14 -204Q-16 -224 2 -222Q17 -220 14 -208Q4 -215 -6 -212Q-12 -204 -14 -196Q-36 -192 -30 -166Q-24 -190 -14 -196Z':'M-14 -206Q-15 -224 3 -222Q18 -220 14 -209Q0 -216 -14 -206Z'}/>
    <path d="M5 -204h4M5 -196q3 1 5 0" stroke="#3a2015" strokeWidth="2" fill="none"/>
    <Arm side="front" x={sh*.6}/>
  </g></g>
}
