import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaUniversity } from 'react-icons/fa';

const Research = () => {

    return (
        <section id="research" className="py-20 relative bg-[var(--bg-primary)]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-sm font-semibold tracking-wider text-[var(--text-accent)] uppercase block mb-2"
                    >
                        Academic Excellence
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-4xl font-display font-bold text-[var(--text-primary)] mb-4"
                    >
                        Research & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Publications</span>
                    </motion.h2>
                    <p className="text-[var(--text-secondary)] text-lg">
                        Pushing the boundaries of knowledge in Industrial Engineering and Data Science through rigorous academic research using Advanced Mathematics and Machine Learning.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className="space-y-8">
                        <div className="relative p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 border border-blue-100 dark:border-blue-500/10 text-center overflow-hidden group hover:shadow-lg transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <FaAward className="text-8xl text-blue-600" />
                            </div>

                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                className="text-8xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 mb-2"
                            >
                                10+
                            </motion.div>
                            <h3 className="text-2xl font-display font-bold text-[var(--text-primary)]">
                                International
                            </h3>
                            <p className="text-xl text-[var(--text-secondary)] font-medium">
                                Research Publications
                            </p>
                        </div>

                        <p className="text-[var(--text-secondary)] leading-relaxed italic border-l-4 border-blue-500 pl-4 bg-[var(--bg-secondary)] p-4 rounded-r-lg">
                            "Contributing significantly to the global body of knowledge in Industrial Engineering, with citations in top-tier journals."
                        </p>
                    </div>

                    <div className="bg-[var(--bg-secondary)] p-8 rounded-2xl border border-[var(--border-subtle)]">
                        <h3 className="text-xl font-display font-bold text-[var(--text-primary)] mb-6 flex items-center gap-2">
                            <FaUniversity className="text-purple-500" /> Research Focus Areas
                        </h3>
                        <ul className="space-y-4">
                            {[
                                "Stochastic Modeling & Optimization",
                                "Machine Learning in Operations Research",
                                "Advanced Statistical Quality Control",
                                "Big Data Analytics for Supply Chain",
                                "Graph Neural Networks in Logistics"
                            ].map((area, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-3 text-[var(--text-secondary)]"
                                >
                                    <span className="w-2 h-2 rounded-full bg-[var(--text-accent)]"></span>
                                    {area}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section >
    );
};

export default Research;
