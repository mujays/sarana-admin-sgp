import { SignJWT, jwtVerify } from "jose";
import Cookies from "js-cookie";

const secretKey = process.env.NEXT_PUBLIC_AUTH_SECRET;
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .sign(key);
}

export async function decrypt(input: string): Promise<any> {
  const { payload } = await jwtVerify(input, key, {
    algorithms: ["HS256"],
  });
  return payload;
}

// MAIN AUTH

export async function login(data: any) {
  const session = await encrypt({
    data,
  });

  Cookies.set("session", session, {
    expires: process.env.NODE_ENV === "development" ? 7 : 1,
  });
}

export async function logout() {
  Cookies.remove("session");
}

export async function getSession() {
  const session = Cookies.get("session");
  if (!session) return null;
  return await decrypt(session);
}

export async function updateSession() {
  const session = Cookies.get("session");
  if (!session) return;

  const parsed = await decrypt(session);
  login(parsed);
}

// PROGRAM AUTH
export async function loginProgram(data: any) {
  const session = await encrypt({
    data,
  });

  Cookies.set("session_program", session, {
    expires: process.env.NODE_ENV === "development" ? 7 : 1,
  });
}

export async function logoutProgram() {
  Cookies.remove("session_program");
}

export async function getSessionProgram() {
  const session = Cookies.get("session_program");
  if (!session) return null;
  return await decrypt(session);
}

export async function updateSessionProgram() {
  const session = Cookies.get("session_program");
  if (!session) return;

  const parsed = await decrypt(session);
  login(parsed);
}

// KEUANGAN AUTH
export async function loginKeuangan(data: any) {
  const session = await encrypt({
    data,
  });

  Cookies.set("session_keuangan", session, {
    expires: process.env.NODE_ENV === "development" ? 7 : 1,
  });
}

export async function logoutKeuangan() {
  Cookies.remove("session_keuangan");
}

export async function getSessionKeuangan() {
  const session = Cookies.get("session_keuangan");
  if (!session) return null;
  return await decrypt(session);
}

export async function updateSessionKeuangan() {
  const session = Cookies.get("session_keuangan");
  if (!session) return;

  const parsed = await decrypt(session);
  login(parsed);
}

// CRM AUTH
export async function loginCRM(data: any) {
  const session = await encrypt({
    data,
  });

  Cookies.set("session_crm", session, {
    expires: process.env.NODE_ENV === "development" ? 7 : 1,
  });
}

export async function logoutCRM() {
  Cookies.remove("session_crm");
}

export async function getSessionCRM() {
  const session = Cookies.get("session_crm");
  if (!session) return null;
  return await decrypt(session);
}

export async function updateSessionCRM() {
  const session = Cookies.get("session_crm");
  if (!session) return;

  const parsed = await decrypt(session);
  login(parsed);
}

// CRM AUTH
export async function loginCMS(data: any) {
  const session = await encrypt({
    data,
  });

  Cookies.set("session_cms", session, {
    expires: process.env.NODE_ENV === "development" ? 7 : 1,
  });
}

export async function logoutCMS() {
  Cookies.remove("session_crm");
}

export async function getSessionCMS() {
  const session = Cookies.get("session_cms");
  if (!session) return null;
  return await decrypt(session);
}

export async function updateSessionCMS() {
  const session = Cookies.get("session_cms");
  if (!session) return;

  const parsed = await decrypt(session);
  login(parsed);
}
