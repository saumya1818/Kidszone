import { useState } from 'react'
import HomeCarousel from '../components/HomeCarousel.jsx'
import ProductCard from '../components/ProductCard.jsx'

const categories = [{name:'Ethnic Wear',tag:'FESTIVE',price:'₹1,499'}, {name:'Casual Wear',tag:'EVERYDAY',price:'₹799'}, {name:'Party Wear',tag:'HOT DROP',price:'₹1,999'}, {name:'Luxe Couture',tag:'LUXE',price:'₹3,999'}]

function HomePage({ query, setPanel }) {
 const [saved, setSaved] = useState([])
 const filtered=categories.filter(c=>`${c.name} ${c.tag}`.toLowerCase().includes(query.toLowerCase()))
 return <main id="top" className="mx-auto max-w-7xl px-0 pb-0 pt-0 xl:px-10 xl:pt-5"><HomeCarousel/>
  <section id="collections" className="grid grid-cols-1 gap-0">{['Boys','Girls'].map((name,i)=><a href={i ? "#occasions" : "/boys"} key={name} className="relative block h-[100dvh] overflow-hidden rounded-none text-white"><img src={i ? "/shopgirls.png" : "/shopboys.png"} alt="" className="block h-full w-full object-cover"/><div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent"/><div className="absolute bottom-24 left-6 xl:bottom-6"><h2 className="brand mt-1 text-3xl font-bold">Shop {name}</h2><span className="mt-2 inline-block text-sm font-bold underline underline-offset-4">Explore collection</span></div></a>)}</section>
  <section id="occasions" className="relative left-1/2 w-screen -translate-x-1/2 bg-white px-5 pt-6 xl:px-0"><div className="mb-5 flex flex-wrap items-end justify-between gap-2"><div><h2 className="brand text-3xl font-bold">Shop by Occasion</h2></div></div><div className="relative left-1/2 grid w-screen -translate-x-1/2 grid-cols-2 gap-0 lg:grid-cols-4">{filtered.map(c=>{let i=categories.indexOf(c);return <a href={`/boys/category?name=${encodeURIComponent(c.name)}`} key={c.name} className="relative block h-64 overflow-hidden rounded-none sm:h-80"><img src={ ["/ethnic1.png", "/casual.png", "/partywear.png", "/luxe.png"][i] } alt={c.name} className="h-full w-full object-cover object-top"/><div className="absolute bottom-5 left-4 text-white"><h3 className="brand text-xl font-bold">{c.name}</h3></div></a>})}</div>{filtered.length===0 && <p className="py-8 text-[#765b51]">No occasions match “{query}”. Try another search.</p>}</section><section aria-label="Collection" className="relative left-1/2 w-screen -translate-x-1/2 bg-white"><h2 className="brand px-5 py-5 text-3xl font-bold">Collection</h2><div className="grid grid-cols-2 gap-4 px-4 md:grid-cols-4">{Array.from({length: 8}, (_, i)=><ProductCard key={i} src={i % 2 === 0 ? '/testgrid.png' : '/testgrid2.png'} name="Boys" index={i} saved={saved} setSaved={setSaved} setPanel={setPanel} compact/>)}</div></section></main>
}

export default HomePage
