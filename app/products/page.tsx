// app/products/page.tsx
"use client";

import {
  useEffect,
  useState,
  useDeferredValue,
  useMemo,
  useRef,
  useCallback,
} from "react";
import axios from "axios";
import { type RawProduct, deleteProduct, fetchProduct } from "@/src/lib/products";
import Link from "next/link";
import styles from "./page.module.css";
import ProductCard from "@/src/components/ProductCard/ProductCard";
import useCart from "@/src/hooks/useCart";
import CartProduct from "@/src/components/Cart/Cart";

type SortKey = "price_asc" | "price_desc" | "title_asc" | "title_desc";





export default function ProductPage() {
  const [data, setData] = useState<RawProduct[]>([]);
  const [sort, setSort] = useState<SortKey>("price_asc");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);



  const { add, removeOne, clearAll, clearItem, getQty, setQty,
    totalCount, totalPrice, cartItems
  } = useCart(data)

  const [showCart, setShoCart] = useState(true);

  const hendleShowCart = (() => {
    setShoCart((p) => !p)
  })


  const ctrlRef = useRef<AbortController | null>(null);


  // ფილტრი
  function filter(list: RawProduct[], query: string) {
    const s = query.trim().toLowerCase();
    if (!s) return list;
    return list.filter((p) => p.title.toLowerCase().includes(s));
  }


  // ჩატვირთვა
  const load = useCallback(async () => {
    ctrlRef.current?.abort();
    const ctrl = new AbortController();
    ctrlRef.current = ctrl;
    try {
      setLoading(true);
      setError(null);
      const res = await fetchProduct(ctrl.signal);
      setData(res);
    } catch (e: unknown) {
      if (axios.isCancel(e)) return;
      if (axios.isAxiosError(e)) {
        setError(e?.message ?? "Loading products failed");
      } else {
        setError("wrong action");
      }
    } finally {
      setLoading(false);
      if (ctrlRef.current === ctrl) ctrlRef.current = null;
    }
  }, []);

  useEffect(() => {
    load();
    return () => ctrlRef.current?.abort();
  }, [load]);

  // სერჩის დებაუნსი
  const dSearch = useDeferredValue(search);

  // სორტირება
  const sortProduct = useMemo(() => {
    const list = filter(data, dSearch);
    return [...list].sort((a, b) => {
      switch (sort) {
        case "price_asc":
          return a.price - b.price;
        case "price_desc":
          return b.price - a.price;
        case "title_asc":
          return a.title.localeCompare(b.title);
        case "title_desc":
          return b.title.localeCompare(a.title);
      }
    });
  }, [data, dSearch, sort]);

  // კატეგორიზაცია

  const catProd = useMemo<[string, RawProduct[]][]>(() => {
    const map = new Map<string, RawProduct[]>();
    for (const p of sortProduct) {
      const cat = p.category ?? "Uncategorized";
      const list = map.get(cat) ?? [];
      list.push(p);
      map.set(cat, list);
    }
    return Array.from(map.entries());
  }, [sortProduct]);


  //წაშლა 





  if (loading) return <div><p>Loading...</p></div>;

  if (error)
    return (
      <div className={styles.error}>
        <p>Error: {error}</p>
        <Link href="/products"></Link>
      </div>
    );

  return (
    <main className={styles.maincContainer}>
      <div className={styles.heder}>

      </div>
      <div className={styles.wrraper}>
        <div className={styles.firtsSection}>
          {/* Top bar */}
          <div className={styles.searchContainer}>
            <input
              type="text"
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              onKeyDown={(e) => e.key === "Escape" && setSearch("")}
              value={search}
              className={styles.inputContainer}
            />
            <button onClick={() => setSearch("")} className={styles.clearBtn}>
              Clear
            </button>

            <div className={styles.selectConatainer}>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className={styles.select}
              >
                <option value="price_asc">Price down</option>
                <option value="price_desc">Price Up</option>
                <option value="title_asc">A/Z</option>
                <option value="title_desc">Z/A</option>
              </select>
            </div>


          



          </div>

          {/* Products */}
          <div className={styles.productContaienr}>
            {catProd.map(([cat, items]) => (
              <div key={cat}>
                <p>{cat}</p>
                <ul className={styles.products}>
                  {items.map((p) => (
                    <li key={p.id}>
                      <ProductCard
                        p={p}
                        onAdd={add}
                        onRemoveOne={removeOne}
                        onClearItem={clearItem}
                        qty={getQty(p.id)}
                      />

                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {!loading && !error && search.trim() && sortProduct.length === 0 && (
              <div className={styles.noResulCont}>
                <p className={styles.noResult}>ამ სახელით პროდუქტი ვერ მოიძებნა</p>
              </div>
            )}
          </div>
        </div>


  {/* ---- cart-----*/}
            <div className={styles.secContainer}>
              <button onClick={hendleShowCart} className={styles.openButton}>
                <img src="/cart.svg" alt="cart icon" loading="lazy" width={60} height={60} />
                <p className={styles.cartCount}>{totalCount}</p>
              </button>
              {showCart &&
                <div className={styles.cartBody}>

                  <CartProduct
                    items={cartItems}
                    totlaCount={totalCount}
                    totalPrice={totalPrice}
                    onAdd={add}
                    onClearAll={clearAll}
                    onRemove={removeOne}
                    onClearItem={clearItem}
                    onQty={setQty}
                    className={styles.cartCont}


                  />


                </div>
              }

            </div>


      </div>




    </main>
  );

}