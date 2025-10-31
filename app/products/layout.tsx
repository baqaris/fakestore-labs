import { ReactNode } from "react";
import styles from "./layout.module.css";
import SideBar from "@/src/components/SideBar/SideBar";

type Prop = {
    children: ReactNode;
}
export default function layout({ children }: Prop){
    return(
        <main className={styles.main}>
            <SideBar/>
            {children}
        </main>
    )
}