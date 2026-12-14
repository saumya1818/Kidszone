import { useState } from 'react'
import './index.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ComingSoonPanel from './components/ComingSoonPanel.jsx'
import HomePage from './pages/HomePage.jsx'
import BoysPage from './pages/BoysPage.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import ProductPage from './pages/ProductPage.jsx'

function App(){
 const isProduct = window.location.pathname === '/product'
 const isCategory = window.location.pathname === '/boys/category'
 const isBoys = window.location.pathname === '/boys' || isCategory || isProduct
 const [menu,setMenu]=useState(false), [query,setQuery]=useState(''), [searchOpen,setSearchOpen]=useState(false), [panel,setPanel]=useState('')
 return <div className="min-h-screen bg-white text-[#261814]">
  <Header menu={menu} setMenu={setMenu} query={query} setQuery={setQuery} searchOpen={searchOpen} setSearchOpen={setSearchOpen} setPanel={setPanel}/>
  {isProduct ? <ProductPage setPanel={setPanel}/> : isCategory ? <CategoryPage setPanel={setPanel}/> : isBoys ? <BoysPage setPanel={setPanel}/> : <HomePage query={query} setPanel={setPanel}/>}
  <Footer isBoys={isBoys} setQuery={setQuery} setPanel={setPanel}/><ComingSoonPanel panel={panel} setPanel={setPanel}/></div>
}
export default App
