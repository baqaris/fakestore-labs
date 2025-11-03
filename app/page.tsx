import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
   
      <main className={styles.container}>
      <p>this is practice page using hhtps://fakestoreapi.com</p>
      <p>front end practice Rest api</p>
      <h4>Get</h4>
      <h4>post</h4>
      <h4>Delete</h4>
      <h4>Put</h4>
      <h4>Patch</h4>

      <div className={styles.actionsContainer}>
        <Link href="/products/addProduct/">
        Add Product
        </Link>
      </div>
      </main>

  );
}
