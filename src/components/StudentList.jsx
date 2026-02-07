import React from 'react';
import StudentCard from './StudentCard';
import { students } from '../data/students';
import { motion } from 'framer-motion';

const StudentList = () => {
    return (
        <section id="students" className="py-24 bg-[var(--bg-secondary)] relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-[var(--text-primary)] mb-4">
                            Meet Our <span className="text-[var(--text-accent)]">Professionals</span>
                        </h2>
                        <p className="text-[var(--text-secondary)] text-lg">
                            A curated list of future industry leaders specializing in optimization, analytics, and intelligent systems.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        {/* Optional Filter/Search Logic could go here */}
                        <span className="text-sm font-medium text-[var(--text-secondary)]">
                            Showing all {students.length} students
                        </span>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {students.map((student, index) => (
                        <StudentCard key={student.rollNo} student={student} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StudentList;
