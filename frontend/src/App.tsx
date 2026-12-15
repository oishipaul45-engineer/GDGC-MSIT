import './byte-voice.css'
import './byte-toggle.css'
import SocialHighlights from './SocialHighlights'
import { Studio, Journal, ByteGuide, PassDownload, AdminTools, MissingPage, LoadingPass } from './Experience'
import { Code2, BrainCircuit, Cloud, PenTool, Users } from 'lucide-react'
import { Component, Suspense, useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { ArrowUpRight, ArrowDown, ArrowLeft, ShieldCheck, Sun, Moon, Menu, X, LogOut, Search } from 'lucide-react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
const chapter='https://gdg.community.dev/gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india/'
const linkedin='https://www.linkedin.com/company/google-developer-group-on-campus-msit/'
const colors=['#4285f4','#ea4335','#fbbc05','#34a853','#a9a9a0']
const DomainIcons=[Code2,BrainCircuit,Cloud,PenTool,Users]
const domains=[['Web & App','Make the internet worth exploring.','Interfaces, applications and digital experiences.'],['AI / ML','Teach machines. Question everything.','Machine learning, data and intelligent systems.'],['Cloud','Build without boundaries.','Cloud architecture, deployment and infrastructure.'],['UI / UX','Make the complex feel human.','Research, interaction and visual design.'],['Management','Turn ideas into momentum.','Organize, communicate and build community.']]
const events=[{name:"CONVERGE '26",date:'19 DEC 2026',type:'Upcoming',desc:'A cross-community gathering for developers, designers and curious builders.',url:'https://gdg.community.dev/events/details/google-gdg-on-campus-techno-main-salt-lake-kolkata-india-presents-converge26-bought-to-you-by-gdg-msit-in-collaboration-with-gdg-tmsl/'},{name:'OPEN DAY 2026',date:'02 - 04 DEC 2026',type:'Past',desc:'Three days introducing students to the community and its opportunities.',url:chapter},{name:'TOKENIZED',date:'06 NOV 2026',type:'Past',desc:'Exploring the world of language models and their underlying concepts.',url:chapter},{name:"CLOUDVERSE '26",date:'01 NOV 2026',type:'Past',desc:'An online workshop exploring real-world cloud technology.',url:chapter}]
type User={id:number;name:string;email:string;college:string;department:string;year:string;domain:string;role:string;created_at:number}
const eventStatus=(e:typeof events[number])=>e.type==='Upcoming' && new Date('2026-12-20T00:00:00+05:30').getTime()<=Date.now()?'Past':e.type
async function api<T>(path:string, body?:unknown):Promise<T>{const r=await fetch('/api'+path,{credentials:'same-origin',...(body!==undefined?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});const data=await r.json();if(!r.ok) throw new Error(typeof data.detail==='string'?data.detail:'Please check your information and try again.');return data}
class SceneBoundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}};render(){return this.state.failed?<SculptureFallback/>:this.props.children}}
function SculptureFallback(){
  return <div className="byte-fallback">
    <svg viewBox="0 0 240 260" role="img" aria-label="Byte the robot">
      <ellipse cx="120" cy="246" rx="65" ry="9" fill="#4285f4" opacity=".16"/>
      <rect x="112" y="12" width="8" height="24" rx="4" fill="#4285f4"/>
      <circle cx="116" cy="12" r="9" fill="#fbbc05"/>
      <rect x="46" y="34" width="148" height="108" rx="51" fill="#e8efff"/>
      <rect x="58" y="45" width="124" height="85" rx="37" fill="#142542"/>
      <ellipse cx="94" cy="82" rx="8" ry="15" fill="#d8edff"/>
      <ellipse cx="145" cy="82" rx="8" ry="15" fill="#d8edff"/>
      <path d="M107 103 Q120 119 133 103" stroke="#d8edff" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <rect x="78" y="144" width="84" height="70" rx="30" fill="#e8efff"/>
      <rect x="91" y="160" width="58" height="28" rx="12" fill="#4285f4"/>
      <circle cx="104" cy="174" r="5" fill="#ea4335"/>
      <circle cx="120" cy="174" r="5" fill="#fbbc05"/>
      <circle cx="136" cy="174" r="5" fill="#34a853"/>
      <path d="M78 156 Q44 181 53 202" stroke="#e8efff" strokeWidth="22" strokeLinecap="round"/>
      <circle cx="53" cy="202" r="13" fill="#34a853"/>
      <path d="M162 156 Q201 143 208 110" stroke="#e8efff" strokeWidth="22" strokeLinecap="round"/>
      <circle cx="208" cy="108" r="13" fill="#ea4335"/>
      <rect x="81" y="205" width="32" height="29" rx="12" fill="#4285f4"/>
      <rect x="127" y="205" width="32" height="29" rx="12" fill="#4285f4"/>
    </svg>
  </div>
}

