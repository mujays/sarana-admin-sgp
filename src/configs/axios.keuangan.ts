import { getSessionKeuangan, logoutKeuangan } from "@/lib/auth";
import axios, { AxiosError } from "axios";

const API_VERSION = "/api/v1";

const axiosConfigFinance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL_FINANCE + API_VERSION,
  headers: {
    Accept: "application/json",
  },
});

axiosConfigFinance.interceptors.request.use(
  async function (config) {
    const session = await getSessionKeuangan();
    if (session?.data?.token) {
      config.headers.Authorization = "Bearer " + session?.data?.token;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

axiosConfigFinance.interceptors.response.use(
  function (res) {
    return res;
  },
  async function (error: AxiosError) {
    if (error.response) {
      if (error.response.status === 401) {
        // * Unauthorized
        try {
          logoutKeuangan();
          window.location.href = "/";
        } catch (_error) {
          return Promise.reject(_error);
        }
      }
    }
    return Promise.reject(error);
  }
);

export default axiosConfigFinance;
