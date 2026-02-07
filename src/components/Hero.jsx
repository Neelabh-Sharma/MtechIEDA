import React from 'react';
import { motion } from 'framer-motion';
import { FaDatabase, FaCogs, FaChartPie, FaLightbulb } from 'react-icons/fa';

const StatItem = ({ number, label, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.6 }}
        className="text-center md:text-left"
    >
        <div className="text-4xl md:text-5xl font-display font-bold text-[var(--text-accent)] mb-2">
            {number}
        </div>
        <div className="text-sm font-medium text-[var(--text-secondary)] tracking-wide uppercase">
            {label}
        </div>
    </motion.div>
);

const ServiceCard = ({ icon: Icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.6 }}
        className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-blue-500/30 transition-all duration-300 hover:shadow-lg group"
    >
        <div className="w-12 h-12 rounded-lg bg-blue-50 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors duration-300">
            <Icon className="text-xl text-blue-600 dark:text-blue-400 group-hover:text-white transition-colors" />
        </div>
        <h3 className="text-lg font-display font-semibold text-[var(--text-primary)] mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {title}
        </h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {description}
        </p>
    </motion.div>
);

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center pt-32 pb-20 relative overflow-hidden bg-grid">
            {/* Background Decor */}
            <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-wider uppercase mb-6"
                    >
                        Department of Industrial & Production Engineering
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.8 }}
                        className="text-5xl md:text-7xl font-display font-bold text-[var(--text-primary)] leading-tight mb-8"
                    >
                        M.Tech in <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                            Industrial Engineering
                        </span>{' '}
                        <span className="text-[var(--text-primary)]">&</span>{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400">
                            Data Analytics
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto mb-10"
                    >
                        Bridging the gap between manufacturing excellence and advanced data science.
                        Cultivating leaders who optimize systems through data-driven insights.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <a href="#students" className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all shadow-lg shadow-blue-500/25">
                            View Student Profiles
                        </a>
                        <a href="#curriculum" className="px-8 py-4 rounded-full bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-blue-500/50 hover:bg-[var(--bg-secondary)] font-medium transition-all">
                            Explore Curriculum
                        </a>
                    </motion.div>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-[var(--border-subtle)] py-12 mb-20">
                    <StatItem number="12" label="Elite Scholars" delay={0.4} />
                    <StatItem number="90%" label="Engg Background" delay={0.5} />
                    <StatItem number="1.5+" label="Avg. Years Exp" delay={0.6} />
                    <StatItem number="100%" label="Industry Ready" delay={0.7} />
                </div>
            </div>
        </section >
    );
};

export default Hero;
