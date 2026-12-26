import { useEffect, useState } from "react";
import { getItems } from "./api";
import { EquipmentList } from "./components/EquipmentList";
import { listAvailable } from "./domain/borrowRules";
import type { Equipment } from "./types";

export default function App() {
  const [items, setItems] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    getItems()
      .then((data) => {
        if (!cancelled) {
          setItems(data);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "โหลดไม่สำเร็จ");
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <main>
        <h1>ระบบยืม-คืนอุปกรณ์</h1>
        <p>กำลังโหลด...</p>
      </main>
    );
  }

  if (error !== "") {
    return (
      <main>
        <h1>ระบบยืม-คืนอุปกรณ์</h1>
        <p role="alert">{error}</p>
      </main>
    );
  }

  const available = listAvailable(items).length;

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {available}
      </p>
      <EquipmentList items={items} />
    </main>
  );
}
