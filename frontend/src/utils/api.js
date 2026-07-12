//centeralized API setup

import axios from "axios";
import qs from "qs";
console.log("ENV:", import.meta.env.VITE_API_URL);
const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, "");
const api = axios.create({
  baseURL: apiUrl ? `${apiUrl}/api` : "/api",
  withCredentials: true,
  paramsSerializer: (params) => qs.stringify(params, { arrayFormat: "repeat" }),
});

export default api;
