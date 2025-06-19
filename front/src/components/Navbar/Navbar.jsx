import styles from "./Navbar.module.css";

function Navbar () {
    return (
        <header className={styles.navbarconteiner}>
            <h2>The Music Box</h2>
            <nav>
                <ul className={styles.navlinks}>
                   <li>
                    <a href="">Home</a>
                   </li>
                   <li>
                    <a href="">Turnos</a>
                    </li>
                   <li>
                    <a href="">Register</a>
                    </li>
                   <li>
                    <a href="">Contact</a>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar;