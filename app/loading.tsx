import styles from "./page.module.css";

export default function Loading(){
    return(
        <main className={styles.loading}>
            <div>
                <p>Loading...</p>
            </div>
        </main>
    )
}