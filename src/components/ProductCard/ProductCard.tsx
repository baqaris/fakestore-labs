"use client";

import styles from "./ProductCard.module.css";
import { RawProduct } from "@/src/lib/products";
import Link from "next/link";

type Props = {
    p: RawProduct;
    onAdd?: (p: RawProduct["id"]) => void;
    onRemove?: (p: RawProduct["id"]) => void;
    count?: number;
}


export default function ProductCard({ p, onAdd, onRemove, count = 0 }: Props) {

    return (
        <div className={styles.body}>
            <ul className={styles.information}>
                <li className={styles.image}>
                    <img src={p.image} alt={p.title} loading="lazy" className={styles.propsImg}/>
                </li>
             
                <li className={styles.title}>
                   <Link href={`/products/${p.id}`}>{p.title}</Link>
                </li>
                <li className={styles.price}>
                    <p>USD - {p.price.toFixed(2)}</p>
                </li>
            </ul>
            <button className={styles.btn} onClick={() => onAdd?.(p.id)}>Add to Cart</button>
        </div>
    )

}
