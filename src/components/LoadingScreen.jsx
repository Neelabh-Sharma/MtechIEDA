import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
    return (
        <div className="fixed inset-0 bg-gray-900 z-50 flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center"
            >
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 360],
                        borderRadius: ["20%", "50%", "20%"]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-16 h-16 bg-gradient-to-tr from-blue-500 to-purple-500 mx-auto mb-4"
                />
                <h1 className="text-3xl font-bold text-white tracking-widest">NIT JALANDHAR</h1>
            </motion.div>
        </div>
    );
};

export default LoadingScreen;
