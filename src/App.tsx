import {useEffect,useRef,useState} from 'react'
import {MemoryRouter,Routes,Route,Link,useLocation,useNavigate,useParams,Navigate} from 'react-router-dom'
import {AnimatePresence,MotionConfig,motion,useScroll,useSpring,useTransform} from 'framer-motion'
import {DICT,PIDS,TITLES,URLS,TECH,SKILLS,type Lang,type PID} from './data'
import {Ctx,useT,Words,Fade,Btn,Tilt,Mock,Loader,ease} from './ui'
import {EMAIL,LINKEDIN,GITHUB_URL,WA_NUMBER} from './config'

const PAGES=['about','projects','experience','contact'] as const
const toHash=(p:string)=>p==='/'?'home':p.startsWith('/projects/')?p.slice(10):p.slice(1)
const fromHash=(h:string)=>{h=h.replace('#','');return (PIDS as readonly string[]).includes(h)?'/projects/'+h:(PAGES as readonly string[]).includes(h)?'/'+h:'/'}
function HashSync(){
  const {pathname}=useLocation(),nav=useNavigate()
  useEffect(()=>{try{history.replaceState(null,'','#'+toHash(pathname))}catch{/* sandboxed */}},[pathname])
  useEffect(()=>{const f=()=>nav(fromHash(location.hash));window.addEventListener('hashchange',f);return()=>window.removeEventListener('hashchange',f)},[nav])
  return null
}
const Label=({children,dark}:{children:string;dark?:boolean})=><div className={'font-grotesk text-sm mb-4 '+(dark?'text-grey':'text-mut')}>{children}</div>

function Progress(){
  const {scrollYProgress}=useScroll(),s=useSpring(scrollYProgress,{stiffness:120,damping:25})
  return <motion.div aria-hidden className="fixed top-0 inset-x-0 h-1 bg-cobalt origin-left z-[70]" style={{scaleX:s}}/>
}
function Header(){
  const {t,lang,setLang}=useT(),[open,setOpen]=useState(false),{pathname}=useLocation()
  useEffect(()=>setOpen(false),[pathname])
  useEffect(()=>{document.body.style.overflow=open?'hidden':''},[open])
  const keys=['home',...PAGES] as const
  const path=(k:string)=>k==='home'?'/':'/'+k
  return <>
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 md:px-10 pb-3 bg-navy/90 backdrop-blur text-ivory border-b border-white/10" style={{paddingTop:'calc(.75rem + env(safe-area-inset-top,0px))'}}>
      <Link to="/" className="font-sora font-bold text-lg">Ritika Soni</Link>
      <div className="flex items-center gap-3">
        <div role="group" aria-label="Language" className="flex rounded-full border border-white/20 text-sm font-grotesk p-0.5">
          {(['en','hi'] as Lang[]).map(l=><button key={l} onClick={()=>setLang(l)} aria-pressed={lang===l} className={'px-3 py-1 rounded-full transition-colors '+(lang===l?'bg-cobalt text-white':'text-grey hover:text-white')}>{l==='en'?'EN':'हिं'}</button>)}
        </div>
        <button onClick={()=>setOpen(o=>!o)} aria-expanded={open} className="font-grotesk text-sm px-4 py-1.5 rounded-full border border-white/20 hover:bg-white/10">{open?t.nav.close:t.nav.menu}</button>
      </div>
    </header>
    <AnimatePresence>{open&&<motion.div key="menu" role="dialog" aria-label="Menu" className="fixed inset-0 z-40 bg-navy text-ivory flex flex-col justify-center px-6 md:px-20" initial={{clipPath:'circle(0% at 100% 0%)'}} animate={{clipPath:'circle(150% at 100% 0%)'}} exit={{clipPath:'circle(0% at 100% 0%)'}} transition={{duration:.7,ease}}>
      <nav className="flex flex-col">{keys.map((k,i)=><motion.div key={k} initial={{y:60,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.25+i*.07,duration:.7,ease}}>
        <Link to={path(k)} className={'font-sora font-bold text-4xl md:text-7xl py-1 inline-block transition-colors hover:text-lav '+((k==='home'?pathname==='/':pathname.startsWith(path(k)))?'text-lav':'')}>{t.nav[k]}</Link></motion.div>)}</nav>
      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}} className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-grotesk text-grey">
        <a href={'mailto:'+EMAIL} className="hover:text-white">{EMAIL}</a><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>{GITHUB_URL&&<a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>}</motion.div>
    </motion.div>}</AnimatePresence></>
}

