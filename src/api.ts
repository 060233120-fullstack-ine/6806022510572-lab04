import type { Equipment } from "./types";

export async function getItems(): Promise<Equipment[]> {
  const res = await fetch("/api/items");
  if (!res.ok) {
    throw new Error(`โหลดไม่สำเร็จ (${res.status})`);
  }
  const data: Equipment[] = await res.json();
  return data;
}
