import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const images = [
    "/scionic.png",
    "/red.png",
    "/sphynx.png",
];

const IMAGE_CONFIG = [
    {
        // Image 1: fades in fully → holds centre → flies to deck (top-right)
        range: [0.05, 0.18, 0.42, 0.68],
        outputScale:   [0.88, 1,    1,    0.38],
        outputOpacity: [0,    1,    1,    1],
        outputX:       ['0vw','0vw','0vw','30vw'],
        outputY:       ['0vh','0vh','0vh','-35vh'],
        outputRotate:  [0,    0,    0,    -6],
        zIndex:        1,
    },
    {
        // Image 2: fades in → holds → flies to deck (slightly offset)
        range: [0.20, 0.35, 0.55, 0.85],
        outputScale:   [0.85, 1,    1,    0.38],
        outputOpacity: [0,    1,    1,    1],
        outputX:       ['0vw','0vw','0vw','32vw'],
        outputY:       ['0vh','0vh','0vh','-33vh'],
        outputRotate:  [0,    0,    0,    4],
        zIndex:        2,
    },
    {
        // Image 3: fades in → stays centred (the hero piece)
        range: [0.40, 0.55, 0.75, 1.0],
        outputScale:   [0.85, 1,    1,    1],
        outputOpacity: [0,    1,    1,    1],
        outputX:       ['0vw','0vw','0vw','0vw'],
        outputY:       ['0vh','0vh','0vh','0vh'],
        outputRotate:  [0,    0,    0,    0],
        zIndex:        3,
    },
];

// ─── Each image lives in its own component so hooks are ALWAYS at top level ───
function WorkImage({ src, scrollYProgress, config }) {
    const { range, outputScale, outputOpacity, outputX, outputY, outputRotate, zIndex } = config;

    const scale   = useTransform(scrollYProgress, range, outputScale);
    const opacity = useTransform(scrollYProgress, range, outputOpacity);
    const x       = useTransform(scrollYProgress, range, outputX);
    const y       = useTransform(scrollYProgress, range, outputY);
    const rotate  = useTransform(scrollYProgress, range, outputRotate); // ✅ now applied

    return (
        <motion.div
            style={{
                scale,
                opacity,
                x,
                y,
                rotate,           // ✅ rotate applied to wrapper
                position: 'absolute',
                width: '80%',
                maxWidth: '900px',
                zIndex,           // ✅ explicit stacking order
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)',
            }}
        >
            <img
                src={src}
                alt={`Work sample ${zIndex}`}
                style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    objectFit: 'cover',
                }}
            />
            {/* Subtle gradient overlay for depth */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to bottom, transparent 60%, rgba(4,57,39,0.35) 100%)',
                pointerEvents: 'none',
            }} />
        </motion.div>
    );
}

// ─── Scroll progress indicator ────────────────────────────────────────────────
function ScrollBar({ scrollYProgress }) {
    const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
    return (
        <motion.div
            style={{
                scaleX,
                transformOrigin: 'left',
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: 'linear-gradient(to right, #E4B363, #f0d090)',
                zIndex: 100,
            }}
        />
    );
}

// ─── Deck counter: shows "1 of 3", "2 of 3" etc. as cards stack ──────────────
function DeckCounter({ scrollYProgress }) {
    // Thresholds where each image has flown to the deck
    const thresholds = [0.65, 0.85, 1.0];
    const [count, setCount] = React.useState(0);

    React.useEffect(() => {
        return scrollYProgress.on('change', (v) => {
            const stacked = thresholds.filter((t) => v >= t).length;
            setCount(stacked);
        });
    }, [scrollYProgress]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: count > 0 ? 1 : 0 }}
            style={{
                position: 'absolute',
                top: '12%',
                right: '8%',
                color: '#E4B363',
                fontFamily: '"DM Mono", monospace',
                fontSize: '13px',
                letterSpacing: '0.15em',
                opacity: 0.7,
                zIndex: 20,
            }}
        >
            {count} of {images.length} viewed
        </motion.div>
    );
}

// ─── Scroll hint that fades out once the user starts scrolling ────────────────
function ScrollHint({ scrollYProgress }) {
    const opacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
    return (
        <motion.div
            style={{
                opacity,
                position: 'absolute',
                bottom: '6%',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                color: 'rgba(228,179,99,0.6)',
                fontFamily: '"DM Mono", monospace',
                fontSize: '11px',
                letterSpacing: '0.2em',
                zIndex: 20,
                pointerEvents: 'none',
            }}
        >
            <span>SCROLL</span>
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                style={{
                    width: '1px',
                    height: '28px',
                    background: 'linear-gradient(to bottom, rgba(228,179,99,0.6), transparent)',
                }}
            />
        </motion.div>
    );
}

// ─── Main component ───────────────────────────────────────────────────────────
function Work() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    return (
        <>
            <ScrollBar scrollYProgress={scrollYProgress} />

            <div
                ref={containerRef}
                style={{ height: '400vh', position: 'relative', backgroundColor: '#043927' }}
            >
                <div
                    style={{
                        position: 'sticky',
                        top: 0,
                        height: '100vh',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    {/* Ambient glow behind images */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'radial-gradient(ellipse 70% 50% at 50% 55%, rgba(228,179,99,0.07) 0%, transparent 70%)',
                        pointerEvents: 'none',
                    }} />

                    <h2 style={{
                        color: '#E4B363',
                        fontFamily: 'LeagueGothic, sans-serif',
                        fontSize: 'clamp(32px, 5vw, 56px)',
                        fontWeight: 'normal',
                        letterSpacing: '2px',
                        position: 'absolute',
                        top: '9%',
                        zIndex: 10,
                        margin: 0,
                        textTransform: 'uppercase',
                    }}>
                        Samples of my Work
                    </h2>

                    {/* ✅ Each image in its own component — hooks are safe */}
                    {images.map((src, index) => (
                        <WorkImage
                            key={index}
                            src={src}
                            scrollYProgress={scrollYProgress}
                            config={IMAGE_CONFIG[index]}
                        />
                    ))}

                    <DeckCounter scrollYProgress={scrollYProgress} />
                    <ScrollHint scrollYProgress={scrollYProgress} />
                </div>
            </div>
        </>
    );
}

export default Work;