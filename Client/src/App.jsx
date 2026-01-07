import './App.css'
import Header from './components/Header'
import Footer from "./components/Footer"
import Home from './pages/Home'
import Adoption from './pages/Adoption'
import Products from './pages/Products'
import About from './pages/About'
import SupportAndContact from './pages/SupportAndContact'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <>
      <div style={{position: "sticky", top:0, backgroundColor: "white", zIndex: "1"}}>
        <Header/>
        <hr/>
      </div>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/adoption" element={<Adoption/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/support&contact" element={<SupportAndContact/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
      </Routes>
      <hr/>
      <Footer/>
    </>
  )
}

export default App
