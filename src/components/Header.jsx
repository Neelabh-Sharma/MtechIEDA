import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';

const Header = ({ darkMode, toggleTheme }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Active section detection
            const sections = ['home', 'curriculum', 'research', 'students'];
            for (const id of sections.reverse()) {
                const el = document.getElementById(id);
                if (el && window.scrollY >= el.offsetTop - 200) {
                    setActiveSection(id);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Curriculum', href: '#curriculum' },
        { name: 'Research', href: '#research' },
        { name: 'Students', href: '#students' },
    ];

    const linkVariants = {
        initial: { opacity: 0, y: -10 },
        animate: (i) => ({
            opacity: 1, y: 0,
            transition: { delay: 0.1 * i, duration: 0.4 }
        }),
    };

    const mobileLinkVariants = {
        initial: { opacity: 0, x: -30 },
        animate: (i) => ({
            opacity: 1, x: 0,
            transition: { delay: 0.08 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }
        }),
        exit: { opacity: 0, x: -20, transition: { duration: 0.2 } }
    };

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
                    scrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'
                }`}
            >
                <div className="container mx-auto px-6 flex justify-between items-center">
                    {/* Brand */}
                    <a href="#home" className="text-2xl font-display font-bold tracking-tight flex items-center gap-1.5 group relative">
                        <span className="text-gradient">NIT</span>
                        <span className="text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors duration-300">
                            Jalandhar
                        </span>
                        <motion.span
                            className="absolute -bottom-1 left-0 h-0.5 rounded-full"
                            style={{ background: 'linear-gradient(90deg, var(--gradient-start), var(--gradient-end))' }}
                            initial={{ width: 0 }}
                            whileHover={{ width: '100%' }}
                            transition={{ duration: 0.3 }}
                        />
                    </a>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-2">
                        <ul className="flex items-center gap-1 bg-[var(--bg-secondary)]/60 backdrop-blur-sm rounded-full px-2 py-1 border border-[var(--border-subtle)]">
                            {navLinks.map((link, i) => {
                                const isActive = activeSection === link.href.slice(1);
                                return (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            className="relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 block"
                                            style={{
                                                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                                            }}
                                        >
                                            {isActive && (
                                                <motion.span
                                                    layoutId="activeTab"
                                                    className="absolute inset-0 rounded-full"
                                                    style={{
                                                        background: 'var(--bg-card)',
                                                        boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 0 0 1px var(--border-subtle)',
                                                    }}
                                                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                                />
                                            )}
                                            <span className="relative z-10">{link.name}</span>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>

                        {/* Theme Toggle */}
                        <motion.button
                            onClick={toggleTheme}
                            className="ml-3 p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--accent-primary)]/30 focus:outline-none"
                            aria-label="Toggle Theme"
                            whileTap={{ scale: 0.9 }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={darkMode ? 'sun' : 'moon'}
                                    initial={{ y: -20, opacity: 0, rotate: -90 }}
                                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                                    exit={{ y: 20, opacity: 0, rotate: 90 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    {darkMode ? (
                                        <FaSun className="text-amber-400 text-base" />
                                    ) : (
                                        <FaMoon className="text-slate-500 text-base" />
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </motion.button>
                    </nav>

                    {/* Mobile Controls */}
                    <div className="flex items-center gap-3 md:hidden">
                        <motion.button
                            onClick={toggleTheme}
                            className="p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]"
                            whileTap={{ scale: 0.9 }}
                        >
                            {darkMode ? <FaSun className="text-amber-400" /> : <FaMoon className="text-slate-500" />}
                        </motion.button>
                        <motion.button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] focus:outline-none"
                            whileTap={{ scale: 0.9 }}
                        >
                            {mobileMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
                        </motion.button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-30 md:hidden"
                    >
                        {/* Backdrop */}
                        <div className="absolute inset-0 bg-[var(--bg-primary)]/95 backdrop-blur-xl" />
                        
                        {/* Menu Content */}
                        <div className="relative z-10 flex flex-col items-center justify-center h-full">
                            <ul className="flex flex-col gap-2 text-center w-full max-w-xs">
                                {navLinks.map((link, i) => (
                                    <motion.li
                                        key={link.name}
                                        custom={i}
                                        variants={mobileLinkVariants}
                                        initial="initial"
                                        animate="animate"
                                        exit="exit"
                                    >
                                        <a
                                            href={link.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={`text-3xl font-display font-semibold py-3 block transition-colors duration-300 ${
                                                activeSection === link.href.slice(1)
                                                    ? 'text-gradient'
                                                    : 'text-[var(--text-primary)] hover:text-[var(--text-accent)]'
                                            }`}
                                        >
                                            {link.name}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="mt-12 text-sm text-[var(--text-muted)]"
                            >
                                M.Tech IEDA — NIT Jalandhar
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;
