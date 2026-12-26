import { useMutation, useQueryClient } from "@tanstack/react-query";
import { borrowRequest, removeRequest, returnRequest } from "../api";
import type { Equipment } from "../types";
import { USER_ID } from "../user";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
}

export function EquipmentRow({ item }: RowProps) {
  const queryClient = useQueryClient();

  const borrow = useMutation({
    mutationFn: (id: number) => borrowRequest(id, USER_ID),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  const giveBack = useMutation({
    mutationFn: (id: number) => returnRequest(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  const remove = useMutation({
    mutationFn: (id: number) => removeRequest(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  const pending = borrow.isPending || giveBack.isPending || remove.isPending;
  const error = borrow.error ?? giveBack.error ?? remove.error;
  const free = item.status === "available";

  return (
    <li className={free ? "row free" : "row busy"}>
      {item.name} · {free ? "ว่าง" : `${item.borrowedBy ?? "-"}ยืม`}
      {free ? (
        <button type="button" onClick={() => borrow.mutate(item.id)} disabled={pending}>
          ยืม
        </button>
      ) : (
        <button type="button" onClick={() => giveBack.mutate(item.id)} disabled={pending}>
          คืน
        </button>
      )}
      <button type="button" onClick={() => remove.mutate(item.id)} disabled={pending}>
        ลบ
      </button>
      {error !== null && <span role="alert">{error.message}</span>}
    </li>
  );
}
