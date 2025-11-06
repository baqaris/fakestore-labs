import styles from "./page.module.css";

export default function page(){
    return(
        <div className={styles.container}>
            <p>about page</p>


            
            <section>
                <h3>Skills</h3>
                <p></p>
                <div className={styles.skills}>
                    <p>React Js</p>
                    <img src="react.svg" className={styles.iamge} loading="lazy" />
                </div>
                <div className={styles.skills}>
                    <p>HTML</p>
                    <img src="html.svg" loading="lazy" className={styles.iamge} />

                </div>

                <div className={styles.skills}>
                    <p>Javscript</p>
                    <img src="javascript.svg" loading="lazy" className={styles.iamge} />
                </div>
                <div className={styles.skills}>
                    <p>Css</p>
                    <img src="css.svg" loading="lazy" className={styles.iamge} />

                </div>
                <div className={styles.skills}>
                    <p>Scss</p>
                    <img src="scss.svg" loading="lazy" className={styles.iamge} />


                </div>
                <div className={styles.skills}>
                    <p>Typescript</p>
                    <img src="typescript.svg" loading="lazy" className={styles.iamge} />
                </div>


            </section>
        </div>
    )
}