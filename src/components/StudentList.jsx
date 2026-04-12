import React, { useState, useMemo } from 'react';
import StudentCard from './StudentCard';
import { students } from '../data/students';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaTimes } from 'react-icons/fa';

const StudentList = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const specializations = useMemo(() => {
        const specs = [...new Set(students.map(s => s.specialization))];
        return ['All', ...specs];
    }, []);

    const filteredStudents = useMemo(() => {
        return students.filter(student => {
            const matchesFilter = activeFilter === 'All' || student.specialization === activeFilter;
            const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  student.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  student.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
            return matchesFilter && matchesSearch;
        });
    }, [activeFilter, searchTerm]);

    return (
        <section id="students" className="py-28 bg-[var(--bg-secondary)] relative overflow-hidden noise-bg">
            {/* Top divider */}
            <div className="absolute top-0 left-0 right-0 h-px" style={{
                background: 'linear-gradient(90deg, transparent, var(--accent-primary), var(--accent-secondary), transparent)',
                opacity: 0.2
            }} />

            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <span className="text-xs font-semibold tracking-[0.2em] text-[var(--text-accent)] uppercase block mb-3">
                            Our Cohort
                        </span>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-[var(--text-primary)] mb-4">
                            Meet Our <span className="text-gradient">Professionals</span>
                        </h2>
                        <p className="text-[var(--text-secondary)] text-lg">
                            A curated list of future industry leaders specializing in optimization, analytics, and intelligent systems.
                        </p>
                    </motion.div>

                    {/* Search */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-72"
                    >
                        <div className="relative">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] text-sm" />
                            <input
                                type="text"
                                placeholder="Search students or skills..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-11 pr-10 py-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]/40 focus:ring-2 focus:ring-[var(--accent-primary)]/10 transition-all duration-300"
                            />
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors p-1"
                                >
                                    <FaTimes className="text-xs" />
                                </button>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Filter Chips */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap gap-2 mb-10"
                >
                    {specializations.map((spec) => {
                        const isActive = activeFilter === spec;
                        return (
                            <button
                                key={spec}
                                onClick={() => setActiveFilter(spec)}
                                className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 border ${
                                    isActive
                                        ? 'text-white border-transparent'
                                        : 'text-[var(--text-secondary)] border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)]/30 hover:text-[var(--text-primary)]'
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="filterChip"
                                        className="absolute inset-0 rounded-full"
                                        style={{ background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-mid))' }}
                                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{spec}</span>
                            </button>
                        );
                    })}
                </motion.div>

                {/* Count */}
                <div className="mb-6">
                    <span className="text-sm font-medium text-[var(--text-muted)]">
                        Showing {filteredStudents.length} of {students.length} students
                    </span>
                </div>

                {/* Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredStudents.map((student, index) => (
                            <StudentCard key={student.rollNo} student={student} index={index} />
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Empty state */}
                {filteredStudents.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-20"
                    >
                        <div className="text-5xl mb-4">🔍</div>
                        <h3 className="text-xl font-display font-semibold text-[var(--text-primary)] mb-2">
                            No students found
                        </h3>
                        <p className="text-[var(--text-secondary)]">
                            Try adjusting your search or filter criteria.
                        </p>
                        <button
                            onClick={() => { setSearchTerm(''); setActiveFilter('All'); }}
                            className="mt-4 px-6 py-2 rounded-full text-sm font-semibold text-white"
                            style={{ background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-mid))' }}
                        >
                            Clear Filters
                        </button>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default StudentList;
