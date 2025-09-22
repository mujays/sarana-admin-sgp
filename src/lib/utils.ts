import { type ClassValue, clsx } from "clsx";
import moment from "moment-timezone";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getYearsList() {
  const currentYear = new Date().getFullYear();
  const yearsArray = Array.from(
    { length: currentYear - 2019 },
    (_, index) => 2020 + index
  );
  return yearsArray;
}

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export function generateRandomAlphaNumeric(length: number): string {
  const charset =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    result += charset[randomIndex];
  }
  return result;
}

export function getLastPath(pathname: string) {
  const arrPath = pathname.split("/");
  const length = arrPath.length;
  if (length) {
    return arrPath[length - 1];
  }
  return "/";
}

export function dateUTC(date: Date) {
  return moment.utc(date).tz("Asia/Jakarta");
}

export function getDayOfWeek(num: number): string {
  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

  if (num < 1 || num > 7) {
    throw new Error("Please enter 1-7");
  }

  return days[num - 1];
}