function Home(){
  const {t}=useT(),[a,setA]=useState(0),{scrollY}=useScroll()
  const y1=useTransform(scrollY,[0,700],[0,-140]),y2=useTransform(scrollY,[0,700],[0,120]),rot=useTransform(scrollY,[0,700],[0,40])
  const mq=[...SKILLS,...SKILLS]
  return <>
    <section className="bg-navy text-ivory relative overflow-hidden min-h-screen flex items-center pt-28 pb-16">
      <motion.svg aria-hidden viewBox="0 0 400 400" className="absolute -right-20 top-24 w-[520px] max-w-[80vw] opacity-60 md:opacity-100" style={{y:y1,rotate:rot}}>
        <polygon points="200,40 320,110 320,250 200,320 80,250 80,110" fill="none" stroke="#4169E1" strokeWidth="2"/><polygon points="200,40 320,110 200,180 80,110" fill="#4169E1" opacity=".85"/><polygon points="200,180 320,110 320,250 200,320" fill="#B9B5E8" opacity=".9"/><polygon points="200,180 80,110 80,250 200,320" fill="#1c2742"/></motion.svg>
      <motion.svg aria-hidden viewBox="0 0 100 100" className="absolute left-[8%] bottom-16 w-24" style={{y:y2}}><circle cx="50" cy="50" r="40" fill="none" stroke="#A5AAB5"/><circle cx="50" cy="50" r="12" fill="#F6F4EF"/></motion.svg>
      <div className="relative max-w-6xl mx-auto px-5 md:px-10 w-full">
        <div className="inline-flex items-center gap-3 font-grotesk text-sm text-lav mb-8"><span className="dot w-2.5 h-2.5 rounded-full bg-emerald-400"/>{t.status}</div>
        <h1 className="font-sora font-extrabold text-[clamp(2.6rem,8.5vw,7.5rem)] leading-[1.02] tracking-tight max-w-5xl"><Words text={t.h1} delay={.2}/></h1>
        <Fade delay={.6} className="mt-10 max-w-xl"><p className="font-sora text-xl mb-1">{t.hi}</p><p className="text-lav font-grotesk mb-4">{t.role}</p><p className="text-grey">{t.intro}</p></Fade>
        <Fade delay={.8} className="mt-8 flex flex-wrap gap-4"><Btn to="/projects">{t.explore}</Btn><Btn to="/contact" variant="ghost">{t.connect}</Btn></Fade>
        <div className="mt-10 flex gap-8 font-grotesk text-sm text-grey"><span>{t.loc}</span><span>{t.grad}</span></div>
      </div></section>
    <div className="bg-cobalt text-white py-4 overflow-hidden font-grotesk text-lg" aria-hidden><div className="mq">{mq.map((s,i)=><span key={i} className="mx-6 whitespace-nowrap">{s} <span className="opacity-60 mx-6">/</span></span>)}</div></div>
    <section className="bg-paper text-ink py-24 md:py-32"><div className="max-w-6xl mx-auto px-5 md:px-10 grid md:grid-cols-2 gap-12">
      <h2 className="font-sora font-bold text-4xl md:text-6xl leading-tight"><Words text={t.about.title}/></h2>
      <Fade><p className="text-xl mb-4">{t.about.p1}</p><p className="text-mut mb-8">{t.about.p2}</p><Btn to="/about" variant="light">{t.nav.about}</Btn></Fade></div>
      <div className="max-w-6xl mx-auto px-5 md:px-10 mt-20 grid sm:grid-cols-3 gap-10 border-t border-line pt-10">{t.stats.map((s,i)=><Fade key={i} delay={i*.1}><div className="font-sora font-extrabold text-6xl text-cobalt">{s.n}</div><div className="text-mut mt-2">{s.l}</div></Fade>)}</div></section>
    <section className="bg-navy text-ivory py-24 md:py-32"><div className="max-w-6xl mx-auto px-5 md:px-10">
      <h2 className="font-sora font-bold text-4xl md:text-6xl mb-14"><Words text={t.showcase}/></h2>
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <ul>{PIDS.map((id,i)=><li key={id} onMouseEnter={()=>setA(i)} onFocus={()=>setA(i)}><Link to={'/projects/'+id} className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-t border-white/15 py-7">
          <span className={'font-sora font-bold text-3xl md:text-4xl transition-all group-hover:translate-x-3 '+(i===a?'text-lav':'text-ivory')}>{TITLES[id]}</span><span className="font-grotesk text-sm text-grey">{t.p[id].cat}</span></Link></li>)}<li className="border-t border-white/15"/></ul>
        <Tilt className="aspect-[4/3]"><AnimatePresence mode="wait"><motion.div key={a} className="h-full" initial={{opacity:0,scale:1.06}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:.4,ease}}><Mock id={PIDS[a]}/></motion.div></AnimatePresence></Tilt></div></div></section>
    <section className="bg-paper text-ink py-24 md:py-32 text-center"><div className="max-w-4xl mx-auto px-5"><h2 className="font-sora font-bold text-4xl md:text-6xl mb-10"><Words text={t.ctaTitle}/></h2><Btn to="/contact">{t.ctaBtn}</Btn></div></section></>
}

