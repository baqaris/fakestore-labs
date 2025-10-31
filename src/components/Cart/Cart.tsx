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
  onRemove, onClearAll, onClearItem, onQty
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





// "use client";

// import Link from "next/link";

// import clsx from "clsx";
// import styles from "./Cart.module.css";
// import type { CartItem } from "@/src/lib/cart";
// import type { RawProduct } from "@/src/lib/products";

// type Id = RawProduct["id"];

// type Props = {
//   // data
//   items: CartItem[];
//   totalCount: number;
//   totalPrice: number;

//   // actions
//   onAdd: (id: Id) => void;
//   onRemoveOne: (id: Id) => void;
//   onClearItem: (id: Id) => void;
//   onClearAll: () => void;
//   onQty: (id: Id, qty: number) => void;

//   // ui
//   onClose?: () => void;
//   className?: string;
//   headerClassName?: string;
//   listClassName?: string;
//   rowClassName?: string;
//   controlsClassName?: string;
//   footerClassName?: string;
// };

// function formatMoney(n: number) {
//   // შეგიძლია "GEL" ან სხვა ვალუტა ჩასვა
//   return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n);
// }

// export default function Cart({
//   items,
//   totalCount,
//   totalPrice,
//   onAdd,
//   onRemoveOne,
//   onClearItem,
//   onClearAll,
//   onQty,
//   onClose,
//   className,
//   headerClassName,
//   listClassName,
//   rowClassName,
//   controlsClassName,
//   footerClassName,
// }: Props) {
//   const isEmpty = items.length === 0;

//   return (
//     <aside className={clsx(styles.wrapper, className)}>
//       <header className={clsx(styles.header, headerClassName)}>
//         <h3 className={styles.title}>Cart ({totalCount})</h3>
//         {onClose && (
//           <button className={styles.iconBtn} onClick={onClose} aria-label="Close cart">
//             ✕
//           </button>
//         )}
//       </header>

//       <div className={clsx(styles.list, listClassName)}>
//         {isEmpty ? (
//           <p className={styles.empty}>Your cart is empty.</p>
//         ) : (
//           <ul className={styles.ul}>
//             {items.map(({ product, qty, lineTotal }) => (
//               <li key={product.id} className={clsx(styles.row, rowClassName)}>
//                 <Link href={`/products/${product.id}`} className={styles.thumbWrap}>
//                   {/* fakestore-ის სურათები დიდია — width/height პატარა ავიღოთ ოპტიმიზაციისთვის */}
//                   <img
//                     src={product.image}
//                     alt={product.title}
//                     width={56}
//                     height={56}
//                     className={styles.thumb}
//                   />
//                 </Link>

//                 <div className={styles.mainCol}>
//                   <Link href={`/products/${product.id}`} className={styles.name}>
//                     {product.title}
//                   </Link>
//                   <div className={styles.meta}>
//                     <span className={styles.unit}>{formatMoney(product.price)} / unit</span>
//                   </div>

//                   <div className={clsx(styles.controls, controlsClassName)}>
//                     <button
//                       className={styles.ctrlBtn}
//                       onClick={() => onRemoveOne(product.id)}
//                       aria-label="Decrease"
//                     >
//                       −
//                     </button>

//                     <input
//                       className={styles.qtyInput}
//                       inputMode="numeric"
//                       value={qty}
//                       onChange={(e) => {
//                         const v = e.currentTarget.value;
//                         // დაუშვათ მხოლოდ მთელი და არანეგატიური
//                         const parsed = Number.parseInt(v.replace(/[^\d]/g, ""), 10);
//                         if (Number.isNaN(parsed)) {
//                           onQty(product.id, 0);
//                         } else {
//                           onQty(product.id, parsed);
//                         }
//                       }}
//                       onBlur={(e) => {
//                         const v = e.currentTarget.value.trim();
//                         if (v === "" || Number(v) < 0) onQty(product.id, 0);
//                       }}
//                     />

//                     <button
//                       className={styles.ctrlBtn}
//                       onClick={() => onAdd(product.id)}
//                       aria-label="Increase"
//                     >
//                       +
//                     </button>

//                     <button
//                       className={styles.removeBtn}
//                       onClick={() => onClearItem(product.id)}
//                       aria-label="Remove item"
//                       title="Remove item"
//                     >
//                       Remove
//                     </button>

//                     <div className={styles.lineTotal}>
//                       {formatMoney(lineTotal)}
//                     </div>
//                   </div>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>

//       <footer className={clsx(styles.footer, footerClassName)}>
//         <div className={styles.summary}>
//           <span>Total</span>
//           <p>(totalPrice)</p>
//         </div>

//         <div className={styles.footerBtns}>
//           <button
//             className={styles.clearAllBtn}
//             onClick={onClearAll}
//             disabled={isEmpty}
//             title="Clear all"
//           >
//             Clear all
//           </button>

//           <button className={styles.checkoutBtn} disabled={isEmpty} title="Checkout (local)">
//             Checkout
//           </button>
//         </div>
//       </footer>
//     </aside>
//   );
// }
