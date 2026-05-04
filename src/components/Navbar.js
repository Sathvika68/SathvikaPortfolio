import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        padding: '0 24px',
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid #e2e8f0' : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.06)' : 'none',
      }}
    >
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: 68,
      }}>
        {/* Logo */}
        <motion.a href="#hero" whileHover={{ scale: 1.04 }}
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'linear-gradient(135deg, #4f46e5, #0891b2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700, fontSize: 15, color: 'white',
          }}>S</div>
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700, fontSize: 17, color: '#0f172a',
          }}>Sathvika.ai</span>
        </motion.a>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: 2, alignItems: 'center' }} className="nav-links-desktop">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={() => setActive(link.href)}
              style={{
                textDecoration: 'none',
                color: active === link.href ? '#4f46e5' : '#475569',
                fontSize: 14, fontWeight: 500,
                padding: '8px 16px', borderRadius: 8,
                transition: 'all 0.2s ease',
                background: active === link.href ? 'rgba(99,102,241,0.08)' : 'transparent',
              }}
              whileHover={{ color: '#4f46e5' }}
            >
              {link.label}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            style={{
              marginLeft: 8, padding: '9px 22px',
              background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
              color: 'white', textDecoration: 'none',
              borderRadius: 50, fontSize: 14, fontWeight: 600,
              boxShadow: '0 2px 12px rgba(79,70,229,0.25)',
            }}
          >Hire Me</motion.a>
        </div>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="hamburger"
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <div key={i} style={{
              width: 22, height: 2, background: '#334155', marginBottom: i < 2 ? 5 : 0,
              transition: 'all 0.3s',
              transform: menuOpen
                ? i === 0 ? 'rotate(45deg) translateY(7px)'
                  : i === 2 ? 'rotate(-45deg) translateY(-7px)' : 'none'
                : 'none',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ background: '#ffffff', borderTop: '1px solid #e2e8f0', padding: '12px 0' }}
          >
            {[...navLinks, { label: 'Hire Me', href: '#contact' }].map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                style={{
                  display: 'block', padding: '12px 24px',
                  color: '#334155', textDecoration: 'none',
                  fontSize: 15, fontWeight: 500,
                }}
              >{link.label}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
}
