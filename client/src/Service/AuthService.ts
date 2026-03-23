import axios from "axios";

export interface LoginRequest {
    email: string,
    password: string
}

export interface LoginResponse {
    token: string,
    role: string
}

export const login = async (data: LoginRequest) => {
    return await axios.post("http://localhost:8080/api/v1.0/login", data);
}