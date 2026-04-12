import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaAward, FaUniversity, FaQuoteLeft, FaChevronRight } from 'react-icons/fa';

/* ===== Animated Counter ===== */
const AnimatedCounter = ({ target, suffix = '+', duration = 2.5 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (!inView) return;
        let start = 0;
        const step = target / (duration * 60);
        const timer = setInterval(() => {
            start += step;
            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 1000 / 60);
        return () => clearInterval(timer);
    }, [inView, target, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
};

const Research = () => {
    const focusAreas = [
        { name: "Stochastic Modeling & Optimization", progress: 95 },
        { name: "Machine Learning in Operations Research", progress: 88 },
        { name: "Advanced Statistical Quality Control", progress: 92 },
        { name: "Big Data Analytics for Supply Chain", progress: 85 },
        { name: "Graph Neural Networks in Logistics", progress: 78 },
    ];

    const milestones = [
        { year: "2024", title: "10+ International Publications", desc: "Research papers in SCI/Scopus journals" },
        { year: "2023", title: "Industry Collaboration", desc: "Partnerships with leading manufacturing firms" },
        { year: "2022", title: "Research Lab Established", desc: "State-of-the-art data analytics lab" },
    ];

    return (
        <section id="research" className="py-28 relative bg-[var(--bg-primary)] overflow-hidden noise-bg">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-xs font-semibold tracking-[0.2em] text-[var(--text-accent)] uppercase block mb-3"
                    >
                        Academic Excellence
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-display font-bold text-[var(--text-primary)] mb-5"
                    >
                        Research & <span className="text-gradient">Publications</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-[var(--text-secondary)] text-lg"
                    >
                        Pushing the boundaries of knowledge in Industrial Engineering and Data Science
                        through rigorous academic research.
                    </motion.p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left: Publication Counter + Quote */}
                    <div className="space-y-8">
                        {/* Counter Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative p-10 rounded-3xl overflow-hidden group"
                            style={{
                                background: 'linear-gradient(135deg, rgba(30, 64, 175, 0.06), rgba(124, 58, 237, 0.06))',
                                border: '1px solid rgba(30, 64, 175, 0.1)',
                            }}
                        >
                            {/* Animated gradient ring */}
                            <div className="absolute top-6 right-6 w-32 h-32 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                                <div className="absolute inset-0 rounded-full" style={{
                                    background: 'conic-gradient(from 0deg, var(--accent-primary), var(--accent-secondary), var(--accent-tertiary), var(--accent-primary))',
                                    animation: 'rotate-gradient 6s linear infinite',
                                }} />
                                <div className="absolute inset-[3px] rounded-full bg-[var(--bg-primary)]" />
                            </div>

                            {/* Counter */}
                            <div className="relative z-10 text-center md:text-left">
                                <div className="text-8xl md:text-9xl font-display font-extrabold text-gradient mb-3 leading-none">
                                    <AnimatedCounter target={10} suffix="+" />
                                </div>
                                <h3 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-1">
                                    International
                                </h3>
                                <p className="text-xl text-[var(--text-secondary)] font-medium">
                                    Research Publications
                                </p>
                            </div>
                        </motion.div>

                        {/* Quote */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="relative p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]"
                        >
                            <FaQuoteLeft className="absolute top-4 left-4 text-2xl text-[var(--accent-primary)] opacity-20" />
                            <p className="text-[var(--text-secondary)] leading-relaxed italic pl-8 text-lg">
                                Contributing significantly to the global body of knowledge in Industrial Engineering,
                                with citations in top-tier journals including IEEE, Elsevier, and Springer.
                            </p>
                        </motion.div>

                        {/* Timeline */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="space-y-1"
                        >
                            {milestones.map((m, i) => (
                                <div key={i} className="flex gap-4 group">
                                    <div className="flex flex-col items-center">
                                        <div className="w-3 h-3 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)] group-hover:bg-[var(--accent-primary)] transition-colors duration-300 z-10" />
                                        {i < milestones.length - 1 && (
                                            <div className="w-px h-16 bg-[var(--border-subtle)]" />
                                        )}
                                    </div>
                                    <div className="pb-8">
                                        <span className="text-xs font-bold tracking-wider text-[var(--accent-primary)] uppercase">{m.year}</span>
                                        <h4 className="text-[var(--text-primary)] font-display font-semibold mt-1">{m.title}</h4>
                                        <p className="text-sm text-[var(--text-secondary)]">{m.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right: Focus Areas with progress bars */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-[var(--bg-card)] p-8 md:p-10 rounded-3xl border border-[var(--border-subtle)] glow"
                    >
                        <h3 className="text-xl font-display font-bold text-[var(--text-primary)] mb-8 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                 style={{ background: 'linear-gradient(135deg, var(--accent-secondary), var(--accent-primary))' }}>
                                <FaUniversity className="text-white text-sm" />
                            </div>
                            Research Focus Areas
                        </h3>
                        
                        <ul className="space-y-6">
                            {focusAreas.map((area, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-2">
                                            <FaChevronRight className="text-[8px] text-[var(--accent-primary)]" />
                                            {area.name}
                                        </span>
                                        <span className="text-xs font-semibold text-[var(--text-muted)]">{area.progress}%</span>
                                    </div>
                                    <div className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                                        <motion.div
                                            className="h-full rounded-full"
                                            style={{
                                                background: 'linear-gradient(90deg, var(--gradient-start), var(--gradient-mid))',
                                            }}
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${area.progress}%` }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.3 + i * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                                        />
                                    </div>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Research;
