import axios from "axios";

const BASE_URL = "http://localhost:7800";
export let API = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "Appliction/json",
  },
});
