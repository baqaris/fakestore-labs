"use client"

import styles from "./SideBar.module.css";
import { useState } from "react";

type Props ={
    className?:string;
}

export default function SideBar({className}:Props) {

    const [isOpen, setIsOpen] = useState(false)



    return (
        <div className={styles.container}>
            <button className={styles.toggleBtn} onClick={() => setIsOpen(p => !p)}>
                {isOpen ? (<img src="/left.svg" loading="lazy" width={30} height={30} alt="Close" />) : (<img src="/right.svg" loading="lazy" width={30} height={30} alt="Open" />)
                }
            </button>
            {isOpen && (
                <div className={styles.saidBar} >

                    <ul className={styles.items}>
                        <li className={styles.item}>Menu</li>
                        <li className={styles.item}>Women</li>
                        <li className={styles.item}>Chilren</li>
                        <li className={styles.item}>Animals</li>
                        <li className={styles.item}>Man</li>
                    </ul>
                </div>
            )}

        </div>
    )
}