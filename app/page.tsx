import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Heder from "@/src/components/Heder/Heder";
import Footer from "@/src/components/Footer/Footer";

export default function Home() {
  return (


    <main className={styles.main}>
      <Heder />
      <img src="/background.png" loading="lazy" className={styles.background} />
      <div className={styles.container}>
        {/* <p>this is practice page using hhtps://fakestoreapi.com</p>
        <p>front end practice Rest api</p>
        <h4>Get</h4>
        <h4>post</h4>
        <h4>Delete</h4>
        <h4>Put</h4>
        <h4>Patch</h4> */}
        <h1>Welcome to practice Fake Store</h1>
        <h2>Dicsover Front-End actions</h2>

        <Link href="/products/" >
          Wiew Products
        </Link>
        
      </div>
   <Footer/>
    
    </main>

  );
}
