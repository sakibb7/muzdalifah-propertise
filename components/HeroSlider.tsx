'use client';

import { useState, useEffect, useCallback } from 'react';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { projects } from '@/lib/data';

interface HeroSlide {
  image: string | StaticImageData;
  title: string;
  subtitle: string;
  location: string;
  tag: string;
  link: string;
}

const slides: HeroSlide[] = [
  {
    image: '/images/hero-building.png',
    title: 'আপনার স্বপ্নের আবাসন, বিশ্বস্ত হাতে',
    subtitle:
      'আমরা মানসম্মত নির্মাণ, স্বচ্ছ লেনদেন এবং সময়মতো হস্তান্তরের প্রতিশ্রুতি নিয়ে আপনার জীবনের সবচেয়ে গুরুত্বপূর্ণ বিনিয়োগকে সফল করে তুলি।',
    location: 'ঢাকা, বাংলাদেশ',
    tag: 'মুজদালিফাহ প্রপার্টিজ',
    link: '/projects',
  },
  ...projects.map((project) => ({
    image: project.coverImage,
    title: project.nameBn,
    subtitle: project.shortDescription,
    location: project.locationBn,
    tag: project.type,
    link: `/projects/${project.slug}`,
  })),
];

const AUTOPLAY_INTERVAL = 6000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Autoplay
  useEffect(() => {
    const timer = setInterval(next, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section
      id="hero-slider"
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#0a0f1a]"
    >
      {/* ── Background Images with Ken Burns ── */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={current === 0}
            sizes="100vw"
          />
          {/* Multi-layer gradient overlays */}
          <div className="absolute inset-0 bg-linear-to-r from-[#0a0f1a]/90 via-[#0a0f1a]/60 to-[#0a0f1a]/30" />
          <div className="absolute inset-0 bg-linear-to-t from-[#0a0f1a]/80 via-transparent to-[#0a0f1a]/40" />
        </motion.div>
      </AnimatePresence>

      {/* ── Decorative Elements ── */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        {/* Animated floating orbs */}
        <motion.div
          className="absolute top-20 right-[15%] w-72 h-72 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(15, 118, 110, 0.15) 0%, transparent 70%)',
          }}
          animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-32 right-[30%] w-48 h-48 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(201, 162, 39, 0.12) 0%, transparent 70%)',
          }}
          animate={{ y: [0, 20, 0], x: [0, -20, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -pt-20 max-md:pb-40 sm:pb-60 sm:py-20 md:py-32 w-full">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.12, delayChildren: 0.2 },
                },
                exit: {
                  transition: { staggerChildren: 0.05, staggerDirection: -1 },
                },
              }}
            >
              {/* Tag */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.5, ease: 'easeOut' },
                  },
                  exit: {
                    opacity: 0,
                    x: 30,
                    transition: { duration: 0.3 },
                  },
                }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 border border-primary/30 rounded-full text-xs font-semibold tracking-wider uppercase text-primary backdrop-blur-md"
                  style={{ color: '#5eead4' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                  {slide.tag}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.15] mt-6 mb-6"
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
                  },
                  exit: {
                    opacity: 0,
                    y: -30,
                    transition: { duration: 0.3 },
                  },
                }}
              >
                {slide.title.split(',').map((part, i, arr) => (
                  <span key={i}>
                    {i === arr.length - 1 && arr.length > 1 ? (
                      <span className="text-gold">{part}</span>
                    ) : (
                      part
                    )}
                    {i < arr.length - 1 && ','}
                    {i < arr.length - 1 && <br />}
                  </span>
                ))}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                className="text-base sm:text-lg text-gray-300/90 leading-relaxed mb-5 max-w-xl"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: 'easeOut' },
                  },
                  exit: {
                    opacity: 0,
                    y: -20,
                    transition: { duration: 0.3 },
                  },
                }}
              >
                {slide.subtitle}
              </motion.p>

              {/* Location */}
              <motion.div
                className="flex items-center gap-2 text-sm text-gray-400 mb-8"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { duration: 0.5, delay: 0.1 },
                  },
                  exit: { opacity: 0, transition: { duration: 0.2 } },
                }}
              >
                <MapPin className="w-4 h-4 text-gold" />
                {slide.location}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-wrap gap-4"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5 },
                  },
                  exit: {
                    opacity: 0,
                    y: -15,
                    transition: { duration: 0.2 },
                  },
                }}
              >
                <Link
                  href={slide.link}
                  className="group inline-flex items-center gap-2.5 px-4 sm:px-8 py-2 sm:py-4 bg-primary text-white rounded-xl font-semibold text-xs sm:text-sm hover:bg-primary-hover transition-all duration-300 hover:shadow-[0_8px_30px_rgba(15,118,110,0.35)] hover:translate-y-[-2px]"
                >
                  {current === 0 ? 'চলমান প্রকল্প দেখুন' : 'প্রকল্পের বিস্তারিত'}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-8 py-4 bg-white/[0.06] text-white border border-white/20 rounded-xl font-semibold text-xs sm:text-sm hover:bg-white/[0.12] transition-all duration-300 backdrop-blur-md hover:border-white/40"
                >
                  যোগাযোগ করুন
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Slide Navigation (Right side) ── */}
        <div className="hidden md:flex absolute right-8 lg:right-12 top-1/2 -translate-y-1/2 flex-col items-center gap-3 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="group relative flex items-center justify-center"
              aria-label={`Go to slide ${i + 1}`}
            >
              <span
                className={`block w-2.5 transition-all duration-500 rounded-full ${i === current
                  ? 'h-10 bg-gold'
                  : 'h-2.5 bg-white/30 group-hover:bg-white/60'
                  }`}
              />
            </button>
          ))}
        </div>

        {/* ── Arrow Buttons ── */}
        <div className="hidden md:flex absolute bottom-10 right-8 lg:right-12 gap-3 z-20">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/15 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white hover:bg-white/[0.12] hover:border-white/30 transition-all duration-300"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/15 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white hover:bg-white/[0.12] hover:border-white/30 transition-all duration-300"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ── Bottom Stats Bar ── */}
      <div className="absolute bottom-0 left-0 right-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.08] rounded-t-2xl overflow-hidden backdrop-blur-xl border border-white/10 border-b-0"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          >
            {[
              { value: '৪+', label: 'চলমান প্রকল্প' },
              { value: '১৮০+', label: 'অ্যাপার্টমেন্ট' },
              { value: '১০০%', label: 'আইনি নিরাপত্তা' },
              { value: '২৪/৭', label: 'গ্রাহক সেবা' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="px-6 py-5 text-center bg-white/[0.03] hover:bg-white/[0.06] transition-colors duration-300"
              >
                <p className="text-2xl sm:text-3xl font-bold text-gold mb-1">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-gray-400 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Mobile Dots ── */}
      <div className="flex md:hidden absolute bottom-28 left-1/2 -translate-x-1/2 gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-400 rounded-full ${i === current
              ? 'w-8 h-2.5 bg-gold'
              : 'w-2.5 h-2.5 bg-white/30'
              }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* ── Progress Bar ── */}
      <div className="absolute top-0 left-0 right-0 z-30 h-[3px] bg-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-primary via-gold to-primary"
          key={`progress-${current}`}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: AUTOPLAY_INTERVAL / 1000, ease: 'linear' }}
        />
      </div>
    </section>
  );
}