function BytePart({
  position,
  scale,
  color,
  roughness = .3
}: {
  position: [number,number,number];
  scale: [number,number,number];
  color: string;
  roughness?: number;
}) {
  return (
    <mesh position={position} scale={scale}>
      <sphereGeometry args={[1,32,24]}/>
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={.08}
      />
    </mesh>
  )
}

function ByteRobot({speaking=false}:{speaking?:boolean}){
  const body = useRef<Group>(null)
  const head = useRef<Group>(null)
  const arm = useRef<Group>(null)
  const eyes = useRef<Group>(null)

  const reduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  useFrame((state, dt)=>{
    if(reduced) return

    const t = state.clock.elapsedTime
    const k = 1-Math.exp(-dt*5)

    if(body.current){
      body.current.position.y =
        .13*Math.sin(t*1.6) +
        (speaking ? .07*Math.sin(t*10) : 0)

      body.current.rotation.y +=
        (state.pointer.x*.35-body.current.rotation.y)*k

      body.current.rotation.z = .035*Math.sin(t*1.3)
    }

    if(head.current){
      head.current.rotation.y +=
        (state.pointer.x*.24-head.current.rotation.y)*k

      head.current.rotation.x +=
        (-state.pointer.y*.15-head.current.rotation.x)*k
    }

    if(arm.current){
      arm.current.rotation.z =
        -.35+.28*Math.sin(t*3.1)+(speaking?.15*Math.sin(t*9):0)
    }

    if(eyes.current){
      eyes.current.scale.y =
        t%5.2>4.98
          ? Math.max(.09,Math.abs(t%5.2-5.09)*9)
          : 1
    }
  })

  return (
    <group ref={body}>

      {/* Blue astronaut backpack */}

      <BytePart position={[0,-.36,-.28]}
        scale={[.76,.85,.48]} color="#3f7ff1"/>

      {/* Smooth white body */}

      <BytePart position={[0,-.38,0]}
        scale={[.76,.83,.55]} color="#FBBC05"/>

      {/* Chest control panel */}

      <BytePart position={[0,-.42,.49]}
        scale={[.35,.24,.075]} color="#3f7ff1"/>

      <BytePart position={[-.14,-.41,.56]}
        scale={[.06,.06,.025]} color="#fbbc05"/>

      <BytePart position={[0,-.41,.57]}
        scale={[.06,.06,.025]} color="#ea4335"/>

      <BytePart position={[.14,-.41,.56]}
        scale={[.06,.06,.025]} color="#34a853"/>

      {/* Legs and boots */}

      <BytePart position={[-.37,-1.11,0]}
        scale={[.29,.56,.28]} color="#FBBC05"/>

      <BytePart position={[.37,-1.11,0]}
        scale={[.29,.56,.28]} color="#FBBC05"/>

      <BytePart position={[-.38,-1.54,.13]}
        scale={[.37,.26,.45]} color="#3f7ff1"/>

      <BytePart position={[.38,-1.54,.13]}
        scale={[.37,.26,.45]} color="#3f7ff1"/>

      {/* Left arm */}

      <group position={[-.69,-.17,0]}
        rotation={[0,0,-.42]}>

        <BytePart position={[0,-.32,0]}
          scale={[.25,.55,.25]} color="#FBBC05"/>

        <BytePart position={[0,-.73,.06]}
          scale={[.29,.28,.27]} color="#34a853"/>
      </group>

      {/* Animated waving arm */}

      <group ref={arm} position={[.69,-.12,0]}
        rotation={[0,0,-.35]}>

        <BytePart position={[.19,.28,0]}
          scale={[.25,.49,.25]} color="#FBBC05"/>

        <BytePart position={[.24,.72,.04]}
          scale={[.29,.31,.26]} color="#ea4335"/>

        <BytePart position={[.02,.72,.1]}
          scale={[.12,.19,.12]} color="#ea4335"/>
      </group>

      {/* Expressive astronaut helmet */}

      <group ref={head} position={[0,.86,0]}>

        <BytePart position={[0,0,0]}
          scale={[1.03,.91,.82]}
          color="#FBBC05" roughness={.22}/>

        {/* Google-coloured ear pieces */}

        <BytePart position={[-1,0,0]}
          scale={[.17,.34,.29]} color="#3f7ff1"/>

        <BytePart position={[1,0,0]}
          scale={[.17,.34,.29]} color="#fbbc05"/>

        {/* Dark curved face display */}

        <BytePart position={[0,-.035,.43]}
          scale={[.85,.68,.53]}
          color="#071a47" roughness={.12}/>

        <BytePart position={[-.28,.28,.85]}
          scale={[.23,.045,.05]} color="#657b9d"/>

        {/* Blinking eyes */}

        <group ref={eyes} position={[0,.06,0]}>
          <BytePart position={[-.28,0,.94]}
            scale={[.105,.19,.045]} color="#d8edff"/>

          <BytePart position={[.28,0,.94]}
            scale={[.105,.19,.045]} color="#d8edff"/>
        </group>

        {/* Cute cheeks */}

        <BytePart position={[-.42,-.22,.86]}
          scale={[.085,.04,.03]} color="#ea4335"/>

        <BytePart position={[.42,-.22,.86]}
          scale={[.085,.04,.03]} color="#ea4335"/>

        {/* Glowing smile */}

        <mesh position={[0,-.14,.94]}
          rotation={[0,0,Math.PI]}>

          <torusGeometry args={[.14,.025,8,28,Math.PI]}/>

          <meshStandardMaterial
            color="#d8edff"
            emissive="#75b9ff"
            emissiveIntensity={.55}
          />
        </mesh>

        {/* Antenna */}

        <BytePart position={[0,.9,0]}
          scale={[.075,.18,.075]} color="#3f7ff1"/>

        <BytePart position={[0,1.1,0]}
          scale={[.14,.14,.14]} color="#EA4335"/>

      </group>
    </group>
  )
}