function About(){
  const {t}=useT(),{scrollY}=useScroll(),y=useTransform(scrollY,[0,600],[0,-100])
  return <>
    <section className="bg-paper text-ink pt-36 pb-20 relative overflow-hidden"><motion.div aria-hidden style={{y}} className="absolute -right-6 top-24 font-sora font-extrabold text-[22rem] leading-none text-cobalt/10 select-none">RS</motion.div>
      <div className="relative max-w-6xl mx-auto px-5 md:px-10"><Label>{t.nav.about}</Label><h1 className="font-sora font-extrabold text-5xl md:text-7xl max-w-4xl leading-[1.05]"><Words text={t.about.title}/></h1>
        <Fade delay={.3} className="mt-12 grid md:grid-cols-2 gap-10 text-lg"><p>{t.about.p1}</p><div><p className="text-mut">{t.about.p2}</p><p className="text-mut">{t.about.p3}</p></div></Fade></div></section>
    <section className="bg-navy text-ivory py-24"><div className="max-w-6xl mx-auto px-5 md:px-10"><h2 className="font-sora font-bold text-3xl md:text-5xl mb-12"><Words text={t.about.skills}/></h2>
      {t.about.groups.map((g,i)=><Fade key={g.k} delay={i*.05} className="grid md:grid-cols-[220px_1fr] gap-3 md:gap-8 border-t border-white/15 py-7 group"><div className="font-grotesk text-grey">{g.k}</div><div className="font-sora text-2xl md:text-4xl leading-snug transition-colors group-hover:text-lav">{g.v}</div></Fade>)}
      <div className="border-t border-white/15 pt-7 grid md:grid-cols-[220px_1fr] gap-3 md:gap-8"><div className="font-grotesk text-grey">{t.about.langs}</div><div className="font-sora text-2xl">{t.about.langV}</div></div></div></section>
    <section className="bg-paper text-ink py-24"><div className="max-w-4xl mx-auto px-5 md:px-10"><h2 className="font-sora font-bold text-3xl md:text-5xl mb-12"><Words text={t.about.path}/></h2>
      <Timeline>{t.about.timeline.map((x,i)=><Fade key={i} className="mb-9"><div className="font-grotesk text-cobalt">{x.d}</div><div className="font-sora text-xl">{x.x}</div></Fade>)}</Timeline></div></section></>
}
function Timeline({children}:{children:React.ReactNode}){
  const ref=useRef<HTMLDivElement>(null),{scrollYProgress}=useScroll({target:ref,offset:['start 75%','end 60%']}),h=useTransform(scrollYProgress,[0,1],['0%','100%'])
  return <div ref={ref} className="relative pl-8"><div className="absolute left-0 top-0 bottom-0 w-px bg-line"/><motion.div style={{height:h}} className="absolute left-0 top-0 w-[3px] -ml-px bg-cobalt"/>{children}</div>
}

function Projects(){
  const {t}=useT()
  return <section className="bg-navy text-ivory pt-36 pb-24 min-h-screen"><div className="max-w-6xl mx-auto px-5 md:px-10">
    <Label dark>{t.nav.projects}</Label><h1 className="font-sora font-extrabold text-5xl md:text-7xl mb-16"><Words text={t.showcase}/></h1>
    {PIDS.map((id,i)=><article key={id} className={'grid md:grid-cols-2 gap-10 items-center border-t border-white/15 py-14 '}>
      <div className={i%2?'md:order-2':''}><Link to={'/projects/'+id} aria-label={TITLES[id]}><Tilt className="aspect-[4/3]"><Mock id={id}/></Tilt></Link></div>
      <Fade><div className="font-sora font-extrabold text-7xl text-cobalt">{String(i+1).padStart(2,'0')}</div><div className="font-grotesk text-sm text-lav mt-2">{t.p[id].cat}</div>
        <h2 className="font-sora font-bold text-4xl md:text-5xl my-4">{TITLES[id]}</h2><p className="text-grey mb-5 max-w-md">{t.p[id].short}</p>
        <div className="flex flex-wrap gap-2 mb-7">{TECH[id].map(x=><span key={x} className="border border-white/25 rounded-full px-3 py-1 text-sm font-grotesk text-lav">{x}</span>)}</div>
        <Btn to={'/projects/'+id}>{t.viewCase}</Btn></Fade></article>)}
  </div></section>
}

