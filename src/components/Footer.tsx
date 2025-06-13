import './Footer.css';

function Footer() {
  return (
    <footer>
      <div className={'container'}>
        <p>Copyright © 2025 Iestin Evans. All rights reserved.</p>
        <nav className={'social-links'} aria-label="Social media links">
          <a href="https://github.com/Iestin" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github" />
            <span className="sr-only">Visit Iestin Evans on GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/iestin" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin" />
            <span className="sr-only">Visit Iestin Evans on LinkedIn</span>
          </a>
          <a href="mailto:contact@iestin.com">
            <i className="fas fa-envelope" />
            <span className="sr-only">Send email to Iestin Evans</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
