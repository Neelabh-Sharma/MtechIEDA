import React from 'react';
import { motion } from 'framer-motion';
import { FaCalculator, FaBrain, FaNetworkWired, FaCode, FaChartBar, FaCogs } from 'react-icons/fa';

const SubjectCard = ({ icon: Icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        className="bg-[var(--bg-card)] p-6 rounded-xl border border-[var(--border-subtle)] hover:shadow-lg hover:border-blue-500/30 transition-all group"
    >
        <div className="w-12 h-12 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors duration-300">
            <Icon className="text-xl text-indigo-600 dark:text-indigo-400 group-hover:text-white transition-colors" />
        </div>
        <h3 className="text-lg font-display font-bold text-[var(--text-primary)] mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {title}
        </h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {description}
        </p>
    </motion.div>
);

const Curriculum = () => {
    const subjects = [
        {
            icon: FaChartBar,
            title: "Data Analytics",
            description: "Advanced statistical analysis, predictive modeling, and data visualization techniques for decision support systems."
        },
        {
            icon: FaBrain,
            title: "Deep Learning",
            description: "Neural networks, CNNs, RNNs, and transformer architectures applied to complex industrial datasets."
        },
        {
            icon: FaNetworkWired,
            title: "Machine Learning",
            description: "Supervised and unsupervised learning algorithms, regression, classification, and clustering for pattern recognition."
        },
        {
            icon: FaCode,
            title: "Data Structures & Algorithms (DSA)",
            description: "Efficient algorithmic strategies, complexity analysis, and implementation of robust data structures."
        },
        {
            icon: FaCalculator,
            title: "Advanced Mathematics",
            description: "Linear algebra, calculus, probability theory, and optimization methods essential for higher-level computing."
        },
        {
            icon: FaNetworkWired,
            title: "Supply Chain Management",
            description: "Logistics network design, inventory optimization, and demand forecasting using advanced analytical models."
        },
        {
            icon: FaCogs,
            title: "Operations Management",
            description: "Process analysis, capacity planning, and efficiency improvement strategies for manufacturing and service systems."
        },
        {
            icon: FaChartBar,
            title: "Quality Management",
            description: "Statistical Quality Control (SQC), Six Sigma methodologies, and Total Quality Management (TQM) frameworks."
        }
    ];

    return (
        <section id="curriculum" className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-4xl font-display font-bold text-[var(--text-primary)] mb-4"
                    >
                        Core <span className="text-[var(--text-accent)]">Curriculum</span>
                    </motion.h2>
                    <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
                        A rigorous academic framework designed to bridge theoretical mathematics with practical engineering applications.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
                    {subjects.map((subject, index) => (
                        <SubjectCard key={index} {...subject} delay={index * 0.1} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Curriculum;
