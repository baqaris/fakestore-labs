import styles from "./Navbar.module.css";
import Link from "next/link";

export default function Navbar() {
    return (
        <div className={styles.ravigation}>
            <Link href="/products/addProduct/">
                AddProduct
            </Link>
            <Link href="/contact">
                Contact
            </Link>
            <Link href="/about">
                About
            </Link>
            <Link href="/terms">
                Terms
            </Link>
        </div>
    )
}