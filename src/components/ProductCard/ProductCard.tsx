import type { RawProduct } from "@/src/lib/products";
import styels from "./ProductCard.module.css";
import Link from "next/link";


type Props = {
    p: RawProduct;
    onAdd?: (p: RawProduct["id"]) => void;
    count?: number;
}

export default function ProductCard({ p, onAdd, count = 0 }: Props) {
    return (
        <div className={styels.body}>
            <div className={styels.information}>

                <div className={styels.image}>
                    <img src={p.image} alt={p.title} loading="lazy" className={styels.propsImg} />

                </div>
                <Link href={`/products/${p.id}`}>
                    <p className={styels.description}>  {p.description} </p>
                </Link>
                <p className={p.title}>{p.title}</p>
                <p className={styels.price}> USD - {p.price.toFixed(2)}</p>
            </div>
            <button onClick={() => onAdd?.(p.id)} className={styels.btn}>Add to Cart</button>

        </div>
    )

}