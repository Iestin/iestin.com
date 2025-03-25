import './Footer.css';

function Footer() {
    return (
        <footer>
            <div className={"container"}>
            <p>Copyright © 2025 Iestin Evans. All rights reserved.</p>
                <div className={"social-links"}>
                    <a href="https://github.com/Iestin"><i className="fab fa-github"></i></a>
                    <a href="https://www.linkedin.com/in/iestin"><i className="fab fa-linkedin"></i></a>
                    <a href="mailto:contact@iestin.com"><i className="fas fa-envelope"></i></a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;