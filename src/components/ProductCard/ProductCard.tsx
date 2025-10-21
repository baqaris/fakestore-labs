"use client";

import styles from "./ProductCard.module.css";
import { RawProducts } from "@/src/lib/products";

type Props = {
    p: RawProducts;
    onAdd?: (p: RawProducts["id"]) => void;
    onRemove?: (p: RawProducts["id"]) => void;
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
                    <p>{p.title}</p>
                </li>
                <li className={styles.price}>
                    <p>USD - {p.price.toFixed(2)}</p>
                </li>
            </ul>
            <button className={styles.btn} onClick={() => onAdd?.(p.id)}>Add to Cart</button>
        </div>
    )

}
