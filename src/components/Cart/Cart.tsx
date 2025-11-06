// // src/components/Cart/Cart.tsx

"use client";

import Link from "next/link";
import { qty, type CartItem } from "@/src/lib/cart";
import type { RawProduct } from "@/src/lib/products";
import styles from "./Cart.module.css";
import { useRouter } from "next/navigation";


type Id = RawProduct["id"];
type Props = {
  items: CartItem[];
  totlaCount: number;
  totalPrice: number;
  onAdd: (id: Id) => void;
  onRemove: (id: Id) => void;
  onClearItem: (id: Id) => void;
  onClearAll: () => void;
  onQty?: (id: Id, qty: number) => void;
  className?: string;

}


export default function CartProduct({ items, totalPrice, onAdd,
  onRemove, onClearAll, onClearItem, onQty,
}: Props) {

  const empty = items.length === 0;
  const AllItems = items.length;

  const route = useRouter();



  return (
    <aside className={styles.asideContainer}>
      {empty ? (
        <div className={styles.emptyContainer}>
          <p>your Cart is Empty</p>
          <img src={"/empty.svg"} alt="empty cart" width={60} height={60} loading="lazy" />
        </div>
      ) : (
        <div className={styles.cartBody}>
          <div className={styles.header}>
            <h3>Cart itmes </h3>
            <Link href="/carts">
              Go to Cart
            </Link>

          </div>
          <div className={styles.products}>
            {items.map(({ product, qty, lineTotal }) => (
              <div key={product.id}>
                <ul className={styles.producrtIdContainer}>
                  <li className={styles.head}>
                    <Link href={`/products/${product.id}`}>
                      <img src={product.image} alt={product.title} loading="lazy" width={40} height={40} />
                      <p>{product.title}</p>
                    </Link>

                  </li>
                  <li className={styles.butonsCont}>
                    <button onClick={() => onAdd?.(product.id)}>+</button>

                    <input inputMode="numeric" value={qty} onChange={(e) => e.currentTarget.value}
                      className={styles.inputMode}
                    />

                    <button
                      className={styles.ctrlBtn}
                      onClick={() => onRemove?.(product.id)}
                      aria-label="Decrease"
                      disabled={qty <= 0}

                    >
                      −
                    </button>

                    <p>Total Price $-{lineTotal.toFixed(2)}</p>
                  </li>
                  <div className={styles.cleatItem}>
                    <button onClick={() => onClearItem(product.id)} disabled={qty < 0}>Clear Item</button>
                  </div>
                </ul>
              </div>
            ))}
          </div>
          <h4>All items {AllItems}</h4>
          <h5>Total Price{totalPrice.toFixed(2)}</h5>
          <div className={styles.twoBtn}>
            <button onClick={onClearAll} className={styles.ClearALl} disabled={empty}>Clear All</button>
            <button className={styles.checkOut}>Check out</button>
          </div>

        </div>
      )}


    </aside>
  )


}






