import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function WelcomeCover({ onStart }) {
  const [glitching, setGlitching] = useState(false);

  const handleStart = () => {
    setGlitching(true);
    setTimeout(() => onStart(), 600);
  };

  return (
    <AnimatePresence>
      {!glitching ? (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          style={{ background: '#fff' }}
        >
          {/* Main content */}
          <div className="relative z-20 flex flex-col items-center text-center px-8">
            {/* Subtitle line */}
            <motion.p
              className="text-xs tracking-[0.4em] uppercase mb-6"
              style={{ color: '#999', fontFamily: 'monospace' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              A PSYCHOLOGICAL ROAD TEST
            </motion.p>

            {/* Main title */}
            <motion.div
              className="relative mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1
                className="text-5xl md:text-7xl font-bold leading-none"
                style={{
                  fontFamily: 'Georgia, serif',
                  color: '#df1078',
                  letterSpacing: '-0.02em',
                }}
              >
                选择你的
              </h1>
            </motion.div>

            <motion.div
              className="relative mb-2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1
                className="text-6xl md:text-8xl font-bold leading-none"
                style={{
                  fontFamily: 'Georgia, serif',
                  color: '#111',
                  letterSpacing: '-0.03em',
                }}
              >
                RNR 英雄
              </h1>
            </motion.div>

            <motion.p
              className="text-2xl md:text-3xl mb-12"
              style={{
                fontFamily: 'Georgia, serif',
                fontStyle: 'italic',
                color: '#df1078',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 1 }}
            >
              摇滚发癫大师测试
            </motion.p>

            {/* Divider */}
            <motion.div
              className="w-48 h-px mb-10"
              style={{ background: '#df1078' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.6, duration: 1 }}
            />

            {/* Tagline */}
            <motion.p
              className="text-base max-w-md leading-relaxed mb-12"
              style={{ color: '#999', fontFamily: 'Georgia, serif' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 1 }}
            >
              你是一个挣扎的摇滚灵魂，试图在道德、存在主义危机<br />
              与三个小时的即兴solo之间找到平衡。
            </motion.p>

            {/* Start button */}
            <motion.button
              onClick={handleStart}
              className="relative px-10 py-4 text-lg tracking-widest uppercase cursor-pointer group"
              style={{
                fontFamily: 'monospace',
                color: '#df1078',
                border: '2px solid #df1078',
                background: 'transparent',
                letterSpacing: '0.25em',
                transition: 'all 0.3s ease',
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0, duration: 0.8 }}
            >
              {/* Button fill on hover */}
              <span
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'rgba(223,16,120,0.08)' }}
              />
              <span className="relative z-10">开始测试</span>
              <span
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background: '#df1078' }}
              />
            </motion.button>

            {/* Version / credit */}
            <motion.p
              className="mt-16 text-xs tracking-widest"
              style={{ color: '#999', fontFamily: 'monospace' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.4 }}
            >
              v1.0 — 无政府主义唱片公司发行
            </motion.p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          className="fixed inset-0 z-20"
          style={{ background: '#fff' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
      )}
    </AnimatePresence>
  );
}
