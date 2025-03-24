import { Link } from 'react-router-dom';
import styles from '../styles/Navbar.module.css';

function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={styles.navContent}>
                <Link to="/" className={styles.logo}>
                    Iestin Evans
                </Link>
                <ul className={styles.navLinks}>
                    <li>
                        <Link to="/about">About</Link>
                    </li>
                    <li>
                        <Link to="/experience">Experience</Link>
                    </li>
                    <li>
                        <Link to="/gallery">Gallery</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;