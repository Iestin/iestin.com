import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLUListElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
      // Return focus to hamburger button after mobile menu closes
      if (hamburgerRef.current && window.innerWidth <= 768) {
        hamburgerRef.current.focus();
      }
    }
  };

  // Handle escape key to close menu
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
        // Return focus to hamburger button
        if (hamburgerRef.current) {
          hamburgerRef.current.focus();
        }
      }
    };

    if (isMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      // Focus first menu item when menu opens
      const firstMenuItem = menuRef.current?.querySelector('button.nav-link') as HTMLButtonElement;
      if (firstMenuItem && window.innerWidth <= 768) {
        firstMenuItem.focus();
      }
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isMenuOpen]);

  return (
    <nav className="navbar">
      <div className="nav-content">
        <button
          type="button"
          className="logo"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Go to top of page"
        >
          Iestin Evans
        </button>
        <button
          ref={hamburgerRef}
          type="button"
          className="hamburger"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="nav-menu"
        >
          <span className={`bar ${isMenuOpen ? 'open' : ''}`} />
          <span className={`bar ${isMenuOpen ? 'open' : ''}`} />
          <span className={`bar ${isMenuOpen ? 'open' : ''}`} />
        </button>
        <ul
          ref={menuRef}
          id="nav-menu"
          className={`nav-links ${isMenuOpen ? 'open' : ''}`}
          role="menubar"
          aria-hidden={!isMenuOpen}
        >
          <li>
            <button
              type="button"
              className="nav-link"
              onClick={() => scrollToSection('about')}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  scrollToSection('about');
                }
              }}
              aria-label="Navigate to About section"
            >
              About
            </button>
          </li>
          <li>
            <button
              type="button"
              className="nav-link"
              onClick={() => scrollToSection('experience')}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  scrollToSection('experience');
                }
              }}
              aria-label="Navigate to Experience section"
            >
              Experience
            </button>
          </li>
          <li>
            <button
              type="button"
              className="nav-link"
              onClick={() => scrollToSection('gallery')}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  scrollToSection('gallery');
                }
              }}
              aria-label="Navigate to Gallery section"
            >
              Gallery
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
