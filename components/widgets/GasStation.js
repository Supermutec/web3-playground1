'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function GasStation({ onInteract }) {
    const [traffic, setTraffic] = useState(0);
    const [gasPrice, setGasPrice] = useState(5);
    const [hasInteracted, setHasInteracted] = useState(false);

    useEffect(() => {
        // Gas price increases with traffic
        const basePrice = 5;
        const multiplier = 1 + (traffic / 100) * 10;
        setGasPrice(Math.round(basePrice * multiplier));
    }, [traffic]);

    const handleSliderChange = (e) => {
        setTraffic(parseInt(e.target.value));
        if (!hasInteracted) {
            setHasInteracted(true);
            if (onInteract) onInteract('gas-station');
        }
    };

    const getTrafficLabel = () => {
        if (traffic < 30) return { text: '🌙 Midnight', color: 'var(--accent-cyan)' };
        if (traffic < 60) return { text: '🌅 Morning', color: 'var(--accent-green)' };
        if (traffic < 80) return { text: '🌇 Evening', color: 'var(--accent-orange)' };
        return { text: '🚗 Rush Hour!', color: 'var(--accent-red)' };
    };

    const label = getTrafficLabel();
    const cars = Array.from({ length: 10 }, (_, i) => i);

    return (
        <motion.div
            className="glass-card widget-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
        >
            <div className="widget-title">
                <span>⛽</span> The Gas Station
            </div>
            <div className="widget-subtitle">
                Slide from Midnight to Rush Hour to see how traffic affects gas prices
            </div>

            {/* Traffic Slider */}
            <div style={{ marginBottom: '24px' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '12px',
                    fontSize: '13px'
                }}>
                    <span style={{ color: 'var(--text-muted)' }}>Network Traffic</span>
                    <span style={{ color: label.color, fontWeight: '600' }}>{label.text}</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={traffic}
                    onChange={handleSliderChange}
                    className="slider"
                    style={{
                        background: `linear-gradient(to right, var(--accent-cyan) 0%, var(--accent-purple) ${traffic}%, rgba(255,255,255,0.1) ${traffic}%)`,
                    }}
                />
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: '8px',
                    fontSize: '11px',
                    color: 'var(--text-muted)'
                }}>
                    <span>Low</span>
                    <span>High</span>
                </div>
            </div>

            {/* Cars Grid */}
            <div style={{
                background: 'rgba(0,0,0,0.3)',
                borderRadius: 'var(--border-radius-sm)',
                padding: '20px',
                marginBottom: '20px',
            }}>
                <div style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    marginBottom: '12px',
                    textAlign: 'center'
                }}>
                    🛣️ Network Highway
                </div>
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    justifyContent: 'center',
                }}>
                    {cars.map((car, index) => {
                        const isStuck = index < Math.floor(traffic / 10);
                        const delay = index * 0.05;

                        return (
                            <motion.div
                                key={car}
                                initial={{ opacity: 0.3 }}
                                animate={{
                                    opacity: isStuck ? 1 : 0.3,
                                    scale: isStuck ? [1, 1.1, 1] : 1,
                                    x: isStuck && traffic > 70 ? [0, -2, 2, -2, 0] : 0,
                                }}
                                transition={{
                                    duration: 0.5,
                                    delay,
                                    x: { repeat: Infinity, duration: 0.3 }
                                }}
                                style={{
                                    fontSize: '24px',
                                    filter: isStuck ? 'none' : 'grayscale(1)',
                                }}
                            >
                                🚗
                            </motion.div>
                        );
                    })}
                </div>
                {traffic > 70 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{
                            textAlign: 'center',
                            marginTop: '12px',
                            fontSize: '12px',
                            color: 'var(--accent-red)',
                        }}
                    >
                        ⚠️ Traffic Jam! Transactions are backing up...
                    </motion.div>
                )}
            </div>

            {/* Gas Price Ticker */}
            <motion.div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '16px',
                    padding: '16px',
                    background: traffic > 70
                        ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(249, 115, 22, 0.2))'
                        : 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(34, 211, 238, 0.1))',
                    borderRadius: 'var(--border-radius-sm)',
                    border: `1px solid ${traffic > 70 ? 'var(--accent-red)' : 'var(--border-glow)'}`,
                }}
                animate={traffic > 60 ? {
                    boxShadow: [
                        '0 0 10px rgba(249, 115, 22, 0.3)',
                        '0 0 30px rgba(249, 115, 22, 0.6)',
                        '0 0 10px rgba(249, 115, 22, 0.3)',
                    ]
                } : {}}
                transition={{ duration: 0.5, repeat: Infinity }}
            >
                <motion.div
                    animate={traffic > 50 ? { rotate: 360 } : {}}
                    transition={{ duration: 2 - (traffic / 100) * 1.5, repeat: Infinity, ease: 'linear' }}
                    style={{ fontSize: '32px' }}
                >
                    ⛽
                </motion.div>
                <div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Current Gas Price</div>
                    <motion.div
                        key={gasPrice}
                        initial={{ scale: 1.2, color: 'var(--accent-gold)' }}
                        animate={{ scale: 1, color: traffic > 70 ? 'var(--accent-red)' : 'var(--accent-green)' }}
                        style={{
                            fontSize: '28px',
                            fontWeight: '800',
                            fontFamily: 'var(--font-display)',
                        }}
                    >
                        {gasPrice} GWEI
                    </motion.div>
                </div>
            </motion.div>

            <div style={{
                marginTop: '16px',
                padding: '12px',
                background: 'rgba(139, 92, 246, 0.1)',
                borderRadius: 'var(--border-radius-sm)',
                fontSize: '12px',
                color: 'var(--text-secondary)',
            }}>
                💡 <strong>Gas fees</strong> are like surge pricing—when everyone wants to transact,
                fees go up! Early morning (UTC) is usually cheapest.
            </div>
        </motion.div>
    );
}
