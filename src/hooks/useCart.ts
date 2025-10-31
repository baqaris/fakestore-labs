//src\hooks\useCart.ts








import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import type { RawProduct } from "../lib/products";
import {
  type Counts,
  type Id,
  add as addFn,
  removeOne as removeOneFn,
  clearItem as clearItemFn,
  clearAll as clearAllFn,
  qty as qtyFn,
  totalPrice as totalPriceFn,
  totalCount as totalCountFn,
  buildCartItems,
} from "../lib/cart";

const STORAGE_KEY = "product_v1";

function loadCounts(): Counts {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Counts) : {};
  } catch {
    return {};
  }
}

function saveCounts(counts: Counts) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
  } catch {}
}

export default function useCart(productList?: RawProduct[]) {
  const [counts, setCounts] = useState<Counts>({});
  const firstRender = useRef(true);

  // Load once
  useEffect(() => {
    setCounts(loadCounts());
  }, []);

  // Persist after first render
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    saveCounts(counts);
  }, [counts]);

  // Actions
  const add = useCallback((id: Id) => {
    setCounts((prev) => addFn(prev, id));
  }, []);

  const removeOne = useCallback((id: Id) => {
    setCounts((prev) => removeOneFn(prev, id));
  }, []);

  const clearItem = useCallback((id: Id) => {
    setCounts((prev) => clearItemFn(prev, id));
  }, []);

  const setQty = useCallback((id: Id, q: number) => {
    setCounts((prev) => qtyFn(prev, id, q));
  }, []);

  const clearAll = useCallback(() => {
    setCounts(() => clearAllFn());
  }, []);

  // Selectors
  const totalCount = useMemo(() => totalCountFn(counts), [counts]);

  const totalPrice = useMemo(
    () => (productList ? totalPriceFn(counts, productList) : 0),
    [counts, productList]
  );

  const cartItems = useMemo(
    () => buildCartItems(counts, productList),
    [counts, productList]
  );

  const getQty = useCallback((id: Id) => counts[id] ?? 0, [counts]);

  return {
    counts,
    add,
    removeOne,
    clearItem,
    clearAll,
    setQty,
    getQty,
    totalCount,
    totalPrice,
    cartItems,
  };
}
