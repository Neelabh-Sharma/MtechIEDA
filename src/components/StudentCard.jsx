import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedinIn, FaGithub, FaEnvelope, FaArrowRight } from 'react-icons/fa';

const StudentCard = ({ student, index }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (!card) return;
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    };

    const socialLinks = [
        { icon: FaLinkedinIn, href: student.linkedIn, hoverColor: '#0077b5', label: 'LinkedIn' },
        { icon: FaGithub, href: student.github, hoverColor: 'var(--text-primary)', label: 'GitHub' },
        { icon: FaEnvelope, href: `mailto:${student.email}`, hoverColor: '#ea4335', label: 'Email' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
            <div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-subtle)] p-6 transition-all duration-300 ease-out group flex flex-col h-full relative overflow-hidden"
                style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
            >
                {/* Hover gradient overlay */}
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                    style={{
                        background: `linear-gradient(135deg, ${student.gradientFrom}06, ${student.gradientTo}06)`,
                    }}
                />

                {/* Top row: Avatar + Roll */}
                <div className="flex items-start justify-between mb-5 relative z-10">
                    {/* Gradient ring avatar */}
                    <div className="relative">
                        <div
                            className="w-14 h-14 rounded-full p-[2px] group-hover:p-[2.5px] transition-all duration-300"
                            style={{
                                background: `linear-gradient(135deg, ${student.gradientFrom}, ${student.gradientTo})`,
                            }}
                        >
                            <div className="w-full h-full rounded-full bg-[var(--bg-card)] flex items-center justify-center">
                                <span
                                    className="text-lg font-display font-bold"
                                    style={{
                                        background: `linear-gradient(135deg, ${student.gradientFrom}, ${student.gradientTo})`,
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                >
                                    {student.name.charAt(0)}
                                </span>
                            </div>
                        </div>
                        {/* Status dot */}
                        <div
                            className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-[var(--bg-card)]"
                            style={{ background: student.gradientFrom }}
                        />
                    </div>

                    <div className="text-right">
                        <span
                            className="inline-block px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase"
                            style={{
                                background: `${student.gradientFrom}12`,
                                color: student.gradientFrom,
                                border: `1px solid ${student.gradientFrom}20`,
                            }}
                        >
                            #{String(student.rollNo).padStart(2, '0')}
                        </span>
                    </div>
                </div>

                {/* Info */}
                <div className="mb-auto relative z-10">
                    <h3 className="text-lg font-display font-bold text-[var(--text-primary)] mb-0.5 group-hover:text-[var(--text-accent)] transition-colors duration-300">
                        {student.name}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] mb-1 italic">
                        {student.tagline}
                    </p>
                    <div className="flex items-center gap-2 mt-2 mb-1">
                        <span className="text-xs font-medium text-[var(--text-secondary)]">
                            {student.experience}
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-1.5 mb-4">
                        {(Array.isArray(student.specialization)
                            ? student.specialization
                            : [student.specialization]
                        ).map((spec, i) => (
                            <span
                                key={i}
                                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                                style={{
                                    background: `${student.gradientFrom}14`,
                                    color: student.gradientFrom,
                                    border: `1px solid ${student.gradientFrom}25`,
                                }}
                            >
                                {spec}
                            </span>
                        ))}
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                        {student.skills.slice(0, 4).map((skill, i) => (
                            <span
                                key={i}
                                className="px-2.5 py-1 bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-[11px] rounded-lg border border-[var(--border-subtle)] font-medium"
                            >
                                {skill}
                            </span>
                        ))}
                        {student.skills.length > 4 && (
                            <span className="px-2 py-1 text-[var(--text-muted)] text-[11px] font-medium">
                                +{student.skills.length - 4}
                            </span>
                        )}
                    </div>
                </div>

                {/* Footer: Socials + CTA */}
                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between relative z-10">
                    <div className="flex gap-2">
                        {socialLinks.map(({ icon: Icon, href, hoverColor, label }, i) => (
                            <a
                                key={i}
                                href={href}
                                aria-label={label}
                                className="w-8 h-8 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-muted)] text-xs transition-all duration-300 hover:scale-110 border border-transparent hover:border-[var(--border-subtle)]"
                                style={{ '--hover-color': hoverColor }}
                                onMouseEnter={(e) => { e.currentTarget.style.color = hoverColor; }}
                                onMouseLeave={(e) => { e.currentTarget.style.color = ''; }}
                            >
                                <Icon />
                            </a>
                        ))}
                    </div>
                    {student.profileLink && (
                        <a
                            href={student.profileLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-accent)] hover:gap-2 transition-all duration-300 group/btn"
                        >
                            Profile
                            <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default StudentCard;
