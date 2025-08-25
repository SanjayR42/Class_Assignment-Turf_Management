import { Routes, Route, Navigate } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'
import Cart from './pages/cart'
import Checkout from './pages/Checkout'
import EditTurf from './pages/EditTurf'

function getUser(){
  const raw = localStorage.getItem('tm_user')
  return raw ? JSON.parse(raw) : null
}

function RequireAuth({ children, role }){
  const user = getUser()
  if(!user) return <Navigate to="/login" replace />
  if(role && user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin' : '/user'} replace />
  return children
}

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/user" element={<UserDashboard />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/admin/edit/:id" element={<EditTurf />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}