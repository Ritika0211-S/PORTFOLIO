import {createContext,useContext,useEffect,useState,type ReactNode} from 'react'
import {Link} from 'react-router-dom'
import {motion,useMotionValue,useSpring,AnimatePresence} from 'framer-motion'
import type {Lang,Dict,PID} from './data'
export const ease=[0.22,1,0.36,1] as const
export const Ctx=createContext<{lang:Lang;t:Dict;setLang:(l:Lang)=>void}>(null as never)
export const useT=()=>useContext(Ctx)

export function Words({text,className='',delay=0}:{text:string;className?:string;delay?:number}){
  return <span className={className} aria-label={text}>{text.split(' ').map((w,i)=>(
    <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[.12em] -mb-[.12em] mr-[.22em]">
      <motion.span className="inline-block" initial={{y:'115%'}} whileInView={{y:0}} viewport={{once:true}} transition={{duration:.9,ease,delay:delay+i*.06}}>{w}</motion.span></span>))}</span>
}
export function Fade({children,className='',delay=0}:{children:ReactNode;className?:string;delay?:number}){
  return <motion.div className={className} initial={{opacity:0,y:36}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.8,ease,delay}}>{children}</motion.div>
}
export function Magnetic({children}:{children:ReactNode}){
  const x=useMotionValue(0),y=useMotionValue(0),sx=useSpring(x,{stiffness:220,damping:16}),sy=useSpring(y,{stiffness:220,damping:16})
  return <motion.div className="inline-block" style={{x:sx,y:sy}}
    onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.28);y.set((e.clientY-r.top-r.height/2)*.28)}}
    onMouseLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.div>
}
type BP={to?:string;href?:string;children:ReactNode;variant?:'solid'|'ghost'|'light';ext?:boolean}
export function Btn({to,href,children,variant='solid',ext}:BP){
  const cls='inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-grotesk font-medium border transition-colors '+(variant==='solid'?'bg-cobalt border-cobalt text-white hover:bg-white hover:text-navy':variant==='light'?'border-ink/40 text-ink hover:bg-ink hover:text-paper':'border-white/30 text-ivory hover:bg-white/10')
  return <Magnetic>{to?<Link to={to} className={cls}>{children}</Link>:<a href={href} className={cls} {...(ext?{target:'_blank',rel:'noopener noreferrer'}:{})}>{children}</a>}</Magnetic>
}
export function Tilt({children,className=''}:{children:ReactNode;className?:string}){
  const rx=useMotionValue(0),ry=useMotionValue(0),sx=useSpring(rx,{stiffness:150,damping:16}),sy=useSpring(ry,{stiffness:150,damping:16})
  return <div style={{perspective:900}} className={className}><motion.div className="h-full w-full overflow-hidden rounded-xl border border-white/15" style={{rotateX:sx,rotateY:sy}}
    onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();ry.set(((e.clientX-r.left)/r.width-.5)*14);rx.set(-((e.clientY-r.top)/r.height-.5)*14)}}
    onMouseLeave={()=>{rx.set(0);ry.set(0)}}>{children}</motion.div></div>
}
export function Mock({id}:{id:PID}){
  const c='w-full h-full block'
  if(id==='herbora-ai')return <svg viewBox="0 0 400 300" className={c} role="img" aria-label="Illustrative plant-scanning interface"><rect width="400" height="300" fill="#12281f"/><path d="M200 40C120 90 110 180 200 250C290 180 280 90 200 40Z" fill="#2f6b4f"/><path d="M200 60V245M200 120L150 150M200 160L250 130M200 200L155 215" stroke="#9fd9b8" strokeWidth="3" fill="none"/><rect x="95" y="50" width="210" height="200" fill="none" stroke="#B9B5E8" strokeWidth="2" strokeDasharray="14 8"/><rect x="20" y="255" width="150" height="30" rx="4" fill="#101827" stroke="#4169E1"/><text x="32" y="275" fontFamily="Space Grotesk,sans-serif" fontSize="11" fill="#B9B5E8">prediction · confidence</text></svg>
  if(id==='mental-health-companion')return <svg viewBox="0 0 400 300" className={c} role="img" aria-label="Illustrative chat interface"><rect width="400" height="300" fill="#f3e9df"/><rect x="120" y="20" width="160" height="260" rx="22" fill="#fff" stroke="#e0cfbf" strokeWidth="2"/><rect x="136" y="50" width="100" height="30" rx="14" fill="#B9B5E8"/><rect x="164" y="92" width="100" height="30" rx="14" fill="#4169E1"/><rect x="136" y="134" width="80" height="30" rx="14" fill="#B9B5E8"/><circle cx="200" cy="225" r="22" fill="#101827"/><rect x="194" y="213" width="12" height="20" rx="6" fill="#F6F4EF"/><text x="38" y="150" fontFamily="Noto Sans Devanagari,sans-serif" fontSize="14" fill="#59606f">हिन्दी</text><text x="298" y="150" fontFamily="Space Grotesk,sans-serif" fontSize="13" fill="#59606f">English</text></svg>
  return <svg viewBox="0 0 400 300" className={c} role="img" aria-label="Illustrative scholarship dashboard"><rect width="400" height="300" fill="#eef1fb"/><rect x="20" y="20" width="110" height="260" rx="8" fill="#101827"/><rect x="34" y="40" width="70" height="8" fill="#B9B5E8"/><rect x="34" y="62" width="82" height="8" fill="#3a4560"/><rect x="34" y="84" width="60" height="8" fill="#3a4560"/>{[20,96,172].map((y,i)=><g key={y}><rect x="146" y={y} width="234" height="62" rx="8" fill="#fff" stroke="#d3d9ee"/><rect x="160" y={y+16} width={120-i*10} height="10" fill="#101827"/><rect x="160" y={y+36} width="150" height="8" fill="#A5AAB5"/><rect x="340" y={y+14} width="28" height="28" rx="14" fill={i?'#B9B5E8':'#4169E1'}/></g>)}</svg>
}
export function Loader(){
  const [n,setN]=useState(0),[done,setDone]=useState(false)
  useEffect(()=>{const i=setInterval(()=>setN(v=>Math.min(100,v+4)),60),d=setTimeout(()=>setDone(true),1900);return()=>{clearInterval(i);clearTimeout(d)}},[])
  return <AnimatePresence>{!done&&<motion.div key="ld" className="fixed inset-0 z-[100] bg-navy flex flex-col items-center justify-center gap-8" exit={{y:'-100%'}} transition={{duration:.8,ease}}>
    <div className="overflow-hidden"><motion.div initial={{y:'100%'}} animate={{y:0}} transition={{duration:.9,ease}} className="font-sora text-4xl md:text-6xl font-bold">Ritika Soni</motion.div></div>
    <div className="w-56 h-px bg-white/20"><div className="h-px bg-cobalt" style={{width:n+'%'}}/></div>
    <div className="font-grotesk text-sm text-grey" aria-live="off">{n}%</div></motion.div>}</AnimatePresence>
}