// BYTE_VOICE_INSTALLED
// BYTE_CUTE_AUDIO_V2

const byteDialogues = [
  "Hi hi! Yay! You found me!",
  "Hee hee hee! That tickles!",
  "Umm... can I have a hug? Pretty please?",
  "Yippee! I have a new friend!",
  "Aww... my little cookie is gone.",
  "Eeep! You scared me!",
  "Psst! I think you're really cool!",
  "Boop! Mwah! Tiny robot kiss!"
]

function Scene(){
  const [dialogue,setDialogue] = useState('')
  const [speaking,setSpeaking] = useState(false)

  const nextLine = useRef(0)
  const turn = useRef(0)
  const audio = useRef<HTMLAudioElement | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(()=>{
    return ()=>{
      turn.current++
      audio.current?.pause()
      window.clearTimeout(timer.current)
    }
  },[])

  function talk(){
    const currentTurn = ++turn.current

    audio.current?.pause()
    window.clearTimeout(timer.current)

    const index = nextLine.current
    nextLine.current = (index+1)%byteDialogues.length

    setDialogue(byteDialogues[index])
    setSpeaking(true)

    const clip = new Audio(
      `/byte-cute/cute-${index}.mp3`
    )

    clip.volume = .85
    audio.current = clip

    function finish(){
      if(turn.current !== currentTurn) return

      window.clearTimeout(timer.current)
      audio.current = null
      setSpeaking(false)

      timer.current = window.setTimeout(()=>{
        setDialogue('')
      }, 3000)
    }

    timer.current = window.setTimeout(finish, 10000)

    clip.onended = finish
    clip.onerror = finish

    clip.play().catch(error=>{
      console.error('Byte audio:', error)
      finish()
    })
  }


  return (
    <div
      className={'scene byte-scene'+(speaking?' byte-talking':'')}
      role="button"
      tabIndex={0}
      aria-label="Talk to Byte"
      onClick={talk}
      onKeyDown={e=>{
        if(e.key==='Enter'||e.key===' '){
          e.preventDefault()
          talk()
        }
      }}
    >
      <div className="byte-speech-region" aria-live="polite">
        {dialogue && (
          <div className="byte-speech-bubble">
            {dialogue}
          </div>
        )}
      </div>


      <div className="byte-halo"/>

      <span className="byte-note byte-note-one">
        Hello, future!
      </span>

      <span className="byte-note byte-note-two">
        Built for curiosity.
      </span>

      <SceneBoundary>
        <Suspense fallback={<SculptureFallback/>}>

          <Canvas
            camera={{
              position:[0,.25,6.7],
              fov:40
            }}
            dpr={[1,1.5]}
            gl={{
              antialias:true,
              powerPreference:'low-power',
              alpha:true
            }}
            fallback={<SculptureFallback/>}
          >

            <ambientLight intensity={1.65}/>

            <directionalLight
              position={[3,5,4]}
              intensity={3.1}
            />

            <directionalLight
              position={[-4,2,-3]}
              intensity={1.7}
              color="#a9ceff"
            />

            <ByteRobot speaking={speaking}/>

          </Canvas>

        </Suspense>
      </SceneBoundary>

      <div className="byte-shadow"/>

      <div className="byte-label">
        Meet Byte
        <small>Your curious co-pilot.</small>
      </div>

    </div>
  )
}

