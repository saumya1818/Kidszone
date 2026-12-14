import { useEffect, useState } from 'react'

function HomeCarousel() {
 const [slide, setSlide] = useState(0)
 const [start, setStart] = useState(null)
 const slides = ['/Carouselhome1%20(1).png', '/Carouselhome2.png']
 useEffect(() => { const timer = setInterval(() => setSlide(current => (current + 1) % 2), 5000); return () => clearInterval(timer) }, [])
 return <section aria-label="Home carousel" aria-roledescription="carousel" className="relative touch-pan-y overflow-hidden" onTouchStart={e=>setStart(e.touches[0].clientX)} onTouchEnd={e=>{if(start!==null && Math.abs(e.changedTouches[0].clientX-start)>30)setSlide(current=>(current+1)%slides.length);setStart(null)}}><img src={slides[slide]} alt={`KidsZone collection ${slide+1}`} className="h-[calc(100dvh-130px-env(safe-area-inset-bottom))] w-full object-cover xl:h-[560px] xl:object-contain"/><div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent"/><div className="absolute bottom-24 left-6 xl:bottom-6"><h2 className="brand mt-1 text-3xl font-bold text-white">Wedding Collection</h2></div><div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 rounded-full bg-black/30 px-2">{slides.map((src,i)=><button key={src} onClick={()=>setSlide(i)} aria-label={`Show slide ${i+1}`} aria-current={slide===i?'true':undefined} className="flex h-9 w-8 items-center justify-center"><span className={`h-2 rounded-full ${slide===i?'w-5 bg-white':'w-2 bg-white/60'}`}/></button>)}</div></section>
}

export default HomeCarousel
