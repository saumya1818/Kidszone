import Icon from './Icon.jsx'

function Footer({ isBoys, setQuery, setPanel }) {
 return <>
  <footer className="mb-20 xl:mb-0 mt-12 bg-[#a93200] px-5 py-6 text-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 lg:px-5"><span className="brand text-xl font-bold">KidsZone.</span><span className="text-xs font-bold tracking-widest">ORANGE EDITION © 2026</span></div></footer><nav aria-label="Mobile shortcuts" className="fixed inset-x-0 bottom-0 z-40 flex justify-around bg-white/75 backdrop-blur-md px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] xl:hidden">{[['home','Home'],['collections','Collections'],['wishlist','Wishlist'],['reels','Reels'],['luxe','Luxe']].map(([icon,label])=><button key={icon} onClick={()=>{if(icon==='home'){if(isBoys) window.location.href='/'; else window.scrollTo({top:0,behavior:'smooth'})}else if(icon==='collections'){document.getElementById(isBoys?'boys-collections':'collections')?.scrollIntoView({behavior:'smooth'})}else if(icon==='luxe'){if(isBoys) document.getElementById('boys-collections')?.scrollIntoView({behavior:'smooth'}); else {setQuery('Luxe'); document.getElementById('occasions')?.scrollIntoView()}}else setPanel(label)}} className="flex min-w-0 flex-1 flex-col items-center gap-1 p-1 text-xs font-bold text-[#5a4139]"><Icon name={icon}/>{label}</button>)}</nav>
 </>
}

export default Footer
