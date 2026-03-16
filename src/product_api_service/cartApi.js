import axios from "axios";

const BASE_URL = "http://localhost:7500";
export let CART_API = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "Appliction/json",
  },
});
