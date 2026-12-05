function ComingSoonPanel({ panel, setPanel }) {
 return panel && <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50" onClick={()=>setPanel('')}><section role="dialog" aria-modal="true" aria-label={panel} onClick={e=>e.stopPropagation()} className="w-full max-w-lg rounded-t-3xl bg-[#fff8f6] p-6"><div className="flex justify-between"><h2 className="brand text-2xl font-bold">{panel}</h2><button onClick={()=>setPanel('')} aria-label="Close" className="text-3xl">×</button></div><p className="mt-4 text-[#765b51]">{panel} is coming soon.</p></section></div>
}

export default ComingSoonPanel
