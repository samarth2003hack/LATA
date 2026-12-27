import { useEffect, useState } from "react";
import { BagContext } from "./useBag.js";

const STORAGE_KEY = "lata-bag";

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function BagProvider({ children }) {
  const [items, setItems] = useState(loadBag);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function addItem(item) {
    setItems((current) => {
      if (!current.some((i) => i.key === item.key)) {
        return [...current, { ...item, quantity: 1 }];
      }
      return current.map((i) =>
        i.key === item.key
          ? { ...i, quantity: Math.min(i.quantity + 1, 20) }
          : i,
      );
    });
  }
  function removeItem(key) {
    setItems((current) => current.filter((i) => i.key !== key));
  }

  function changeQuantity(key, amount) {
    setItems((current) =>
      current.map((i) =>
        i.key === key
          ? { ...i, quantity: Math.min(20, Math.max(1, i.quantity + amount)) }
          : i,
      ),
    );
  }
  function clearBag() {
    setItems([]);
  }

  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <BagContext
      value={{ items, count, addItem, removeItem, changeQuantity, clearBag }}
    >
      {children}
    </BagContext>
  );
}

export default BagProvider;
