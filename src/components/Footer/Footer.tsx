"use client";

import Link from "next/link";
import styles from "./Footer.module.css";


export default function Footer() {

    return (
        <main className={styles.main}>

            <footer>
                <div>
                    <p>© {new Date().getFullYear()} MyStore — All rights reserved</p>
                </div>
                <div className={styles.social}>
                    <Link href="https://github.com/baqaris" target="_blank">
                        <img src="/github.svg" loading="lazy" aria-label="Github" className={styles.iamge} />
                    </Link>
                    <Link href="#">
                        <img src="/tiktok.svg" loading="lazy" aria-label="TikTok" className={styles.iamge} />
                    </Link>
                    <Link href="#">
                        <img src="/linkedin.svg" loading="lazy" aria-label="Linkedin" className={styles.iamge} />
                    </Link>
                    <Link href="#">
                        <img src="/facebook.svg" loading="lazy" aria-label="Facebook" className={styles.iamge} />
                    </Link>

                </div>


            </footer>
        </main>
    )
}