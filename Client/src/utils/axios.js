import axios from "axios";

axios.defaults.baseURL = "http://localhost:4040";
axios.defaults.withCredentials = true;

export default axios;
