"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import axios from "axios";

import { fetchProductByid,RawProduct } from "@/src/lib/products";

export default function ProductIdPage() {
  const params = useParams<{ id: string | string[] }>();
  const idStr = Array.isArray(params.id) ? params.id[0] : params.id;
  const productId = Number(idStr);

  const [data, setData] = useState<RawProduct | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const ctrlRef = useRef<AbortController | null>(null);

  const loadId = useCallback(async () => {
    // ID ვალიდაცია
    if (!Number.isFinite(productId) || productId <= 0) {
      notFound(); // ან setError("Invalid id")
      return;
    }

    // გაუქმე წინა რექვესთი
    ctrlRef.current?.abort();
    const ctrl = new AbortController();
    ctrlRef.current = ctrl;

    try {
      setLoading(true);
      setError(null);
      setData(null);

      const result = await fetchProductByid(productId, ctrl.signal);
      setData(result);
    } catch (e: unknown) {
      if (axios.isCancel(e)) return;
      if (axios.isAxiosError(e)) {
        setError(e.message ?? "Loading failed");
      } else {
        setError("ვერ ჩაიტვირთა!");
      }
    } finally {
      setLoading(false);
      if (ctrlRef.current === ctrl) ctrlRef.current = null;
    }
  }, [productId]);

  useEffect(() => {
    loadId();
    return () => ctrlRef.current?.abort();
  }, [loadId]);

  if (loading) {
    return (
      <div>
        <p>Loading…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <button onClick={loadId}>Reload</button>{" "}
        <Link href="/products">Back</Link>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div>
      <ul>
        <li>
          <img
            src={data.image}
            alt={data.title}
            loading="lazy"
            width={400}
            height={400}
          />
        </li>
        <li>
          <h2>{data.title}</h2>
        </li>
        <li>
          <p>{data.description}</p>
        </li>
        <li>
          <p>{data.category}</p>
        </li>
        <li>
          <p>{data.price?.toFixed(2)}</p>
        </li>
      </ul>
      <button type="button">Buy</button>{" "}
      <Link href="/products">უკან</Link>
    </div>
  );
}
