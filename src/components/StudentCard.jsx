import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedinIn, FaGithub, FaEnvelope } from 'react-icons/fa';

const StudentCard = ({ student, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-subtle)] p-6 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/30 transition-all duration-300 group flex flex-col h-full"
        >
            <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center text-xl font-bold text-[var(--text-secondary)]">
                    {student.name.charAt(0)}
                </div>
                <div className="text-right">
                    <span className="block text-xs font-semibold text-[var(--text-accent)] uppercase tracking-wider mb-1">Roll No</span>
                    <span className="font-mono text-[var(--text-primary)]">{String(student.rollNo).padStart(3, '0')}</span>
                </div>
            </div>

            <div className="mb-auto">
                <h3 className="text-xl font-display font-bold text-[var(--text-primary)] mb-1 group-hover:text-[var(--text-accent)] transition-colors">
                    {student.name}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mb-4">
                    Experience: <span className="font-medium text-[var(--text-primary)]">{student.experience}</span>
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {student.skills.slice(0, 4).map((skill, i) => (
                        <span key={i} className="px-2 py-1 bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-xs rounded-md border border-[var(--border-subtle)]">
                            {skill}
                        </span>
                    ))}
                    {student.skills.length > 4 && (
                        <span className="px-2 py-1 text-[var(--text-secondary)] text-xs">+ {student.skills.length - 4} more</span>
                    )}
                </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex gap-4 mt-4">
                <a href="#" className="text-[var(--text-secondary)] hover:text-[#0077b5] transition-colors"><FaLinkedinIn /></a>
                <a href="#" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"><FaGithub /></a>
                <a href="#" className="text-[var(--text-secondary)] hover:text-red-500 transition-colors"><FaEnvelope /></a>
                <button className="ml-auto text-sm font-medium text-[var(--text-accent)] hover:underline">View Profile</button>
            </div>
        </motion.div>
    );
};

export default StudentCard;
