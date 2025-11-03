// src\components\ProductCard\ProductCard.tsx

import type { RawProduct } from "@/src/lib/products";
import styles from "./ProductCard.module.css";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {
  p: RawProduct;
  onAdd?: (id: RawProduct["id"]) => void;
  onRemoveOne?: (id: RawProduct["id"]) => void;
  onClearItem?: (id: RawProduct["id"]) => void; // <- singluar
  qty?: number;
};

export default function ProductCard({
  p,
  onAdd,
  onRemoveOne,
  onClearItem,
  qty = 0,
}: Props) {

  const router = useRouter()
  return (
    <div className={styles.body}>
      <Link href={`/products/${p.id}`}>
        <div className={styles.information}>
          <div className={styles.image}>
            <img src={p.image} alt={p.title} loading="lazy" className={styles.propsImg} />
          </div>
          <p className={styles.title}>{p.title}</p>
          <p className={styles.price}>USD - {p.price.toFixed(2)}</p>
        </div>
      </Link>

      <div className={styles.qtyRow}>
        <button className={styles.removeBtn} onClick={() => onRemoveOne?.(p.id)} type="button" disabled={qty <= 0}>-</button>

        <button className={styles.btn} onClick={() => onAdd?.(p.id)} type="button">
          Add to Cart
        </button>
        <button onClick={()=>router.push(`/products/${p.id}/edit`)}
          className={styles.editBtn}
          >Edit</button>

        <button className={styles.addBtn} onClick={() => onAdd?.(p.id)} type="button">+</button>

        <button className={styles.clearBtn} onClick={() => onClearItem?.(p.id)} type="button" disabled={qty <= 0}>
          ✕
        </button>
      </div>
    </div>
  );
}