function Case(){
  const {id}=useParams(),{t}=useT(),{scrollY}=useScroll(),y=useTransform(scrollY,[0,700],[0,80])
  if(!id||!(PIDS as readonly string[]).includes(id))return <Navigate to="/projects" replace/>
  const pid=id as PID,p=t.p[pid],next=PIDS[(PIDS.indexOf(pid)+1)%PIDS.length],url=URLS[pid]
  return <>
    <section className="bg-navy text-ivory pt-32 pb-20"><div className="max-w-6xl mx-auto px-5 md:px-10">
      <Link to="/projects" className="font-grotesk text-grey hover:text-white">← {t.back}</Link>
      <div className="font-grotesk text-lav mt-10 mb-4">{p.cat}</div>
      <h1 className="font-sora font-extrabold text-5xl md:text-8xl leading-none mb-8"><Words text={TITLES[pid]}/></h1>
      <Fade delay={.2}><p className="text-xl text-grey max-w-2xl mb-10">{p.short}</p></Fade>
      <motion.div style={{y}}><Tilt className="aspect-[16/9] max-w-4xl"><Mock id={pid}/></Tilt></motion.div></div></section>
    <section className="bg-paper text-ink py-24"><div className="max-w-6xl mx-auto px-5 md:px-10 grid md:grid-cols-2 gap-14">
      <Fade><Label>{t.problem}</Label><p className="font-sora text-2xl md:text-3xl leading-snug">{p.problem}</p></Fade>
      <Fade delay={.1}><Label>{t.solution}</Label><p className="font-sora text-2xl md:text-3xl leading-snug">{p.solution}</p></Fade></div>
      <div className="max-w-6xl mx-auto px-5 md:px-10 mt-20"><h2 className="font-sora font-bold text-3xl md:text-4xl mb-8"><Words text={t.features}/></h2>
        <ul>{p.features.map((f,i)=><Fade key={i} delay={i*.05}><li className="border-t border-line py-5 text-xl flex gap-4"><span className="text-cobalt font-grotesk">+</span>{f}</li></Fade>)}</ul></div>
      <div className="max-w-6xl mx-auto px-5 md:px-10 mt-16"><h2 className="font-sora font-bold text-3xl md:text-4xl mb-6">{t.tech}</h2>
        <div className="flex flex-wrap gap-2 mb-12">{TECH[pid].map(x=><span key={x} className="border border-ink/30 rounded-full px-4 py-1.5 font-grotesk">{x}</span>)}</div>
        {url?<Btn href={url} ext>{t.demo} ↗</Btn>:<p className="text-mut">{t.nodemo}</p>}</div></section>
    <Link to={'/projects/'+next} className="block bg-navy text-ivory py-20 group"><div className="max-w-6xl mx-auto px-5 md:px-10"><div className="font-grotesk text-grey mb-3">{t.next}</div>
      <div className="font-sora font-extrabold text-4xl md:text-7xl transition-transform group-hover:translate-x-4">{TITLES[next]} →</div></div></Link></>
}

function Experience(){
  const {t}=useT(),e=t.exp
  return <>
    <section className="bg-paper text-ink pt-36 pb-24"><div className="max-w-4xl mx-auto px-5 md:px-10"><Label>{t.nav.experience}</Label>
      <h1 className="font-sora font-extrabold text-5xl md:text-7xl mb-14 leading-[1.05]"><Words text={e.title}/></h1>
      <Timeline>{e.items.map((x,i)=><Fade key={i} className="mb-10"><h2 className="font-sora font-bold text-2xl">{x.t}</h2><div className="font-grotesk text-cobalt my-1">{x.m}</div>{x.d&&<p className="text-mut max-w-xl">{x.d}</p>}</Fade>)}</Timeline></div></section>
    <section className="bg-navy text-ivory py-24"><div className="max-w-5xl mx-auto px-5 md:px-10">
      <h2 className="font-sora font-bold text-3xl md:text-5xl mb-12"><Words text={e.eduTitle}/></h2>
      <Fade className="mb-10"><h3 className="font-sora text-2xl mb-1">{e.edu.t}</h3><p className="text-grey">{e.edu.m}</p><p className="text-lav font-grotesk mt-2">{e.edu.d}</p></Fade>
      {e.train.map((x,i)=><Fade key={i} className="border-t border-white/15 py-5"><div className="font-sora text-xl">{x.t}</div><div className="text-grey">{x.m}</div></Fade>)}
      <h2 className="font-sora font-bold text-3xl md:text-5xl mt-20 mb-10"><Words text={e.certTitle}/></h2>
      <div className="grid md:grid-cols-3 gap-5">{e.certs.map((c,i)=><Fade key={i} delay={i*.1}><div className="h-full min-h-[200px] border border-white/15 rounded-lg p-6 flex flex-col justify-between bg-gradient-to-br from-[#162036] to-navy transition-transform hover:-translate-y-1 hover:border-cobalt"><span className="font-grotesk text-lav">{c.d}</span><div><div className="font-sora text-xl leading-snug">{c.t}</div><div className="text-grey mt-1">{c.m}</div></div></div></Fade>)}</div></div></section></>
}

