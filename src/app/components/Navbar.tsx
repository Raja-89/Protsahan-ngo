import { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

const pages = [
  ['/', 'Home'], ['/about', 'About Us'], ['/students', 'Students'],
  ['/memories', 'Memories'], ['/timeline', 'Timeline'],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-head" onKeyDown={event => {
      if (event.key === 'Escape') close();
    }}>
      <div className="wrap mast">
        <Link to="/" className="brand" onClick={close}>
          <img src="/protsahan-logo.png" alt="" />Protsahan
        </Link>
        <nav aria-label="Main" id="pages" className={open ? 'expanded' : ''}>
          {pages.map(([url, label]) =>
            <NavLink key={url} to={url} onClick={close}>{label}</NavLink>
          )}
        </nav>
        <Link className="action" to="#contact" onClick={close}><Heart size={18}/> Get in Touch</Link>
        <button className="toggle" aria-controls="pages" aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}
