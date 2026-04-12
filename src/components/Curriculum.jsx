import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalculator, FaBrain, FaNetworkWired, FaCode, FaChartBar, FaCogs, FaProjectDiagram, FaDatabase } from 'react-icons/fa';

const SubjectCard = ({ icon: Icon, title, description, delay, accentColor }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="gradient-border card-hover group relative"
    >
        <div className="bg-[var(--bg-card)] p-7 rounded-2xl border border-[var(--border-subtle)] h-full relative overflow-hidden">
            {/* Subtle glow on hover */}
            <div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full transition-opacity duration-500 opacity-0 group-hover:opacity-100 pointer-events-none"
                style={{
                    background: `radial-gradient(circle, ${accentColor}15 0%, transparent 70%)`,
                    filter: 'blur(20px)',
                }}
            />
            
            <div className="relative z-10">
                <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-400 group-hover:scale-110"
                    style={{
                        background: `linear-gradient(135deg, ${accentColor}15, ${accentColor}08)`,
                        border: `1px solid ${accentColor}20`,
                    }}
                >
                    <Icon className="text-xl transition-colors duration-300" style={{ color: accentColor }} />
                </div>
                <h3 className="text-lg font-display font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--text-accent)] transition-colors duration-300">
                    {title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    </motion.div>
);

const Curriculum = () => {
    const [activeSem, setActiveSem] = useState(1);

    const semesters = {
        1: [
            {
                icon: FaCalculator,
                title: "Advanced Mathematics",
                description: "Linear algebra, calculus, probability theory, and optimization methods essential for higher-level computing.",
                accentColor: "#10b981"
            },
            {
                icon: FaProjectDiagram,
                title: "Supply Chain Management",
                description: "Logistics network design, inventory optimization, and demand forecasting using advanced analytical models.",
                accentColor: "#f43f5e"
            },
            {
                icon: FaCogs,
                title: "Operations Management",
                description: "Process analysis, capacity planning, and efficiency improvement strategies for manufacturing and service systems.",
                accentColor: "#1e40af"
            },
            {
                icon: FaDatabase,
                title: "Quality Management",
                description: "Statistical Quality Control (SQC), Six Sigma methodologies, and Total Quality Management (TQM) frameworks.",
                accentColor: "#a855f7"
            },
        ],
        2: [
            {
                icon: FaChartBar,
                title: "Data Analytics",
                description: "Advanced statistical analysis, predictive modeling, and data visualization techniques for decision support systems.",
                accentColor: "#3b82f6"
            },
            {
                icon: FaBrain,
                title: "Deep Learning",
                description: "Neural networks, CNNs, RNNs, and transformer architectures applied to complex industrial datasets.",
                accentColor: "#8b5cf6"
            },
            {
                icon: FaNetworkWired,
                title: "Machine Learning",
                description: "Supervised and unsupervised learning algorithms, regression, classification, and clustering for pattern recognition.",
                accentColor: "#06b6d4"
            },
            {
                icon: FaCode,
                title: "DSA",
                description: "Efficient algorithmic strategies, complexity analysis, and implementation of robust data structures.",
                accentColor: "#f59e0b"
            }
        ]
    };

    return (
        <section id="curriculum" className="py-28 bg-[var(--bg-secondary)] relative overflow-hidden noise-bg">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 right-0 h-px" style={{
                background: 'linear-gradient(90deg, transparent, var(--accent-primary), var(--accent-secondary), transparent)',
                opacity: 0.2
            }} />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-xs font-semibold tracking-[0.2em] text-[var(--text-accent)] uppercase block mb-3"
                    >
                        Academic Framework
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-display font-bold text-[var(--text-primary)] mb-5"
                    >
                        Core <span className="text-gradient">Curriculum</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto"
                    >
                        A rigorous academic framework designed to bridge theoretical mathematics with practical engineering applications.
                    </motion.p>
                </div>

                {/* Semester Tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex justify-center mb-12"
                >
                    <div className="inline-flex p-1 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                        {[1, 2].map((sem) => (
                            <button
                                key={sem}
                                onClick={() => setActiveSem(sem)}
                                className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                                    activeSem === sem
                                        ? 'text-white'
                                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                }`}
                            >
                                {activeSem === sem && (
                                    <motion.span
                                        layoutId="semTab"
                                        className="absolute inset-0 rounded-full"
                                        style={{ background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-mid))' }}
                                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">Semester {sem}</span>
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Cards Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeSem}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {semesters[activeSem].map((subject, index) => (
                            <SubjectCard key={subject.title} {...subject} delay={index * 0.08} />
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Curriculum;
