import { useQuery } from "@tanstack/react-query";
import { getItems } from "./api";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";
import { listAvailable } from "./domain/borrowRules";

export default function App() {
  const { data: items, isPending, isError, error } = useQuery({
    queryKey: ["items"],
    queryFn: getItems,
  });

  if (isPending) {
    return (
      <main>
        <h1>ระบบยืม-คืนอุปกรณ์</h1>
        <p>กำลังโหลด...</p>
      </main>
    );
  }

  if (isError) {
    return (
      <main>
        <h1>ระบบยืม-คืนอุปกรณ์</h1>
        <p role="alert">{error instanceof Error ? error.message : "โหลดไม่สำเร็จ"}</p>
      </main>
    );
  }

  const available = listAvailable(items).length;

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <AddForm />
      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {available}
      </p>
      <EquipmentList items={items} />
    </main>
  );
}
