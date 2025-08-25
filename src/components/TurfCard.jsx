export default function TurfCard({ turf, onAdd, onEdit, onDelete }){
  return (
    <div className="card h-100">
      <div className="card-body">
        <h5 className="card-title">{turf.title}</h5>
        <p className="card-text mb-1">{turf.location}</p>
        <p className="text-muted">₹ {turf.price}</p>
        <p>{turf.description}</p>
        <div className="d-flex gap-2">
          {onAdd && <button className="btn btn-primary" onClick={()=>onAdd(turf)}>Add to Cart</button>}
          {onEdit && <button className="btn btn-warning" onClick={()=>onEdit(turf)}>Edit</button>}
          {onDelete && <button className="btn btn-danger" onClick={()=>onDelete(turf)}>Delete</button>}
        </div>
      </div>
    </div>
  )
}