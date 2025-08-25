import { Link, useNavigate } from 'react-router-dom'
import { AuthApi } from '../services/ApiService'

export default function UserNavbar(){
  const nav = useNavigate()
  const logout = ()=>{ AuthApi.logout(); nav('/') }
  return (
    <nav className="navbar navbar-expand-lg bg-light mb-3">
      <div className="container">
        <span className="navbar-brand">Turf</span>
        <div className="navbar-nav gap-2">
          <Link className="nav-link" to="/user">Browse Turfs</Link>
          <Link className="nav-link" to="/cart">Cart</Link>
          <Link className="nav-link" to="/checkout">Checkout</Link>
          <button className="btn btn-outline-danger ms-3" onClick={logout}>Logout</button>
        </div>
      </div>
    </nav>
  )
}