import axios from "axios";

const client = axios.create({
  baseURL: "http://localhost:5000/api/donations", // backend server base
  timeout: 10000,
});

export default client;
