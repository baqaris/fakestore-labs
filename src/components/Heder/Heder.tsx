import styles from "./Heder.module.css";
import Logo from "./Logo/Logo";
import Navbar from "./Navigation/NavBar";
import Mode from "./Mode/DarkLang";


export default function Heder() {
    return (
        <div className={styles.heder}>
            <Logo/>
            <Navbar/>
            <Mode/>
        </div>
    )
}