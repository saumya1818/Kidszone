import Icon from './Icon.jsx'

function Header({ menu, setMenu, query, setQuery, searchOpen, setSearchOpen, setPanel }) {
 return <>
  <header className="sticky top-0 z-40 bg-white/75 backdrop-blur-md"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-5 py-4 lg:px-10">
   <button className="menu-btn text-2xl md:hidden" onClick={()=>setMenu(true)} aria-label="Open menu" aria-expanded={menu}>☰</button><a href="/" className="brand text-2xl font-extrabold tracking-tight text-[#a93200]">KidsZone<span className="text-[#e87927]">.</span></a>
   <nav className="hidden flex-1 justify-center gap-8 text-sm font-bold md:flex"><a href="#top">Home</a><a href="#collections">Collections</a><a href="#occasions">Shop by Occasion</a></nav>
   <div className="ml-auto flex items-center gap-4 md:hidden"><button aria-label="Search" aria-expanded={searchOpen} onClick={()=>setSearchOpen(!searchOpen)}><Icon name="search"/></button><button aria-label="Bag" onClick={()=>setPanel('Bag')}><Icon name="bag"/></button></div><label className="search hidden items-center gap-2 rounded-full border border-[#e3bfb4] bg-white px-4 py-2.5 md:flex md:w-64"><span aria-hidden="true">⌕</span><span className="sr-only">Search occasions</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search styles..." className="w-full bg-transparent text-sm outline-none" /></label>
  </div>{searchOpen && <label className="flex items-center gap-2 border-t border-[#e3bfb4] px-5 py-3 md:hidden"><Icon name="search"/><span className="sr-only">Search occasions</span><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search styles..." className="w-full bg-transparent outline-none"/><button onClick={()=>setSearchOpen(false)} aria-label="Close search">×</button></label>}</header>
  {menu && <div className="fixed inset-0 z-50 bg-black/50" onClick={()=>setMenu(false)}><aside aria-label="Mobile navigation" className="h-full w-[min(82vw,320px)] bg-[#fff8f6] p-6 shadow-xl" onClick={e=>e.stopPropagation()}><div className="mb-10 flex items-center justify-between"><span className="brand text-2xl font-bold text-[#a93200]">KidsZone.</span><button onClick={()=>setMenu(false)} aria-label="Close menu" className="text-3xl">×</button></div><nav className="flex flex-col gap-6 text-lg font-bold">{[['Home','#top'],['Collections','#collections'],['Shop by Occasion','#occasions']].map(([name,href])=><a key={name} href={href} onClick={()=>setMenu(false)}>{name}</a>)}</nav></aside></div>}
 </>
}

export default Header
