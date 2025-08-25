import { useEffect, useState } from "react";
import UserNavbar from "../components/UserNavbar";
import TurfCard from "../components/TurfCard";
import { TurfApi, CartApi, AuthApi } from "../services/ApiService";

export default function UserDashboard() {
  const [turfs, setTurfs] = useState([]);
  const user = AuthApi.me();

  useEffect(() => {
    TurfApi.list().then(setTurfs);
  }, []);

  const onAdd = async (turf) => {
    await CartApi.add({ turf, user, quantity: 1 });
    alert("Added to cart!");
  };

  return (
    <div>
      <UserNavbar />
      <div className="container py-3">
        <h3 className="mb-3">Available Turfs</h3>
        <div className="row row-cols-1 row-cols-md-2 g-3">
          {turfs.map((t) => (
            <div key={t.id} className="col">
              <TurfCard turf={t} onAdd={onAdd} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
