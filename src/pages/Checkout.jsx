import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserNavbar from "../components/UserNavbar";
import { CartApi, BookingApi, AuthApi } from "../services/ApiService";

export default function Checkout() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const user = AuthApi.me();
  const nav = useNavigate();

  useEffect(() => {
    const load = async () => {
      const data = await CartApi.list();
      setItems(data);
      setTotal(data.reduce((s, i) => s + i.turf.price * i.quantity, 0));
    };
    load();
  }, []);

  const placeOrder = async () => {
    for (const it of items) {
      await BookingApi.create({
        user,
        turf: it.turf,
        quantity: it.quantity,
        total: it.turf.price * it.quantity,
      });
    }
    await CartApi.empty();
    alert("Booking successful!");
    nav("/user");
  };

  return (
    <div>
      <UserNavbar />
      <div className="container container-narrow py-3">
        <div className="card p-3">
          <h5 className="mb-3">Checkout</h5>
          {items.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              <ul className="list-group mb-3">
                {items.map((it) => (
                  <li key={it.id} className="list-group-item d-flex justify-content-between align-items-center">
                    {it.turf.title} × {it.quantity}
                    <span>₹ {it.turf.price * it.quantity}</span>
                  </li>
                ))}
              </ul>
              <h5 className="text-end mb-3">Total: ₹ {total}</h5>
              <button className="btn btn-success w-100" onClick={placeOrder}>
                Confirm Booking
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
