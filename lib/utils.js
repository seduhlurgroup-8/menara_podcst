import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const getImagePath = (path) => {
  return process.env.NODE_ENV === 'production' ? `/menara_podcst${path}` : path;
};
