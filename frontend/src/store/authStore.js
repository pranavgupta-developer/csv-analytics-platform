import { create } from "zustand";
import API from "../api/client";

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("token") || null,

  register: async (email, password) => {
    await API.post("/auth/register", null, {
      params: { email, password },
    });
  },

  login: async (email, password) => {
    const res = await API.post("/auth/login", null, {
      params: { email, password },
    });

    const token = res.data.access_token;
    localStorage.setItem("token", token);

    const userRes = await API.get("/auth/me");

    set({
      token,
      user: userRes.data,
    });
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null, user: null });
  },

  fetchUser: async () => {
    try {
      const res = await API.get("/auth/me");
      set({ user: res.data });
    } catch {
      set({ user: null });
    }
  },
}));