function Photo({file,alt}:{file:string;alt:string}){
  const [missing,setMissing]=useState(false)
  return <figure className="photo">
    {!missing ? <img src={'/community/'+file} alt={alt} loading="lazy" onError={()=>setMissing(true)}/> : <a className="photo-missing" href={chapter} target="_blank" rel="noreferrer"><span>↗</span>Explore the community archive</a>}
    <figcaption className="photo-label">GDGC MSIT · Community archive</figcaption>
  </figure>
}
function Landing(){
  const [domain,setDomain]=useState(0)
  const [filter,setFilter]=useState('All')
  const DomainIcon=DomainIcons[domain]
  const domainColors=['#4285F4','#EA4335','#34A853','#FBBC05','#4285F4']
  useEffect(()=>{
    if(!('IntersectionObserver' in window))return
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08})
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el))
    return()=>io.disconnect()
  },[])
  return <main className="joy-home">
    <section className="hero wrap retro-hero">
      <svg className="google-doodle gd-left" viewBox="0 0 140 140" aria-hidden="true">
        <g transform="rotate(-16 70 70)" fill="none" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round">
          <path d="M94 25L35 68" stroke="#4285F4"/>
          <path d="M35 68L94 111" stroke="#34A853"/>
        </g>
      </svg>
      <svg className="google-doodle gd-right" viewBox="0 0 140 140" aria-hidden="true">
        <g transform="rotate(16 70 70)" fill="none" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round">
          <path d="M45 25L104 68" stroke="#EA4335"/>
          <path d="M104 68L45 111" stroke="#FBBC05"/>
        </g>
      </svg>
      <svg className="google-doodle gd-wave" viewBox="0 0 180 100" aria-hidden="true">
        <path d="M10 42C35-4 65-4 85 42S135 88 170 42" fill="none" stroke="#FBBC05" strokeWidth="9" strokeLinecap="round"/>
        <circle cx="28" cy="85" r="7" fill="#EA4335"/>
        <circle cx="146" cy="12" r="5" fill="#4285F4"/>
      </svg>
      <svg className="google-doodle gd-orbit" viewBox="0 0 150 150" aria-hidden="true">
        <ellipse cx="75" cy="75" rx="65" ry="25" transform="rotate(-40 75 75)" fill="none" stroke="#4285F4" strokeWidth="5"/>
        <ellipse cx="75" cy="75" rx="65" ry="25" transform="rotate(40 75 75)" fill="none" stroke="#34A853" strokeWidth="5"/>
        <circle cx="75" cy="75" r="13" fill="#FBBC05"/>
        <circle cx="120" cy="38" r="9" fill="#EA4335"/>
      </svg>
      
      
      <div className="hero-top mono"><span>· GOOGLE DEVELOPER GROUPS ON CAMPUS</span><span>MSIT / KOLKATA</span></div>
      <div className="retro-title">
        <span className="retro-kicker">A little curiosity changes everything!</span>
        <h1>Let's build<br className="retro-break"/> <span>cool stuff<span className="retro-bang">!</span></span></h1>
        <p>Good ideas. Great people. One curious community.</p>
        <div className="hero-buttons"><Link className="cta" to="/join">Join the fun <ArrowUpRight size={20}/></Link><Link className="hero-secondary" to="/#events">Explore events <ArrowDown size={18}/></Link></div>
      </div>
      <div className="retro-playground">
        <div className="retro-sticker sticker-code" aria-hidden="true"><svg viewBox="0 0 100 70"><path d="M32 14L8 35l24 21M68 14l24 21-24 21M57 8L43 62" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/></svg><strong>Make it!</strong></div>
        <div className="retro-sticker sticker-eyes" aria-hidden="true"><svg viewBox="0 0 150 100"><ellipse cx="45" cy="50" rx="35" ry="45" fill="white" stroke="currentColor" strokeWidth="5"/><ellipse cx="105" cy="50" rx="35" ry="45" fill="white" stroke="currentColor" strokeWidth="5"/><ellipse cx="56" cy="50" rx="17" ry="28" fill="currentColor"/><ellipse cx="116" cy="50" rx="17" ry="28" fill="currentColor"/></svg></div>
        <div className="robot-stage"><Scene/></div>
        <div className="retro-sticker sticker-smile" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#FBBC05" stroke="currentColor" strokeWidth="4"/><path d="M32 43v-8m36 8v-8M28 57Q50 82 72 57" stroke="currentColor" fill="none" strokeWidth="6" strokeLinecap="round"/></svg><strong>Stay curious!</strong></div>
        <div className="retro-sticker sticker-star" aria-hidden="true"><svg viewBox="0 0 170 155"><path d="M30 12H140Q165 12 165 38V97Q165 120 140 120H95L65 146L69 120H30Q5 120 5 96V38Q5 12 30 12Z" fill="#FBBC05" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/></svg><strong>Ideas<br/>welcome!</strong></div>
        <span className="retro-caption">Meet Byte, your 3D co-pilot!</span>
      </div>
      <div className="hero-foot mono"><a href="#about"><ArrowDown size={17}/> Scroll for more</a><span>LEARN. BUILD. REPEAT.</span></div>
    </section>
    <div className="retro-checker" aria-hidden="true"/>
    <div className="ticker" aria-label="Learn, build, connect, repeat"><div aria-hidden="true">{Array.from({length:4},(_,i)=><span key={i}>Stay curious <b>·</b> Make things <b>·</b> Meet your people <b>·</b> Build together <b>·</b> </span>)}</div></div>
    <section id="about" className="wrap section reveal about-section">
      <div className="section-marker mono"><span><b>01.</b> THE WHY</span><span>PEOPLE BEFORE PIXELS</span></div>
      <div className="about-grid"><div><span className="handwritten section-hand">hello, we're GDGC MSIT!</span><h2>Ideas are<br/>better <em>together.</em></h2></div><div><p className="lead">We're a student-led Google Developer Groups on Campus chapter at Meghnad Saha Institute of Technology, Kolkata.</p><p>From your first line of code to an idea that could change the world, this is a place to learn by doing, share what you know and grow with people who care.</p><a className="textlink" href={chapter} target="_blank" rel="noreferrer">Meet the official chapter <ArrowUpRight size={18}/></a></div></div>
      {/* BYTE_UNIVERSE_V1 */}
      <div className="universe-story" aria-label="An illustrated story of learning together">
        {['Ask a question.','Build something.','Grow together.'].map((caption,i)=><figure key={caption} className="universe-panel"><img src={'/byte-universe/story-'+(i+1)+'.svg'} alt="" loading="lazy"/><figcaption><small>CHAPTER 0{i+1}</small><strong>{caption}</strong></figcaption></figure>)}
      </div>
    </section>
    <section id="domains" className="domain-section reveal"><div className="wrap section">
      <div className="section-marker mono"><span><b>02.</b> THE POSSIBILITIES</span><span>FIVE WAYS TO BEGIN</span></div>
      <h2>What's your <em>thing?</em></h2><p className="domain-intro">Pick a path. Change your mind. Try another. Curiosity doesn't need a fixed route.</p>
      <div className="domain-grid"><div className="domain-list" role="group" aria-label="Explore domains">{domains.map((d,i)=>{const Icon=DomainIcons[i];return <button key={d[0]} className={domain===i?'selected':''} style={{'--item-color':domainColors[i]} as import("react").CSSProperties} onClick={()=>setDomain(i)} aria-pressed={domain===i}><span className="domain-mini"><Icon size={24} strokeWidth={1.8}/></span><b>{d[0]}</b><ArrowUpRight size={20}/></button>})}</div>
      <div className="domain-art" style={{'--domain-color':domainColors[domain]} as import("react").CSSProperties} key={domain}><div className="universe-domain-visual"><img src={'/byte-universe/domain-'+['web','ai','cloud','design','management'][domain]+'.svg'} alt={'Illustrated Byte exploring '+domains[domain][0]} loading="lazy"/><span className="universe-domain-badge"><DomainIcon size={19}/> {domains[domain][0]}</span></div><div><span className="mono">YOUR NEXT ADVENTURE / 0{domain+1}</span><h3>{domains[domain][1]}</h3><p>{domains[domain][2]}</p><Link className="textlink" to="/join">Start exploring <ArrowUpRight size={16}/></Link></div></div></div>
    </div></section>
    <Studio/>
    <section id="events" className="wrap section reveal events-section"><div className="section-marker mono"><span><b>03.</b> THE JOURNAL</span><span>GOOD DAYS, GREAT IDEAS</span></div><div className="section-heading"><div><span className="handwritten section-hand">save a little room in your calendar.</span><h2>What’s<br/><em>happening?</em></h2></div><div className="filters" role="group" aria-label="Filter events">{['All','Upcoming','Past'].map(f=><button key={f} onClick={()=>setFilter(f)} aria-pressed={f===filter}>{f}</button>)}</div></div>
      <div className="event-list retro-windows">{events.filter(e=>filter==='All'||eventStatus(e)===filter).map(e=>{const i=events.indexOf(e);return <a key={e.name} href={e.url} target="_blank" rel="noreferrer" className="event retro-window" style={{'--event-color':colors[i]} as import("react").CSSProperties}><div className="window-bar"><span>gdgc_event_{String(i+1).padStart(2,'0')}</span><span aria-hidden="true">— □ ×</span></div><div className="window-poster universe-event"><span className="poster-index">ISSUE 0{i+1} / GDGC MSIT</span><strong>{e.name}</strong><img src={'/byte-universe/event-'+i+'.svg'} alt="" loading="lazy"/><span className="poster-bottom">ILLUSTRATED EVENT EDITION</span></div><div className="window-body"><span className="mono event-date">{e.date} · {eventStatus(e)}</span><h3>{e.name}</h3><p>{e.desc}</p><span className="textlink">Event details <ArrowUpRight size={18}/></span></div></a>})}{!events.some(e=>filter==='All'||eventStatus(e)===filter)&&<p>No events in this category yet.</p>}</div><a className="textlink" href={chapter} target="_blank" rel="noreferrer">All events on the official chapter page <ArrowUpRight size={18}/></a>
    </section>
    <Journal/>
    <section id="people" className="wrap section reveal people-section"><div className="section-marker mono"><span><b>04.</b> THE HUMANS</span><span>BEHIND EVERY GOOD IDEA</span></div><div className="people-grid"><div><span className="handwritten section-hand">different minds, one community.</span><h2>Built by<br/><em>students.</em></h2><p className="lead">domain leads, creators and volunteers. Different skills, one shared curiosity.</p><a className="textlink" href={linkedin} target="_blank" rel="noreferrer">Meet the team on LinkedIn <ArrowUpRight size={18}/></a></div><div className="universe-collage"><img src="/byte-universe/collage.svg" alt="Illustrated collage of notebooks, code windows, laptop and Byte" loading="lazy"/><span className="handwritten">Different skills. One shared curiosity.</span></div></div></section>
    
    <section className="wrap section universe-archive" id="community-memories"><div className="section-marker mono"><span>COMMUNITY MEMORIES</span><span>THE REAL PEOPLE BEHIND THE STORY</span></div><h2>Beyond the illustrations.</h2><p>Real moments from the GDGC MSIT community archive. Photographs: GDGC MSIT reference website.</p><div className="universe-archive-grid"><Photo file="gathering.png" alt="GDGC MSIT community group in an auditorium"/><Photo file="people.png" alt="GDGC MSIT community members together"/><Photo file="together.png" alt="GDGC MSIT group photograph"/></div><a className="textlink" href={chapter} target="_blank" rel="noreferrer">Official chapter archive <ArrowUpRight size={18}/></a><p><a className="textlink" href="https://gdgcmsit.netlify.app/" target="_blank" rel="noreferrer">View photo sources</a> &nbsp; <a className="textlink" href={linkedin} target="_blank" rel="noreferrer">Official LinkedIn updates</a></p></section>
    <SocialHighlights/>
    <section className="join-band reveal"><div className="wrap section"><div className="section-marker mono"><span><b>05.</b> YOUR NEXT MOVE</span><span>THE DOOR IS OPEN</span></div><div className="join-copy"><span className="handwritten">You don't have to know it all.</span><h2>Just bring<br/>your <em>curiosity.</em></h2><p>Start with a conversation. End with something that matters.</p><Link className="cta" to="/join">Count me in <ArrowUpRight/></Link><Link className="join-login" to="/login">Already a member? Sign in ↗</Link></div><div className="universe-finale"><img src="/byte-universe/finale.svg" alt="Byte inviting you to start your next chapter" loading="lazy"/></div></div></section>
    <section id="admin-access" className="wrap admin-access-section" aria-labelledby="admin-access-title">
      <div className="admin-access-panel">
        <div className="admin-access-mark" aria-hidden="true"><ShieldCheck size={42} strokeWidth={1.8}/></div>
        <div className="admin-access-copy">
          <span className="mono">AUTHORIZED PERSONNEL ONLY</span>
          <h2 id="admin-access-title">Admin access.</h2>
          <p>Sign in to view registered member records securely.</p>
        </div>
        <Link className="cta admin-access-link" to="/admin/login">Admin Login <ArrowUpRight size={18}/></Link>
      </div>
    </section>
  </main>
}

