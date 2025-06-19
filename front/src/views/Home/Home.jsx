import Navbar from "../../components/Navbar/Navbar";
import styles from "./Home.module.css";

function Home() {
    return (
    <>
        <Navbar />
        <h1 className={styles.titulo}>Home</h1>
    </>
    );
}

export default Home;