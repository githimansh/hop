import {useEffect, useRef} from 'react'
import {BedDouble, CalendarDays, Utensils, ChevronRight, X} from 'lucide-react'

export default function Welcome({wa}) {
  const popup = useRef(null)
  useEffect(() => {
    let timer
    function show() {
      if (document.querySelector('dialog[open], .contactForm:focus-within, .navlinks.open') ||
          [...document.querySelectorAll('video')].some(video => !video.paused)) {
        timer = setTimeout(show, 1000)
        return
      }
      popup.current.showModal()
    }
    timer = setTimeout(show, 10000)
    return () => clearTimeout(timer)
  }, [])

  const close = () => popup.current.close()
  const choices = [
    [BedDouble, 'Book a Room', wa('Hello, please share room availability and rates at Hop To It, Gaya Ji.')],
    [CalendarDays, 'Reserve a Table', wa('Hello, I would like to reserve a table at Hop To It, Gaya Ji.')],
    [Utensils, 'Explore the Menu', '#restaurant']
  ]
  return <dialog className="welcomeCard" ref={popup} aria-labelledby="welcome-title"
    onClick={event => {if(event.target === event.currentTarget) close()}}>
    <div className="welcomeHero">
      <img src="/media/roof.jpg" alt="Rooftop dining at Hop To It"/>
      <div className="welcomeHeroText">
        <small>Welcome to Hop To It! · Gaya Ji</small>
        <strong id="welcome-title">How can we make your visit special?</strong>
      </div>
      <button className="welcomeClose" onClick={close} aria-label="Close welcome popup"><X size={18}/></button>
    </div>
    <div className="welcomeBody">
      <div className="welcomeChoices">
        {choices.map(([Icon,label,url]) => <a key={label} className="welcomeChoice" href={url} onClick={close}
          target={url.startsWith('#') ? '_self' : '_blank'} rel="noreferrer">
          <span className="welcomeChoiceIcon"><Icon size={20}/></span>
          <strong className="welcomeChoiceCopy">{label}</strong><ChevronRight size={18}/>
        </a>)}
      </div>
      <button className="welcomeSkip" onClick={close}>I’ll explore the website first</button>
    </div>
  </dialog>
}