function Contact(){
  const {t}=useT(),c=t.contact
  const wa=`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(c.waMsg)}`
  const items=[{k:'email',l:c.email,h:`mailto:${EMAIL}?subject=${encodeURIComponent(c.subject)}`,s:EMAIL,ext:false},{k:'wa',l:c.wa,h:wa,s:'wa.me',ext:true},{k:'li',l:c.li,h:LINKEDIN,s:'linkedin.com/in/ritika-soni-5955aa2a9',ext:true},...(GITHUB_URL?[{k:'gh',l:c.gh,h:GITHUB_URL,s:GITHUB_URL.replace('https://',''),ext:true}]:[])]
  return <section className="bg-navy text-ivory pt-36 pb-24 min-h-screen"><div className="max-w-6xl mx-auto px-5 md:px-10">
    <Label dark>{t.nav.contact}</Label><h1 className="font-sora font-extrabold text-5xl md:text-8xl leading-[1.02] max-w-5xl mb-6"><Words text={c.title}/></h1>
    <Fade><p className="text-grey mb-14">{c.sub}</p></Fade>
    <div>{items.map((x,i)=><Fade key={x.k} delay={i*.06}><a href={x.h} {...(x.ext?{target:'_blank',rel:'noopener noreferrer'}:{})} className="group flex items-baseline justify-between gap-4 border-t border-white/15 py-7 hover:text-lav transition-colors">
      <span className="font-sora font-bold text-3xl md:text-6xl transition-transform group-hover:translate-x-3">{x.l}</span><span className="font-grotesk text-grey text-sm hidden sm:block break-all text-right">{x.s} ↗</span></a></Fade>)}<div className="border-t border-white/15"/></div>
    <p className="font-grotesk text-grey mt-10">{c.loc}</p></div></section>
}

function Layout(){
  const loc=useLocation(),{t}=useT()
  return <>
    <Progress/><Header/><HashSync/>
    <motion.div key={'c'+loc.pathname} aria-hidden className="fixed inset-0 z-[60] bg-cobalt pointer-events-none" style={{originY:0}} initial={{scaleY:1}} animate={{scaleY:0}} transition={{duration:.8,ease,delay:.05}}/>
    <AnimatePresence mode="wait" onExitComplete={()=>window.scrollTo(0,0)}>
      <motion.main key={loc.pathname} initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-30}} transition={{duration:.45,ease}}>
        <Routes location={loc}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:id" element={<Case/>}/><Route path="/experience" element={<Experience/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>
      </motion.main></AnimatePresence>
    <footer className="bg-navy text-grey border-t border-white/10 py-8 px-5 md:px-10 font-grotesk text-sm flex flex-wrap justify-between gap-3"><span>© 2026 Ritika Soni. {t.footer}</span><a href={'mailto:'+EMAIL} className="hover:text-white">{EMAIL}</a></footer></>
}
export default function App({initial}:{initial?:string}){
  const [lang,setLang]=useState<Lang>(()=>{try{return localStorage.getItem('lang')==='hi'?'hi':'en'}catch{return 'en'}})
  useEffect(()=>{document.documentElement.lang=lang;try{localStorage.setItem('lang',lang)}catch{/* storage unavailable */}},[lang])
  const start=initial??(typeof location!=='undefined'?fromHash(location.hash):'/')
  return <Ctx.Provider value={{lang,t:DICT[lang],setLang}}><MotionConfig reducedMotion="user"><Loader/><MemoryRouter initialEntries={[start]}><Layout/></MemoryRouter></MotionConfig></Ctx.Provider>
}
