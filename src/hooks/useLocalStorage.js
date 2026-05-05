import { useState } from "react";

// Generic hook: reads from localStorage, falls back to initialValue
const useLocalStorage = (key, initialValue) => {
  const [stored, setStored] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const val = typeof value === "function" ? value(stored) : value;
      setStored(val);
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.error("localStorage write error:", e);
    }
  };

  return [stored, setValue];
};

export default useLocalStorage;
