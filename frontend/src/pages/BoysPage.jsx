import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'

function BoysPage({ setPanel }) {
 const [saved, setSaved] = useState([])
 const [slide, setSlide] = useState(0)
 const slides = ['/shopboys.png', '/Carouselmobile1.jpg', '/Carouselmobile2.jpg', '/Carouselmobile3.jpg', '/Carouselmobile4.jpg']
 useEffect(() => { const timer = setInterval(() => setSlide(current => (current + 1) % 5), 3000); return () => clearInterval(timer) }, [])
 const items = [['Party','/partywear.png'],['Ethnic','/ethnic1.png'],['Co-ords','/casual.png'],['Shirts','/shopboys.png'],['Pants','/Carouselmobile2.jpg'],['T-Shirts','/Carouselmobile3.jpg']]
 const edits = [['FESTIVE','Ethnic Wear','/ethnic1.png'],['EVENING','Party Wear','/partywear.png'],['STREET','Casuals','/casual.png'],['COUTURE','Luxe','/luxe.png']]
 return <main className="mx-auto max-w-5xl px-4 pb-28 sm:px-8"><div className="flex h-[calc(100dvh-64px)] flex-col pb-[calc(64px+env(safe-area-inset-bottom))] xl:h-[calc(100dvh-74px)] xl:pb-0"><div className="-mx-4 h-[44%] min-h-0 shrink-0 overflow-hidden sm:-mx-8"><img src={slides[slide]} alt={`Shop Boys collection ${slide+1}`} className="h-full w-full object-cover"/></div>
 <div className="mt-4 grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-4 sm:gap-8 sm:mt-8">{items.map(([name,src])=><a href={`/boys/category?name=${encodeURIComponent(name)}`} key={name} className="relative min-h-0 overflow-hidden rounded-[20px] text-white"><img src={src} alt="" className="h-full w-full object-cover"/><span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"/><span className="brand absolute bottom-3 left-3 text-sm font-bold sm:text-lg">{name}</span></a>)}</div>
</div>
 <section id="boys-collections" className="scroll-mt-24 -mx-4 sm:-mx-8"><div className="flex flex-col">{edits.map(([tag,name,src],i)=><a href={`/boys/category?name=${encodeURIComponent(name)}`} key={name} className="block relative h-[calc(100dvh-130px)] min-h-[400px] overflow-hidden text-white xl:h-[700px]"><img src={src} alt={name} className="h-full w-full object-cover"/><span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"/><div className="absolute bottom-4 left-3"><p className="text-xs font-bold tracking-wider">0{i+1} · {tag}</p><h3 className="brand mt-1 font-bold sm:text-xl">{name}</h3></div></a>)}</div></section><section aria-label="Product catalogue" className="mt-8"><h2 className="brand mb-4 text-2xl font-bold">Collection</h2>{[0, 1].map(row => <div key={row} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">{Array.from({length: 8}, (_, i)=>{const index = row * 8 + i; return <div key={index} className="w-[calc((100%_-_1rem)/2)] shrink-0 snap-start"><ProductCard src={index % 2 === 0 ? '/testgrid.png' : '/testgrid2.png'} name="Boys" index={index} saved={saved} setSaved={setSaved} setPanel={setPanel}/></div>})}</div>)}</section></main>
}

export default BoysPage
