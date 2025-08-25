import { useEffect, useState } from "react";
import UserNavbar from "../components/UserNavbar";
import { CartApi } from "../services/ApiService";

export default function Cart() {
  const [items, setItems] = useState([]);

  const load = async () => setItems(await CartApi.list());
  useEffect(() => {
    load();
  }, []);

  const inc = async (it) => {
    await CartApi.update(it.id, { ...it, quantity: it.quantity + 1 });
    load();
  };

  const dec = async (it) => {
    const q = Math.max(1, it.quantity - 1);
    await CartApi.update(it.id, { ...it, quantity: q });
    load();
  };

  const remove = async (it) => {
    await CartApi.remove(it.id);
    load();
  };

  const total = items.reduce((s, i) => s + i.turf.price * i.quantity, 0);

  return (
    <div>
      <UserNavbar />
      <div className="container container-narrow py-3">
        <div className="card p-3">
          <h5 className="mb-3">Cart</h5>
          {items.length === 0 && <p>Your cart is empty.</p>}

          {items.map((it) => (
            <div key={it.id} className="d-flex align-items-center justify-content-between border-bottom py-2">
              <div>
                <strong>{it.turf.title}</strong> <br />
                ₹ {it.turf.price} × {it.quantity}
              </div>
              <div className="d-flex gap-2">
                <button className="btn btn-sm btn-outline-secondary" onClick={() => dec(it)}>-</button>
                <span>{it.quantity}</span>
                <button className="btn btn-sm btn-outline-secondary" onClick={() => inc(it)}>+</button>
                <button className="btn btn-sm btn-danger" onClick={() => remove(it)}>Remove</button>
              </div>
            </div>
          ))}

          {items.length > 0 && (
            <div className="mt-3 text-end">
              <h5>Total: ₹ {total}</h5>
              <a href="/checkout" className="btn btn-primary mt-2">Proceed to Checkout</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
