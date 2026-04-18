import axios from "axios";
import { BASE_URL, TIME_OUT } from "../config/api.config";

export const apiClient = axios.create({

    baseURL: BASE_URL,
    timeout: TIME_OUT
})