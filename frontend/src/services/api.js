import axios from "axios";

export const submitFormAPI = (data) => {
  return axios.post("http://localhost:5000/api/form/submit", data);
};