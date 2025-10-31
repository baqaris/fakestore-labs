// app\products\[id]\page.tsx

"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import styles from "./page.module.css";
import axios from "axios";
import { fetchProductById, type RawProduct } from "@/src/lib/products";
import { useParams, notFound, useRouter } from "next/navigation";


export default function ProductById() {

  const route = useRouter();

  const [data, setData] = useState<RawProduct | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const params = useParams<{ id: string | string[] }>();
  const idStr = Array.isArray(params.id) ? params.id[0] : params.id;
  const productId = Number(idStr);

  const ctrlRef = useRef<AbortController | null>(null);

  if (!Number.isFinite(productId) || productId <= 0) {
    return notFound();
  }

  const loadById = useCallback(async () => {

    ctrlRef.current?.abort();
    const ctrl = new AbortController();
    ctrlRef.current = ctrl;
    try {
      setLoading(true);
      setError(null);
      setData(null);
      const resById = await fetchProductById(productId, ctrl.signal);
      setData(resById);
    } catch (e: unknown) {
      if (axios.isCancel(e)) return;
      if (axios.isAxiosError(e)) {
        setError(e?.message ?? "Loading product id failed")
      } else {
        setError("Error");
      }
    } finally {
      setLoading(false);
      if (ctrlRef.current === ctrl) ctrlRef.current = null;
    }

  }, [productId]);

  useEffect(() => {
    loadById();
    return () => ctrlRef.current?.abort();
  }, [loadById]);


  if (loading) return (
    <div>
      <p>Loading...</p>
    </div>
  )


  if (error) return (
    <div>
      <p>Error: {error}</p>
      <button onClick={loadById}>Reload</button>
      <button onClick={() => route.back()} className={styles.backBtn}>Back</button>
    </div>
  )

  if (!data) return (
    <div>
      <p></p>
    </div>
  )
  return (
    <main className={styles.main}>
      <button onClick={() => route.back()} className={styles.backBtn}> Back </button>
      <div className={styles.producrtId}>
        <ul className={styles.apparance}>
          <li>
            {
              data && <img src={data.image} alt={data.title} width={500} height={500} loading="lazy" />
            }
          </li>
          <div className={styles.information}>
            <li>
              <p>{data.category}</p>
            </li>
            <li>
              <p>{data.description}</p>
            </li>
            <li>
              {data.title}
            </li>
            <li>
              <p>USD - {data.price}</p>
            </li>
            <button type="button">Buy</button>
          </div>

        </ul>

      </div>
    </main>
  )

}