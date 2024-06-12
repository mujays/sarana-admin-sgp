import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getYearsList() {
  const currentYear = new Date().getFullYear();
  const yearsArray = Array.from({ length: currentYear - 2019 }, (_, index) => 2020 + index);
  return yearsArray;
}
