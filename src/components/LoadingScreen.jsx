import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
             style={{ background: 'linear-gradient(135deg, #030712 0%, #0a1128 50%, #0f172a 100%)' }}>
            
            {/* Animated background particles */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full"
                        style={{
                            width: Math.random() * 4 + 2,
                            height: Math.random() * 4 + 2,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            background: i % 3 === 0 ? '#3b82f6' : i % 3 === 1 ? '#8b5cf6' : '#06b6d4',
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.2, 0.8, 0.2],
                            scale: [1, 1.5, 1],
                        }}
                        transition={{
                            duration: 2 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </div>

            {/* Orbiting rings */}
            <div className="absolute" style={{ width: 160, height: 160 }}>
                <motion.div
                    className="absolute inset-0 rounded-full border border-blue-500/20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                    className="absolute rounded-full"
                    style={{
                        width: 8, height: 8,
                        background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                        boxShadow: '0 0 20px #3b82f6',
                        top: -4, left: '50%', marginLeft: -4
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
            </div>

            <div className="absolute" style={{ width: 220, height: 220 }}>
                <motion.div
                    className="absolute inset-0 rounded-full border border-purple-500/15"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                />
            </div>

            {/* Central content */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 text-center"
            >
                {/* Glowing core */}
                <motion.div
                    className="w-20 h-20 mx-auto mb-8 rounded-2xl relative"
                    style={{
                        background: 'linear-gradient(135deg, #1e40af, #7c3aed, #0891b2)',
                        boxShadow: '0 0 60px rgba(59, 130, 246, 0.3), 0 0 120px rgba(124, 58, 237, 0.15)',
                    }}
                    animate={{
                        borderRadius: ['20%', '30%', '50%', '30%', '20%'],
                        rotate: [0, 90, 180, 270, 360],
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Title reveal */}
                <div className="overflow-hidden mb-2">
                    <motion.h1
                        initial={{ y: 60 }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="text-4xl md:text-5xl font-display font-bold tracking-tight"
                    >
                        <span style={{
                            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>NIT</span>{' '}
                        <span className="text-white">Jalandhar</span>
                    </motion.h1>
                </div>

                <div className="overflow-hidden">
                    <motion.p
                        initial={{ y: 40 }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="text-sm md:text-base tracking-[0.3em] uppercase font-medium"
                        style={{ color: '#8899b8' }}
                    >
                        M.Tech — IEDA
                    </motion.p>
                </div>

                {/* Progress bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-10 mx-auto overflow-hidden rounded-full"
                    style={{ width: 200, height: 3, background: 'rgba(255,255,255,0.08)' }}
                >
                    <motion.div
                        className="h-full rounded-full"
                        style={{
                            background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4)',
                        }}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ delay: 0.8, duration: 1.2, ease: "easeInOut" }}
                    />
                </motion.div>
            </motion.div>
        </div>
    );
};

export default LoadingScreen;
