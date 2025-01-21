import { getSessionCMS, logoutCMS } from "@/lib/auth";
import axios, { AxiosError } from "axios";

const API_VERSION = "/api/v1";

const axiosConfigCms = axios.create({
  baseURL: "/api/cms" + API_VERSION,
  headers: {
    Accept: "application/json",
  },
});

axiosConfigCms.interceptors.request.use(
  async function (config) {
    const session = await getSessionCMS();
    if (session?.data?.token) {
      config.headers.Authorization = "Bearer " + session?.data?.token;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

axiosConfigCms.interceptors.response.use(
  function (res) {
    return res;
  },
  async function (error: AxiosError) {
    if (error.response) {
      if (error.response.status === 401) {
        // * Unauthorized
        try {
          logoutCMS();
          window.location.href = "/";
        } catch (_error) {
          return Promise.reject(_error);
        }
      }
    }
    return Promise.reject(error);
  }
);

export default axiosConfigCms;
