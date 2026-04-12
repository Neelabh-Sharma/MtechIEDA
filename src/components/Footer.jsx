import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhone, FaArrowUp, FaHeart } from 'react-icons/fa';

const Footer = () => {
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 600);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const footerLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Curriculum', href: '#curriculum' },
        { name: 'Research', href: '#research' },
        { name: 'Students', href: '#students' },
    ];

    const socialLinks = [
        { icon: FaGithub, href: 'https://github.com/Neelabh-Sharma', label: 'GitHub' },
        { icon: FaLinkedin, href: 'https://www.linkedin.com/in/-neelabh-sharma/', label: 'LinkedIn' },
        { icon: FaEnvelope, href: 'mailto:neelabhs.id.25@nit.ac.in', label: 'Email' },
    ];

    return (
        <>
            <footer id="contact" className="relative bg-[var(--bg-card)] pt-20 pb-8 overflow-hidden">
                {/* Top gradient separator */}
                <div className="absolute top-0 left-0 right-0 h-px" style={{
                    background: 'linear-gradient(90deg, transparent, var(--accent-primary), var(--accent-secondary), var(--accent-tertiary), transparent)',
                    opacity: 0.4
                }} />

                {/* Decorative glow */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
                    style={{
                        background: 'radial-gradient(ellipse, rgba(30, 64, 175, 0.04) 0%, transparent 70%)',
                        filter: 'blur(40px)',
                    }}
                />

                <div className="container mx-auto px-6 relative z-10">
                    {/* CTA Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16 p-10 md:p-14 rounded-3xl relative overflow-hidden"
                        style={{
                            background: 'linear-gradient(135deg, rgba(30, 64, 175, 0.08), rgba(124, 58, 237, 0.08))',
                            border: '1px solid rgba(30, 64, 175, 0.12)',
                        }}
                    >
                        <h3 className="text-3xl md:text-4xl font-display font-bold text-[var(--text-primary)] mb-4">
                            Interested in our <span className="text-gradient">program</span>?
                        </h3>
                        <p className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto mb-8">
                            Explore our M.Tech in Industrial Engineering & Data Analytics or connect with our students and faculty.
                        </p>
                        <a
                            href="mailto:neelabhs.id.25@nit.ac.in"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold transition-all duration-300 magnetic-btn"
                            style={{
                                background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-mid))',
                                boxShadow: '0 4px 20px -5px rgba(30, 64, 175, 0.4)',
                            }}
                        >
                            <FaEnvelope className="text-sm" />
                            Get In Touch
                        </a>
                    </motion.div>

                    {/* Footer Grid */}
                    <div className="grid md:grid-cols-12 gap-12 mb-16">
                        {/* Brand */}
                        <div className="md:col-span-5">
                            <div className="text-2xl font-display font-bold text-[var(--text-primary)] mb-5 flex items-center gap-1.5">
                                <span className="text-gradient">NIT</span>{' '}Jalandhar
                            </div>
                            <p className="text-[var(--text-secondary)] leading-relaxed mb-6 max-w-md text-sm">
                                Department of Industrial & Production Engineering.<br />
                                M.Tech in Industrial Engineering & Data Analytics.
                                Fostering innovation through rigorous research and practical application.
                            </p>
                            <div className="flex gap-3">
                                {socialLinks.map(({ icon: Icon, href, label }, i) => (
                                    <a
                                        key={i}
                                        href={href}
                                        aria-label={label}
                                        className="group relative w-10 h-10 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-white transition-all duration-300 overflow-hidden"
                                    >
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                             style={{ background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-mid))' }} />
                                        <Icon className="relative z-10 text-sm" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Nav Links */}
                        <div className="md:col-span-3">
                            <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-6">
                                Navigation
                            </h3>
                            <ul className="space-y-3">
                                {footerLinks.map((link, i) => (
                                    <li key={i}>
                                        <a
                                            href={link.href}
                                            className="text-[var(--text-secondary)] hover:text-[var(--text-accent)] transition-colors duration-300 text-sm inline-flex items-center gap-1 group"
                                        >
                                            <span className="w-0 group-hover:w-4 h-px bg-[var(--accent-primary)] transition-all duration-300" />
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="md:col-span-4">
                            <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-6">
                                Contact
                            </h3>
                            <ul className="space-y-4 text-sm">
                                <li className="flex items-start gap-3 text-[var(--text-secondary)]">
                                    <div className="w-8 h-8 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <FaMapMarkerAlt className="text-[var(--accent-primary)] text-xs" />
                                    </div>
                                    <span>GT Road, Amritsar Bypass, Jalandhar, Punjab 144011</span>
                                </li>
                                <li className="flex items-center gap-3 text-[var(--text-secondary)]">
                                    <div className="w-8 h-8 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center flex-shrink-0">
                                        <FaEnvelope className="text-[var(--accent-primary)] text-xs" />
                                    </div>
                                    <a href="mailto:neelabhs.id.25@nit.ac.in" className="hover:text-[var(--text-accent)] transition-colors">
                                        neelabhs.id.25@nit.ac.in
                                    </a>
                                </li>
                                <li className="flex items-center gap-3 text-[var(--text-secondary)]">
                                    <div className="w-8 h-8 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center flex-shrink-0">
                                        <FaPhone className="text-[var(--accent-primary)] text-xs" />
                                    </div>
                                    <a href="tel:+917428460549" className="hover:text-[var(--text-accent)] transition-colors">+91 74284 60549</a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="border-t border-[var(--border-subtle)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[var(--text-muted)]">
                        <p className="flex items-center gap-1">
                            © {new Date().getFullYear()} NIT Jalandhar. Crafted with
                            <FaHeart className="text-red-400 text-[10px]" />
                            by IEDA Batch
                        </p>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-[var(--text-primary)] transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-[var(--text-primary)] transition-colors">Terms of Use</a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Back to Top */}
            <motion.button
                initial={{ opacity: 0, scale: 0.5 }}
                animate={showBackToTop ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                onClick={scrollToTop}
                className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 hover:scale-110"
                style={{
                    background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-mid))',
                    boxShadow: '0 4px 20px -5px rgba(30, 64, 175, 0.4)',
                    pointerEvents: showBackToTop ? 'auto' : 'none',
                }}
                aria-label="Back to top"
            >
                <FaArrowUp className="text-sm" />
            </motion.button>
        </>
    );
};

export default Footer;
