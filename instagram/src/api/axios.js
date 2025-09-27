import axios from 'axios';

const instance = axios.create({
  baseURL: "http://localhost:2999/api",
  headers: {
    "Content-Type": "application/json"
    
  }
});


export const loginUser = (username, password) => {
    try {
        const response = instance.post("/login", { username , password})
        return response;
    } catch (error) {
        const {response} = error;
        return response;
    }
}

