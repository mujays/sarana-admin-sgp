import { SignJWT, jwtVerify } from "jose";
import Cookies from "js-cookie";

const secretKey = process.env.NEXT_PUBLIC_AUTH_SECRET;
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: any) {
  return await new SignJWT(payload).setProtectedHeader({ alg: "HS256" }).setIssuedAt().sign(key);
}

export async function decrypt(input: string): Promise<any> {
  const { payload } = await jwtVerify(input, key, {
    algorithms: ["HS256"],
  });
  return payload;
}

// CORE AUTH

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
