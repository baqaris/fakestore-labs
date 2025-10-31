"use client";

import styles from "./page.module.css";
import CartProduct from "@/src/components/Cart/Cart";
import useCart from "@/src/hooks/useCart";
import { useEffect, useRef, useState, useCallback } from "react";
import axios from "axios";
import { fetchProduct, type RawProduct } from "@/src/lib/products";
import { useRouter } from "next/navigation";

export default function CartsPage() {
  const [data, setData] = useState<RawProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ctrlRef = useRef<AbortController | null>(null);
  const route = useRouter();

  const load = useCallback(async () => {
    ctrlRef.current?.abort();
    const ctrl = new AbortController();
    ctrlRef.current = ctrl;
    try {
      setLoading(true);
      setError(null);
      const list = await fetchProduct(ctrl.signal);
      setData(list);
    } catch (e) {
      if (axios.isCancel(e)) return;
      setError("Failed to load products");
    } finally {
      setLoading(false);
      if (ctrlRef.current === ctrl) ctrlRef.current = null;
    }
  }, []);

  useEffect(() => {
    load();
    return () => ctrlRef.current?.abort();
  }, [load]);

  // აქ გვჭირდება data → useCart(data)
  const { add, removeOne, clearItem, clearAll, totalCount, totalPrice, cartItems, setQty } = useCart(data);

  if (loading) return <div className={styles.main}><p>Loading…</p></div>;
  if (error)   return <div className={styles.main}><p>{error}</p></div>;

  return (
    <div className={styles.main}>
        <button onClick={()=> route.back()} className={styles.btn}>Back</button>
      <CartProduct
        onAdd={add}
        onRemove={removeOne}
        onClearItem={clearItem}
        onClearAll={clearAll}
        totalPrice={totalPrice}
        totlaCount={totalCount}  // ქვემოთ typo-საც დავაფიქსირებთ
        items={cartItems}
        onQty={setQty}
      
      />
    </div>
  );
}
