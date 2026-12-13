import { useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'

function CategoryPage({ setPanel }) {
 const name = new URLSearchParams(window.location.search).get('name') || 'Boys'
 const [current, setCurrent] = useState(0)
 const [sort, setSort] = useState('default')
 const [filter, setFilter] = useState('all')
 const [saved, setSaved] = useState([])
 const images = Array.from({length: 8}, (_, i) => i % 2 === 0 ? '/testgrid.png' : '/testgrid2.png')
 const [start, setStart] = useState(null)
 const displayed = images.map((src,i)=>({src,i})).filter(item=>filter==='all' || saved.includes(item.i)).sort((a,b)=>sort==='reverse' ? b.i-a.i : a.i-b.i)
 return <main className="mx-auto max-w-5xl bg-white pb-24"><div className="flex items-center gap-3 px-4 py-4"><a href="/boys" aria-label="Back to boys">‹</a><h1 className="brand text-xl font-bold">{name}</h1></div><div className="grid grid-cols-2 gap-3 px-4 pb-5"><label className="rounded-full border border-[#eadedb] bg-white px-4 py-2 text-sm font-bold shadow-sm">Sort by <select aria-label="Sort by" value={sort} onChange={e=>setSort(e.target.value)} className="ml-2 max-w-[65%] bg-transparent font-normal outline-none"><option value="default">Featured</option><option value="reverse">Newest</option></select></label><label className="rounded-full border border-[#eadedb] bg-white px-4 py-2 text-sm font-bold shadow-sm">Filter <select aria-label="Filter products" value={filter} onChange={e=>setFilter(e.target.value)} className="ml-2 max-w-[65%] bg-transparent font-normal outline-none"><option value="all">All</option><option value="saved">Wishlist</option></select></label></div>{displayed.length===0 && <p className="px-4 pb-6 text-sm text-[#765b51]">No saved styles yet.</p>}<div className="grid grid-cols-2 md:grid-cols-4">{displayed.map(({src,i},position)=><div key={i} className="contents"><ProductCard src={src} name={name} index={i} saved={saved} setSaved={setSaved} setPanel={setPanel}/>{position%4===3 && <section aria-label="Featured collection carousel" className="relative col-span-full mb-5" onTouchStart={e=>setStart(e.touches[0].clientX)} onTouchEnd={e=>{if(start!==null && Math.abs(e.changedTouches[0].clientX-start)>30)setCurrent((current+(e.changedTouches[0].clientX<start?1:3))%4);setStart(null)}}><img src={current % 2 === 0 ? "/testgrid.png" : "/testgrid2.png"} alt={`Featured collection ${current+1}`} className="h-[70dvh] w-full object-cover md:max-h-[600px]"/><div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 rounded-full bg-black/40 px-2">{[0,1,2,3].map(n=><button key={n} onClick={()=>setCurrent(n)} aria-label={`Show featured slide ${n+1}`} aria-current={current===n?'true':undefined} className="flex h-9 w-8 items-center justify-center"><span className={`h-2 rounded-full ${current===n?'w-5 bg-white':'w-2 bg-white/60'}`}/></button>)}</div></section>}</div>)}</div></main>
}

export default CategoryPage
