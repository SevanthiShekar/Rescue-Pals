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
import DisplayProduct from './pages/DisplayProduct'
import AdminContacts from './pages/AdminContacts'
import AdminUsers from './pages/AdminUsers'
import AdminSubscribers from './pages/AdminSubscribers'
import AdminAdoption from './pages/AdminAdoption'
import AdminProducts from './pages/AdminProducts'
import Unauthorized from "./pages/Unauthorized"
import Admin from './pages/Admin'
import UserProfile from './pages/UserProfile'
import UserApplications from './pages/UserApplications'
import UserCart from './pages/UserCart'
import AdminApplications from './pages/AdminApplications'
import Application from './pages/Application'
import ScrollToTop from './components/scrollToTop'
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/health`)
      .catch(() => {});
  }, []);
  //This is to fix render cold start issues. Wake up the server before any requests.
  //Trying a new deployment on Vercel to fix login issues.

  return (
    <div className='app'>
      <div style={{position: "sticky", top:0, backgroundColor: "white", zIndex: "1"}}>
        <Header/>
        <hr/>
      </div>

      <main className='content'>
        <ScrollToTop/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/complete-application" element={<Application/>}/>
          <Route path="/adoption" element={<Adoption/>}/>
          <Route path="/adoption/:type" element={<DisplayAll/>}/>
          <Route path="/adoption/:type/:id" element={<DisplayOne/>}/>
          <Route path="/products" element={<Products/>}/>
          <Route path="/products/:category/:id" element={<DisplayProduct/>}/>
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
            <Route path="applications" element={<AdminApplications/>}/>         
            <Route path="products" element={<AdminProducts/>}/>
            <Route path="subscribers" element={<AdminSubscribers/>}/>
          </Route>

          <Route path="/profile" element={<UserProfile/>}/>
          <Route path="/applications" element={<UserApplications/>}/>
          <Route path="/cart" element={<UserCart/>}/>
        </Routes>
      </main>

      <hr/>
      <Footer/>
    </div>
  )
}

export default App