function Auth({mode,onUser}:{mode:'join'|'login'|'admin';onUser:(u:User)=>void}){const nav=useNavigate();const [step,setStep]=useState(1);const [error,setError]=useState('');const [busy,setBusy]=useState(false);const [form,setForm]=useState({name:'',email:'',password:'',college:'',department:'',year:'',domain:mode==='join'?(domains.find(d=>d[0]===new URLSearchParams(window.location.search).get('domain'))?.[0]||''):''});const join=mode==='join';const admin=mode==='admin';function field(name:keyof typeof form,label:string,type='text',min=2){return <label>{label}<input value={form[name]} onChange={e=>setForm({...form,[name]:e.target.value})} type={type} required minLength={min} maxLength={name==='password'?128:150} autoComplete={name==='password'?(join?'new-password':'current-password'):name==='email'?'email':name==='name'?'name':'off'}/></label>}async function submit(e:FormEvent){e.preventDefault();setError('');if(join&&step===1){setStep(2);return}setBusy(true);try{const u=await api<User>(join?'/auth/register':admin?'/admin/login':'/auth/login',join?form:{email:form.email,password:form.password});onUser(u);nav(admin?'/admin':'/passport')}catch(e){setError((e as Error).message)}finally{setBusy(false)}}return <main className="wrap auth-layout"><aside><span className="mono">{admin?'RESTRICTED ACCESS':'THE /NEXT COLLECTIVE'}</span><h1>{admin?'Behind the':join?'Make your':'Welcome'}<br/><em>{admin?'scenes.':join?'next move.':'back.'}</em></h1><p>{admin?'Authorized administrators only.':join?'Your community journey begins here.':'Your next idea is waiting.'}</p><div className="mini-art"><i/><i/><i/><i/></div></aside><form className="auth-form" onSubmit={submit}><span className="mono">{join?`MEMBER ONBOARDING / 0${step} OF 02`:admin?'ADMIN SIGN IN':'MEMBER SIGN IN'}</span><h2>{join?(step===1?'Identity':'Your interests'):'Sign in'}</h2>{join&&step===1&&field('name','Full name')}{(!join||step===1)&&<>{field('email','Email','email')}{field('password','Password (minimum 10 characters)','password',10)}</>}{join&&step===2&&<>{field('college','College')}{field('department','Department')}<label>Year<select value={form.year} required onChange={e=>setForm({...form,year:e.target.value})}><option value="">Select year</option>{['1st','2nd','3rd','4th','Other'].map(y=><option key={y}>{y}</option>)}</select></label><label>Interested domain<select value={form.domain} required onChange={e=>setForm({...form,domain:e.target.value})}><option value="">Select domain</option>{domains.map(d=><option key={d[0]}>{d[0]}</option>)}</select></label><p className="small">Your registration details are stored for this project and visible to authorized administrators.</p></>}{error&&<p className="error" role="alert">{error}</p>}<button className="cta" disabled={busy}>{busy?'Please wait...':join&&step===1?'Continue':join?'Create member account':'Sign in'} <ArrowUpRight/></button>{join&&step===2&&<button className="plain" type="button" onClick={()=>setStep(1)}><ArrowLeft size={16} aria-hidden="true" style={{verticalAlign:"middle",marginRight:6}}/>Back</button>}<Link className="textlink" to={join?'/login':admin?'/':'/join'}>{join?'Already registered? Sign in':admin?'Return to website':'Create an account'}</Link></form></main>}
function Passport({user}:{user:User|null}){if(!user||user.role!=='member')return <main className="wrap section"><h2>Member access</h2><Link className="cta" to="/login">Sign in</Link></main>;return <main className="wrap section"><span className="mono">MEMBER PASSPORT / {String(user.id).padStart(5,'0')}</span><h2>Hello,<br/><em>{user.name}.</em></h2><div className="passport"><span className="mono">GDGC MSIT / DIGITAL MEMBER RECORD</span><h3>{user.name}</h3><p>{user.email}</p><dl><dt>DOMAIN</dt><dd>{user.domain}</dd><dt>COLLEGE</dt><dd>{user.college}</dd><dt>DEPARTMENT</dt><dd>{user.department}</dd><dt>YEAR</dt><dd>{user.year}</dd></dl></div><PassDownload user={user}/><p>This is a website account, not official core-team selection.</p><Link className="textlink" to="/">Explore the collective</Link></main>}
function Admin({user}:{user:User|null}){const [members,setMembers]=useState<User[]>([]);const [query,setQuery]=useState('');const [error,setError]=useState('');const [loading,setLoading]=useState(true);useEffect(()=>{if(user?.role==='admin'){setLoading(true);api<{members:User[]}>('/admin/members').then(d=>setMembers(d.members)).catch(e=>setError(e.message)).finally(()=>setLoading(false))}},[user]);if(user?.role!=='admin')return <main className="wrap section"><h2>Restricted access.</h2><Link className="cta" to="/admin/login">Admin sign in</Link></main>;const shown=members.filter(m=>Object.values(m).some(v=>String(v).toLowerCase().includes(query.toLowerCase())));return <main className="wrap section"><span className="mono">OPERATIONS / MEMBER DIRECTORY</span><h2>Community <em>index.</em></h2><div className="admin-toolbar"><strong>{members.length} registered members</strong><label><Search size={18}/><input aria-label="Search members" placeholder="Search members" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>{error&&<p role="alert" className="error">{error}</p>}{!loading&&!error&&<AdminTools members={members}/>}
{loading?<p>Loading records...</p>:<div className="table-wrap"><table><thead><tr>{['ID','Name','Email','College','Department','Year','Domain','Registered'].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{shown.map(m=><tr key={m.id}><td>{m.id}</td><td>{m.name}</td><td>{m.email}</td><td>{m.college}</td><td>{m.department}</td><td>{m.year}</td><td>{m.domain}</td><td>{new Date(m.created_at*1000).toLocaleDateString()}</td></tr>)}</tbody></table>{!shown.length&&<p>No matching members.</p>}</div>}</main>}
export default function App(){const [dark,setDark]=useState(()=>localStorage.getItem('gdgc-theme')==='dark');const [user,setUser]=useState<User|null>(null);const [ready,setReady]=useState(false);const [menu,setMenu]=useState(false);const loc=useLocation();const nav=useNavigate();useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('gdgc-theme',dark?'dark':'light')},[dark]);useEffect(()=>{api<User>('/auth/me').then(setUser).catch(()=>{}).finally(()=>setReady(true))},[]);useEffect(()=>{setMenu(false);if(!loc.hash)window.scrollTo(0,0);else requestAnimationFrame(()=>document.getElementById(loc.hash.slice(1))?.scrollIntoView())},[loc.pathname,loc.hash]);async function logout(){try{await api('/auth/logout',{});setUser(null);nav('/')}catch{alert('Could not sign out. Please try again.')}}return <><header className="header"><div className="wrap nav"><Link className="brand" to="/"><span className="mark"><i/><i/><i/><i/></span><span>GDGC<span className="slash">/</span>MSIT<small>THE NEXT COLLECTIVE</small></span></Link><nav className={menu?'links open':'links'} aria-label="Main navigation">{['about','domains','experiments','events','people'].map(s=><Link key={s} to={'/#'+s}>{s}</Link>)}</nav><div className="nav-actions"><button
    type="button"
    className="byte-nav-switch"
    aria-label={dark?'Light mode':'Dark mode'}
    aria-pressed={dark}
    onClick={()=>setDark(!dark)}
