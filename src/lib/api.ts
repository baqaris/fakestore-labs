import axios from "axios";

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLICK_API_URL ?? "https://fakestoreapi.com",
    timeout:10000,
});