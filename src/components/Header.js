import React from 'react';
import { Link } from 'gatsby';

function Header() {
  return (
    <header className="site-header">
      <div className="wrapper">
        <Link to="/" className="site-title">
          Marcus Ericsson
        </Link>
        <nav className="site-nav" aria-label="Main">
          <Link to="/#writing">Writing</Link>
          <Link to="/2022-12-30-about-me/">About</Link>
          <a href="/rss.xml">RSS</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
