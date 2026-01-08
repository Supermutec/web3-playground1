'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Simple hash function for demo
const simpleHash = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(16).padStart(8, '0').toUpperCase();
};

export default function ImmutableChain({ onInteract }) {
    const [blocks, setBlocks] = useState([
        { id: 1, data: 'Alice sends 10 ETH', hash: '' },
        { id: 2, data: 'Bob sends 5 ETH', hash: '' },
        { id: 3, data: 'Charlie sends 2 ETH', hash: '' },
    ]);
    const [isTampered, setIsTampered] = useState(false);
    const [chainCreated, setChainCreated] = useState(false);
    const [originalBlock1, setOriginalBlock1] = useState('');

    useEffect(() => {
        // Calculate initial hashes
        const updatedBlocks = blocks.map((block, index) => {
            const prevHash = index === 0 ? '0000' : blocks[index - 1].hash;
            const newHash = simpleHash(block.data + prevHash);
            return { ...block, hash: newHash };
        });
        setBlocks(updatedBlocks);
    }, []);

    const handleDataChange = (id, newData) => {
        const updatedBlocks = blocks.map(block =>
            block.id === id ? { ...block, data: newData } : block
        );

        // Recalculate hashes
        let prevHash = '0000';
        const recalculated = updatedBlocks.map((block) => {
            const newHash = simpleHash(block.data + prevHash);
            prevHash = newHash;
            return { ...block, hash: newHash };
        });

        setBlocks(recalculated);

        // Check if Block 1 was tampered after chain was created
        if (chainCreated && id === 1 && newData !== originalBlock1) {
            setIsTampered(true);
        }
    };

    const createChain = () => {
        setChainCreated(true);
        setOriginalBlock1(blocks[0].data);
        setIsTampered(false);
        if (onInteract) onInteract('immutable-chain');
    };

    const resetChain = () => {
        setChainCreated(false);
        setIsTampered(false);
        setOriginalBlock1('');
    };

    return (
        <motion.div
            className="glass-card widget-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="widget-title">
                <span>🔗</span> The Immutable Chain
            </div>
            <div className="widget-subtitle">
                Edit Block 1 after creating the chain to see why tampering breaks everything
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {blocks.map((block, index) => (
                    <div key={block.id} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <motion.div
                            className={`glass-card ${isTampered && index > 0 ? 'animate-glitch' : ''}`}
                            style={{
                                flex: 1,
                                padding: '16px',
                                borderColor: isTampered && index === 0 ? 'var(--accent-red)' : undefined,
                                boxShadow: isTampered && index === 0 ? '0 0 20px rgba(239, 68, 68, 0.5)' : undefined,
                            }}
                            animate={isTampered && index === 0 ? { x: [-2, 2, -2, 2, 0] } : {}}
                            transition={{ duration: 0.3, repeat: isTampered ? Infinity : 0 }}
                        >
                            <div style={{
                                fontSize: '12px',
                                color: 'var(--text-muted)',
                                marginBottom: '8px',
                                display: 'flex',
                                justifyContent: 'space-between'
                            }}>
                                <span>Block {block.id}</span>
                                {chainCreated && index === 0 && (
                                    <span style={{ color: isTampered ? 'var(--accent-red)' : 'var(--accent-green)' }}>
                                        {isTampered ? '⚠️ TAMPERED!' : '✓ Verified'}
                                    </span>
                                )}
                            </div>
                            <input
                                type="text"
                                className="input"
                                value={block.data}
                                onChange={(e) => handleDataChange(block.id, e.target.value)}
                                style={{ marginBottom: '8px' }}
                            />
                            <div style={{
                                fontSize: '11px',
                                fontFamily: 'monospace',
                                color: isTampered ? 'var(--accent-red)' : 'var(--accent-cyan)',
                                wordBreak: 'break-all'
                            }}>
                                Hash: {block.hash}
                            </div>
                        </motion.div>

                        {index < blocks.length - 1 && (
                            <motion.div
                                style={{
                                    width: '40px',
                                    height: '4px',
                                    background: isTampered
                                        ? 'var(--accent-red)'
                                        : 'linear-gradient(90deg, var(--accent-purple), var(--accent-cyan))',
                                    borderRadius: '2px',
                                }}
                                animate={isTampered ? {
                                    opacity: [1, 0.3, 1],
                                    scaleY: [1, 2, 1],
                                } : {}}
                                transition={{ duration: 0.2, repeat: isTampered ? Infinity : 0 }}
                            />
                        )}
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
                {!chainCreated ? (
                    <motion.button
                        className="btn btn-primary"
                        onClick={createChain}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        🔒 Create Chain
                    </motion.button>
                ) : (
                    <motion.button
                        className="btn btn-secondary"
                        onClick={resetChain}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        🔄 Reset
                    </motion.button>
                )}
            </div>

            <AnimatePresence>
                {isTampered && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{
                            marginTop: '16px',
                            padding: '12px',
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid var(--accent-red)',
                            borderRadius: 'var(--border-radius-sm)',
                            fontSize: '13px',
                            color: 'var(--accent-red)',
                        }}
                    >
                        ⚠️ <strong>Chain Broken!</strong> Tampering with Block 1 invalidates all subsequent blocks.
                        This is why blockchains are immutable—changing one record changes all the hashes!
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
