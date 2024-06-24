import { getSessionProgram, logoutProgram } from "@/lib/auth";
import axios, { AxiosError } from "axios";

const API_VERSION = "/api/v1";

const axiosConfigProgram = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL_PROGRAM + API_VERSION,
  headers: {
    Accept: "application/json",
  },
});

axiosConfigProgram.interceptors.request.use(
  async function (config) {
    const session = await getSessionProgram();
    if (session?.data?.token) {
      config.headers.Authorization = "Bearer " + session?.data?.token;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

axiosConfigProgram.interceptors.response.use(
  function (res) {
    return res;
  },
  async function (error: AxiosError) {
    if (error.response) {
      if (error.response.status === 401) {
        // * Unauthorized
        try {
          logoutProgram();
          window.location.href = "/";
        } catch (_error) {
          return Promise.reject(_error);
        }
      }
    }
    return Promise.reject(error);
  }
);

export default axiosConfigProgram;
