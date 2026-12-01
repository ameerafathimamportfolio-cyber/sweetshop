import { useState } from 'react';

interface NavItem {
  label: string;
  href: string;
  dropdown?: NavItem[];
}

interface HeaderProps {
  onOpenAuth: () => void;
  onOpenSearch: () => void;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '#top' },
  {
    label: 'Shop',
    href: '#celebration',
    dropdown: [
      { label: 'Signature Sweets', href: '#celebration' },
      { label: 'Best Sellers', href: '#traditions' },
      { label: 'Dry Gulab Jamun', href: '#celebration' },
      { label: 'Chandrakala & Halwa', href: '#celebration' },
      { label: 'Savouries & Mixture', href: '#traditions' },
    ],
  },
  {
    label: 'Gifting',
    href: '#gifting-banner',
    dropdown: [
      { label: 'Corporate Gifting', href: '#categories' },
      { label: 'Wedding Hampers', href: '#categories' },
      { label: 'Celebratory Boxes', href: '#gifting-banner' },
      { label: 'Custom Gifting', href: '#enquiry' },
    ],
  },
  { label: 'About Us', href: '#experience' },
  { label: 'Contact', href: '#enquiry' },
  { label: 'Diwali Special', href: '#diwali-special' },
  { label: 'Diwali Catalogue', href: '#specials-grid' },
];

function Header({ onOpenAuth, onOpenSearch }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <a href="#top" className="brand-logo" aria-label="Bombay Sweets India Home">
          <img
            src="/assets/img_67c3adfb5f929c019881295ddeed2bfcce9747a5.png"
            alt="Bombay Sweets India"
            width="150"
            height="92"
          />
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label="Toggle Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`main-nav${menuOpen ? ' open' : ''}`} id="mainNav" aria-label="Primary Navigation">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li className={`nav-item${item.dropdown ? ' has-dropdown' : ''}`} key={item.label}>
                <a href={item.href} className={`nav-link${item.label === 'Home' ? ' active' : ''}`} onClick={closeMenu}>
                  {item.label}
                  {item.dropdown && (
                    <img src="/assets/icon_chevron_down.svg" alt="" className="chevron-icon" width="8" height="8" />
                  )}
                </a>
                {item.dropdown && (
                  <div className="dropdown-menu">
                    {item.dropdown.map((child) => (
                      <a href={child.href} key={child.label} onClick={closeMenu}>
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button className="icon-btn" type="button" aria-label="Search products" onClick={onOpenSearch}>
            <img src="/assets/icon_search.svg" alt="Search" width="18" height="18" />
          </button>
          <button className="icon-btn" type="button" aria-label="Account Login" onClick={onOpenAuth}>
            <img src="/assets/icon_user.svg" alt="Account" width="18" height="20" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
