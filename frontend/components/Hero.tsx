"use client";
import { Typewriter } from 'react-simple-typewriter'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[80vh] md:min-h-[90vh] flex items-center">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-50 via-white to-brand-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900" />
      <div className="container-section grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-3xl md:text-5xl font-extrabold">Ayush Ranjan</h1>
          <p className="mt-3 text-lg md:text-xl text-gray-700 dark:text-gray-300">
            <Typewriter
              words={["Aspiring Engineer", "AI & Web Enthusiast"]}
              loop={0}
              cursor
              cursorBlinking
              typeSpeed={70}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </p>
          <p className="mt-4 text-gray-700 dark:text-gray-300 max-w-xl">
            I build intelligent systems and delightful web experiences.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#projects" className="px-4 py-2 rounded bg-brand-600 text-white hover:bg-brand-700 transition">View Projects</a>
            <a href="/resume.pdf" className="px-4 py-2 rounded border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-900 transition">Download Resume</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="h-56 md:h-72 rounded-2xl bg-gradient-to-br from-brand-200 to-brand-400 dark:from-brand-700/40 dark:to-brand-400/30 shadow-inner" />
      </div>
    </section>
  );
}

