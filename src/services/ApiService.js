import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001", 
});

export const AuthApi = {
  login: async (email, password) => {
  const { data } = await api.get("/users", { params: { email } });

  if (data.length === 0) {
    throw new Error("User not found");
  }

  const user = data[0];
  if (user.password !== password) {
    throw new Error("Invalid password");
  }

  localStorage.setItem("user", JSON.stringify(user));
  return user;
},
  logout: () => {
    localStorage.removeItem("user");
  },
  me: () => {
    const u = localStorage.getItem("user");
    return u ? JSON.parse(u) : null;
  },
};

export const TurfApi = {
  list: async () => {
    const { data } = await api.get("/turfs");
    return data;
  },
  get: async (id) => {
    const { data } = await api.get(`/turfs/${id}`);
    return data;
  },
  create: async (turf) => {
    const { data } = await api.post("/turfs", turf);
    return data;
  },
  update: async (id, turf) => {
    const { data } = await api.put(`/turfs/${id}`, turf);
    return data;
  },
  remove: async (id) => {
    await api.delete(`/turfs/${id}`);
  },
};

export const CartApi = {
  list: async () => {
    const { data } = await api.get("/cart");
    return data;
  },
  add: async (item) => {
    const { data } = await api.post("/cart", item);
    return data;
  },
  update: async (id, item) => {
    const { data } = await api.put(`/cart/${id}`, item);
    return data;
  },
  remove: async (id) => {
    await api.delete(`/cart/${id}`);
  },
  empty: async () => {
    const { data } = await api.get("/cart");
    for (const item of data) {
      await api.delete(`/cart/${item.id}`);
    }
  },
};

export const BookingApi = {
  list: async () => {
    const { data } = await api.get("/bookings");
    return data;
  },
  create: async (booking) => {
    const { data } = await api.post("/bookings", booking);
    return data;
  },
};
