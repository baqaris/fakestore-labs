import styles from "./Logo.module.css";
import Link from "next/link";

export default function Logo(){

    const logo = "logo.png";
    return(
        <div className={styles.headerlogo}>
          <Link href="/">
           <img src={logo} alt="Fake store" loading="lazy" className={styles.logo}/>
           </Link> 
        </div>
    )
}