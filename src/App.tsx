import './App.css'
import Home from './Components/Dashboard/Home/Home'
import { Routes, Route, Navigate } from 'react-router-dom'
import Inventory from './Components/Dashboard/Inventory/Inventory'
import Customers from './Components/Dashboard/Customers/Customers'
import Login from './Components/Dashboard/LoginSingUp/Login'
import ProtectedRoute from './Components/ProtectedRoute'
import Sales from './Components/Dashboard/Sales/Sales'
import Design from './Components/Dashboard/Inventory/Design'
import AuthCallback from './Components/AuthCallback'



function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Navigate to="/Dashboard" />} />
        <Route path='/login' element={<Login />} />
        <Route path='/auth/callback' element={<AuthCallback />} />
        <Route element={<ProtectedRoute /> } >
          <Route path='/Dashboard' element={<Home />} >
            {/* <Route index element={<Home />}/> */}
            <Route path='Inventory' element={<Inventory />} />
            <Route path='Design' element={<Design />} />
            <Route path='Sales' element={<Sales />} />
            <Route path='Customers' element={<Customers />} />

          </Route>
        </Route>
      </Routes>
    </>
  )
}

export default App
