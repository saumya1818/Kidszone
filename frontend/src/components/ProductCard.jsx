import Icon from './Icon.jsx'

function ProductCard({ src, name, index: i, saved, setSaved, setPanel, compact = false }) {
 return <article className="min-w-0 bg-white"><div className={compact ? "relative h-[calc((100dvh-290px)/2)] min-h-32" : "relative aspect-[2/3]"}><img src={src} alt={`${name} style ${i+1}`} className="h-full w-full object-cover"/><button onClick={()=>setSaved(saved.includes(i)?saved.filter(x=>x!==i):[...saved,i])} aria-label={saved.includes(i)?'Remove from wishlist':'Add to wishlist'} aria-pressed={saved.includes(i)} className="absolute right-2 top-2 grid h-9 w-9 place-items-center text-black"><Icon name="wishlist"/></button></div><div className="min-h-20 px-3 py-3"><div className="flex items-center justify-between gap-2"><p className="min-w-0 text-sm font-semibold">{name} style {i+1}</p><button type="button" onClick={()=>setPanel('Bag')} aria-label={`Add ${name} style ${i+1} to bag`} className="grid h-6 w-9 shrink-0 place-items-center text-2xl leading-none text-black">+</button></div><p className="mt-1 text-xs text-[#765b51]">Boys collection</p></div></article>
}

export default ProductCard
