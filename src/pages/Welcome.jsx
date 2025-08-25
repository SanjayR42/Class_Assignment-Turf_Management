import { Link } from 'react-router-dom'

export default function Welcome(){
  return (
    <div className="container container-narrow py-5">
      <div className="text-center mb-4">
        <h1 className="mb-3">Welcome to Turf Management System</h1>
        <p className="text-muted">Manage, browse, and book your favorite turfs.</p>
      </div>
      <div className="d-flex justify-content-center gap-3">
        <Link to="/login" className="btn btn-primary btn-lg">Login</Link>
        <Link to="/register" className="btn btn-outline-secondary btn-lg">Register</Link>
      </div>
    </div>
  )
}