import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

/* ===== Animated Counter ===== */
const AnimatedCounter = ({ target, suffix = '', duration = 2 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const numericTarget = parseFloat(target);

    useEffect(() => {
        if (!inView) return;
        let start = 0;
        const isFloat = target.includes('.');
        const step = numericTarget / (duration * 60);
        const timer = setInterval(() => {
            start += step;
            if (start >= numericTarget) {
                setCount(numericTarget);
                clearInterval(timer);
            } else {
                setCount(isFloat ? parseFloat(start.toFixed(1)) : Math.floor(start));
            }
        }, 1000 / 60);
        return () => clearInterval(timer);
    }, [inView, numericTarget, duration, target]);

    return (
        <span ref={ref}>
            {count}{suffix}
        </span>
    );
};

/* ===== Floating Shape ===== */
const FloatingShape = ({ className, style, delay = 0 }) => (
    <motion.div
        className={`absolute pointer-events-none ${className}`}
        style={style}
        animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            delay,
            ease: "easeInOut"
        }}
    />
);

/* ===== Typewriter ===== */
const TypewriterText = ({ words, className }) => {
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const word = words[currentWordIndex];
        const timeout = setTimeout(() => {
            if (!isDeleting) {
                setCurrentText(word.substring(0, currentText.length + 1));
                if (currentText === word) {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                setCurrentText(word.substring(0, currentText.length - 1));
                if (currentText === '') {
                    setIsDeleting(false);
                    setCurrentWordIndex((prev) => (prev + 1) % words.length);
                }
            }
        }, isDeleting ? 50 : 100);

        return () => clearTimeout(timeout);
    }, [currentText, isDeleting, currentWordIndex, words]);

    return (
        <span className={className}>
            {currentText}
            <span className="inline-block w-[3px] h-[1em] ml-1 bg-[var(--accent-primary)] align-middle" style={{ animation: 'typewriter-cursor 0.8s infinite' }} />
        </span>
    );
};

const Hero = () => {
    const stats = [
        { target: "12", suffix: "", label: "Elite Scholars" },
        { target: "90", suffix: "%", label: "Engg Background" },
        { target: "1.5", suffix: "+", label: "Avg. Years Exp" },
        { target: "100", suffix: "%", label: "Industry Ready" },
    ];

    return (
        <section id="home" className="min-h-screen flex items-center pt-32 pb-20 relative overflow-hidden noise-bg">
            {/* Floating geometric shapes */}
            <FloatingShape
                className="w-24 h-24 rounded-full border border-[var(--accent-primary)]/10"
                style={{ top: '15%', left: '8%' }}
                delay={0}
            />
            <FloatingShape
                className="w-16 h-16 rounded-lg border border-[var(--accent-secondary)]/10 rotate-45"
                style={{ top: '25%', right: '12%' }}
                delay={1}
            />
            <FloatingShape
                className="w-20 h-20 rounded-full border border-[var(--accent-tertiary)]/10"
                style={{ bottom: '20%', left: '15%' }}
                delay={2}
            />
            <FloatingShape
                className="w-12 h-12 rounded-lg border border-[var(--accent-primary)]/10 rotate-12"
                style={{ bottom: '30%', right: '8%' }}
                delay={3}
            />
            <FloatingShape
                className="w-32 h-32 rounded-full"
                style={{
                    top: '10%', right: '25%',
                    background: 'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)',
                    opacity: 0.04,
                    filter: 'blur(40px)',
                }}
                delay={0.5}
            />

            {/* Gradient mesh */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at center, rgba(30, 64, 175, 0.08) 0%, transparent 60%)',
                    filter: 'blur(60px)',
                }}
            />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-20">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 py-2 px-5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs font-semibold tracking-wider uppercase mb-8"
                        style={{ color: 'var(--text-accent)' }}
                    >
                        <span className="w-2 h-2 rounded-full animate-pulse-glow"
                              style={{ background: 'var(--accent-primary)', boxShadow: '0 0 8px var(--accent-primary)' }} />
                        Department of Industrial & Production Engineering
                    </motion.div>

                    {/* Main Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold text-[var(--text-primary)] leading-[1.05] mb-8"
                    >
                        M.Tech in <br className="hidden md:block" />
                        <span className="text-gradient">
                            Industrial Engineering
                        </span>
                        <br />
                        <span className="text-[var(--text-secondary)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">&</span>{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #10b981, #0891b2)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            Data Analytics
                        </span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto mb-12"
                    >
                        Bridging the gap between manufacturing excellence and advanced data science.
                        <br className="hidden sm:block" />
                        Cultivating leaders who optimize systems through data-driven insights.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <a
                            href="#students"
                            className="magnetic-btn group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all duration-300"
                            style={{
                                background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-mid))',
                                boxShadow: '0 4px 20px -5px rgba(30, 64, 175, 0.4)',
                            }}
                        >
                            View Student Profiles
                            <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                        <a
                            href="#curriculum"
                            className="magnetic-btn group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/30 font-semibold transition-all duration-300"
                        >
                            Explore Curriculum
                            <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1 text-[var(--text-muted)]" />
                        </a>
                    </motion.div>
                </div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
                >
                    {stats.map((stat, i) => (
                        <div key={i} className="text-center p-6 rounded-2xl glass-card group hover:scale-[1.02] transition-transform duration-300">
                            <div className="text-4xl md:text-5xl font-display font-extrabold text-gradient mb-2">
                                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                            </div>
                            <div className="text-sm font-medium text-[var(--text-muted)] tracking-wide uppercase">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
