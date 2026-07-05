import axios from "axios";

const axiosSecure = axios.create({
  baseURL: "https://api-study-connect.onrender.com/",
  withCredentials: true,
});

export default axiosSecure;