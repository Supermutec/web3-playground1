'use client';

import { motion } from 'framer-motion';

export default function GlossaryCard({ term, definition, icon, index }) {
    return (
        <motion.div
            className="glass-card glossary-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{
                scale: 1.02,
                boxShadow: '0 0 30px rgba(139, 92, 246, 0.3)',
            }}
        >
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '10px',
            }}>
                <span style={{ fontSize: '24px' }}>{icon}</span>
                <span className="glossary-term">{term}</span>
            </div>
            <p className="glossary-definition">&ldquo;{definition}&rdquo;</p>
        </motion.div>
    );
}
