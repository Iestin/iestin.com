import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <nav className={"navbar"}>
            <div className={"navContent"}>
                <Link to="/" className={"logo"}>
                    Iestin Evans
                </Link>
                <ul className={"navLinks"}>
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