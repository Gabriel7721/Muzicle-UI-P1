import axios from "axios";

const api = axios.create({
  baseURL: "http://10.0.2.2:9999/api",
  // baseURL: "http://192.168.1.10:9999/api",
});

export default api;
