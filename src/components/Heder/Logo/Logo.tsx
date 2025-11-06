import styles from "./Logo.module.css";
import Link from "next/link";

export default function Logo(){

  
    return(
        <div className={styles.headerlogo}>
          <Link href="/">
           <img src="/logo.png" alt="Fake store" loading="lazy" className={styles.logo}/>
           <p>FAKE STORE</p>
           </Link> 
        </div>
    )
}