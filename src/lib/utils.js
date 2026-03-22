import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs) => twMerge(clsx(inputs));

export const formatDistanceKm = (km) => `${Number(km || 0).toFixed(1)} km`;

export const safeArray = (value) => (Array.isArray(value) ? value : []);