>
    <svg viewBox="0 0 92 44" aria-hidden="true">

        <g className="byte-day">
            <circle cx="72" cy="13" r="9" fill="#FBBC05"/>
            <path
                d="M48 35Q48 24 60 26Q68 13 78 26Q91 23 91 35Z"
                fill="#fff7e8"
            />
            <Sun x={63} y={4} width={18} height={18}
                color="#e6a000" strokeWidth={1.5}/>
        </g>

        <g className="byte-night">
            <Moon x={9} y={9} width={23} height={23}
                color="#FBBC05" fill="#FBBC05" strokeWidth={1}/>
            <circle cx="8" cy="8" r="2" fill="#EA4335"/>
            <circle cx="36" cy="8" r="2" fill="#4285F4"/>
            <circle cx="36" cy="35" r="2" fill="#34A853"/>
            <circle cx="10" cy="36" r="2" fill="#FBBC05"/>
        </g>

        <g className="byte-slider">
            <path d="M18 7V1"
                stroke="#4285F4" strokeWidth="3"/>

            <circle cx="18" cy="2" r="3.5"
                fill="#EA4335"/>

            <rect x="0" y="7" width="36" height="30"
                rx="13" fill="#FBBC05" stroke="#d39c00"/>

            <rect x="5" y="12" width="26" height="19"
                rx="9" fill="#071a47"/>

            <g className="byte-awake">
                <ellipse cx="12" cy="19" rx="2.5" ry="4"
                    fill="#fff7e8"/>
                <ellipse cx="24" cy="19" rx="2.5" ry="4"
                    fill="#fff7e8"/>
            </g>

            <g className="byte-asleep">
                <path d="M9 19q3 4 6 0m6 0q3 4 6 0"
                    stroke="#fff7e8"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    fill="none"/>
            </g>

            <path d="M14 25q4 4 8 0"
                stroke="#fff7e8"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"/>
        </g>

    </svg>
