import {useState,useRef} from 'react'
import {Play,Expand,X,ArrowLeft,ArrowRight} from 'lucide-react'
const spaces={
 Rooftop:[['roof','Birthday on the terrace'],['hall-poster','Rooftop tour','hall'],['logo','Restaurant welcome']],
 Rooms:[['4327','Guest room'],['4282','Birthday setup'],['room-poster','Room tour','room'],['4346','Celebration décor'],['v0-preview','Petal decorations','v0'],['p1','Facilities & rates']],
 Cabins:[['p5','Private dining cabins'],['p4','Curtained booth'],['v1-preview','Cabin tour','v1'],['p7','Corner booth'],['cab','Cabin entrance']],
 Lounge:[['p6','Family lounge'],['p3','Dining table'],['v3-preview','Lounge tour','v3'],['mt','Meeting room']],
 Hotel:[['enh','Hotel exterior'],['4338','Reception'],['4331','Wall art'],['v2-preview','Hotel tour','v2']]
}
const media=Object.entries(spaces).flatMap(([group,items])=>items.map(([id,title,clip])=>({group,title,src:'/media/'+id+'.jpg',video:clip&&'/media/'+clip+'.mp4'})))
export default function Gallery(){
 const [tab,select]=useState('All'),[index,set]=useState(null),dialog=useRef(null)
 const items=media.filter(m=>tab==='All'||(tab==='Videos'?m.video:m.group===tab))
 const current=items[index]
 function step(n){set((index+n+items.length)%items.length)}
 return <section className="section" id="gallery"><div className="container">
 <div className="eyebrow">Photo & video gallery</div><h2>Explore our spaces</h2>
 <div className="filters">{['All',...Object.keys(spaces),'Videos'].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>select(t)}>{t}</button>)}</div>
 <div className="tiles">{items.map((m,i)=><button key={m.src} className={m.video?'tour':''} onClick={()=>{document.querySelectorAll('video').forEach(v=>v.pause());set(i);dialog.current.showModal()}}>
 <img src={m.src} alt="" loading="lazy"/>{m.video?<Play/>:<Expand/>}<span><small>{m.group}{m.video?' · Video':''}</small>{m.title}</span></button>)}</div>
 <dialog ref={dialog} onClose={()=>set(null)} aria-label="Gallery viewer" onKeyDown={e=>{if(e.target.tagName!=='VIDEO'){if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}}}>
 <button aria-label="Close preview" onClick={()=>dialog.current.close()}><X/></button>
 {current&&(current.video?<video key={current.src} controls playsInline autoPlay poster={current.src} src={current.video}/>:<img src={current.src} alt={current.title}/>)}
 <div><button aria-label="Previous" onClick={()=>step(-1)}><ArrowLeft/></button><span>{current?.title} · {index+1}/{items.length}</span><button aria-label="Next" onClick={()=>step(1)}><ArrowRight/></button></div>
 </dialog></div></section>
}
