import axios from "axios";

const API = axios.create({
    baseURL: "https://localhost:7066/api", 
});

// REGISTER (SIGNUP)
export const registerUser = async (data) => {
    return await API.post("/Users/signup", {
        userName: data.email,          
        password: data.password,
        patientId: data.phone,        
        role: "Patient"
    });
};

// LOGIN
export const loginUser = async (email, password) => {
    return await API.post("/Users/login", {
        userName: email,
        password: password
    });
};
