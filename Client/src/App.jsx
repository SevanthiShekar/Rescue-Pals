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
import Error404 from './pages/Error404'
import Logout from './pages/Logout'
import DisplayAll from "./pages/DisplayAll"
import DisplayOne from './pages/DisplayOne'
import AdminContacts from './pages/AdminContacts'
import AdminUsers from './pages/AdminUsers'
import AdminSubscribers from './pages/AdminSubscribers'
import AdminAdoption from './pages/AdminAdoption'
import AdminProducts from './pages/AdminProducts'
import Unauthorized from "./pages/Unauthorized"
import Admin from './pages/Admin'

function App() {
  return (
    <div className='app'>
      <div style={{position: "sticky", top:0, backgroundColor: "white", zIndex: "1"}}>
        <Header/>
        <hr/>
      </div>

      <main className='content'>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/adoption" element={<Adoption/>}/>
          <Route path="/adoption/:type" element={<DisplayAll/>}/>
          <Route path="/adoption/:type/:id" element={<DisplayOne/>}/>
          <Route path="/products" element={<Products/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/support&contact" element={<SupportAndContact/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<Signup/>}/>
          <Route path="/logout" element={<Logout/>}/>
          <Route path="*" element={<Error404/>}/>
          <Route path="/unauthorized" element={<Unauthorized/>}/>

          <Route path="/admin" element={<Admin/>}>
            <Route path="users" element={<AdminUsers/>}/>
            <Route path="contacts" element={<AdminContacts/>}/>
            <Route path="adoption" element={<AdminAdoption/>}/>           
            <Route path="products" element={<AdminProducts/>}/>
            <Route path="subscribers" element={<AdminSubscribers/>}/>
          </Route>
        </Routes>
      </main>

      <hr/>
      <Footer/>
    </div>
  )
}

export default App
