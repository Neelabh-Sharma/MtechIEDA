import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer id="contact" className="bg-[var(--bg-card)] pt-20 pb-10 border-t border-[var(--border-subtle)]">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-12 gap-12 mb-16">
                    {/* Brand/About */}
                    <div className="md:col-span-5">
                        <div className="text-2xl font-display font-bold text-[var(--text-primary)] mb-6 flex items-center gap-2">
                            NIT <span className="text-[var(--text-accent)]">Jalandhar</span>
                        </div>
                        <p className="text-[var(--text-secondary)] leading-relaxed mb-8 max-w-md">
                            Department of Industrial & Production Engineering.<br />
                            M.Tech in Industrial Engineering & Data Analytics.
                            Fostering innovation through rigorous research and practical application.
                        </p>
                        <div className="flex gap-4">
                            <SocialIcon icon={FaGithub} href="#" />
                            <SocialIcon icon={FaLinkedin} href="#" />
                            <SocialIcon icon={FaTwitter} href="#" />
                        </div>
                    </div>

                    {/* Links */}
                    <div className="md:col-span-3">
                        <h3 className="text-[var(--text-primary)] font-semibold text-lg mb-6">Quick Navigation</h3>
                        <ul className="space-y-4 text-[var(--text-secondary)]">
                            <li><a href="#home" className="hover:text-[var(--text-accent)] transition-colors">Home</a></li>
                            <li><a href="#programs" className="hover:text-[var(--text-accent)] transition-colors">Curriculum</a></li>
                            <li><a href="#students" className="hover:text-[var(--text-accent)] transition-colors">Student Profiles</a></li>
                            <li><a href="#" className="hover:text-[var(--text-accent)] transition-colors">Research</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="md:col-span-4">
                        <h3 className="text-[var(--text-primary)] font-semibold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-[var(--text-secondary)]">
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="text-[var(--text-accent)] mt-1" />
                                <span>GT Road, Amritsar Bypass, Jalandhar, Punjab 144011</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="text-[var(--text-accent)]" />
                                <a href="mailto:mtech@nitj.ac.in" className="hover:text-[var(--text-primary)]">mtech@nitj.ac.in</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhone className="text-[var(--text-accent)]" />
                                <span>+91 98765 43210</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[var(--text-secondary)]">
                    <p>&copy; {new Date().getFullYear()} NIT Jalandhar. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-[var(--text-primary)]">Privacy Policy</a>
                        <a href="#" className="hover:text-[var(--text-primary)]">Terms of Use</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const SocialIcon = ({ icon: Icon, href }) => (
    <a href={href} className="w-10 h-10 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--text-accent)] hover:text-white transition-all duration-300">
        <Icon />
    </a>
)

export default Footer;
