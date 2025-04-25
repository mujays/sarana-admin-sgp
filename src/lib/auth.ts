import Cookies from "js-cookie";

const secretKey = process.env.NEXT_PUBLIC_AUTH_SECRET;
const key = new TextEncoder().encode(secretKey);

// MAIN AUTH

export async function login(data: any) {
  Cookies.set("session", data, {
    expires: process.env.NODE_ENV === "development" ? 7 : 1,
  });
}

export async function logout() {
  Cookies.remove("session");
}

export async function getSession() {
  const session = Cookies.get("session");
  return session;
}

// PROGRAM AUTH
export async function loginProgram(data: any) {
  localStorage.setItem("session_program", data);
}

export async function logoutProgram() {
  localStorage.removeItem("session_program");
}

export function getSessionProgram() {
  const session = localStorage.getItem("session_program");
  return session;
}

// KEUANGAN AUTH
export async function loginKeuangan(data: any) {
  localStorage.setItem("session_keuangan", data);
}

export async function logoutKeuangan() {
  localStorage.removeItem("session_keuangan");
}

export function getSessionKeuangan() {
  const session = localStorage.getItem("session_keuangan");
  return session;
}
// CRM AUTH
export async function loginCRM(data: any) {
  localStorage.setItem("session_crm", data);
}

export async function logoutCRM() {
  localStorage.removeItem("session_crm");
}

export function getSessionCRM() {
  const session = localStorage.getItem("session_crm");
  return session;
}

// CRM AUTH
export async function loginCMS(data: any) {
  localStorage.setItem("session_cms", data);
}

export async function logoutCMS() {
  localStorage.removeItem("session_cms");
}

export function getSessionCMS() {
  const session = localStorage.getItem("session_cms");
  return session;
}