</button>{user?<><Link className="nav-join" to={user.role==='admin'?'/admin':'/passport'}>Account</Link><button className="icon-btn" aria-label="Log out" onClick={logout}><LogOut size={19}/></button></>:<Link className="nav-join" to="/join">Join <ArrowUpRight size={16}/></Link>}{user?.role!=='admin'&&<Link className="nav-admin" to="/admin/login"><ShieldCheck size={17} aria-hidden="true"/>Admin Login</Link>}<button className="menu-btn icon-btn" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></div></header><Routes><Route path="/" element={<Landing/>}/><Route path="/join" element={<Auth key="join" mode="join" onUser={setUser}/>}/><Route path="/login" element={<Auth key="login" mode="login" onUser={setUser}/>}/><Route path="/admin/login" element={<Auth key="admin" mode="admin" onUser={setUser}/>}/><Route path="/passport" element={ready?<Passport user={user}/>:<LoadingPass/>}/><Route path="/admin" element={ready?<Admin user={user}/>:<LoadingPass/>}/><Route path="*" element={<MissingPage/>}/></Routes><ByteGuide/><footer className="wrap footer"><div><strong>GDGC / MSIT</strong><p>Meghnad Saha Institute of Technology<br/>Kolkata, India</p></div><div><a href={chapter} target="_blank" rel="noreferrer">Official chapter ↗</a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><Link to="/admin/login">Admin Login</Link></div><span className="mono">DESIGNED FOR THE CURIOUS.<br/>INDEPENDENT STUDENT PROJECT / 2026</span></footer></>}










