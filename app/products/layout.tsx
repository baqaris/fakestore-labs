import { ReactNode } from "react";
import styles from "./layout.module.css";
import SideBar from "@/src/components/SideBar/SideBar";
import Heder from "@/src/components/Heder/Heder";

type Prop = {
    children: ReactNode;
}
export default function layout({ children }: Prop){
    return(
        <main className={styles.main}>
            <Heder/>
            {children}
        </main>
    )
}