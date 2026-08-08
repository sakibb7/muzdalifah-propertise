import Link from 'next/link';
import { Phone, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import ProjectCard from '@/components/ProjectCard';
import ServiceCard from '@/components/ServiceCard';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import HeroSlider from '@/components/HeroSlider';
import { projects, services, whyChooseUs, trustIndicators, workingProcess } from '@/lib/data';

export default function Home() {
  return (
    <>
      {/* ==================== HERO ==================== */}
      <HeroSlider />

      {/* ==================== WHAT WE DO ==================== */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <SectionHeading
              title="আমরা কী করি"
              subtitle="আমাদের সেবাসমূহ"
            />
          </AnimateOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <AnimateOnScroll key={service.title} delay={i * 0.1}>
                <ServiceCard item={service} />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== WHY CHOOSE US ==================== */}
      <section className="section-padding bg-bg-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <SectionHeading
              title="কেন মুজদালিফাহ প্রপার্টিজ?"
              subtitle="আমাদের বৈশিষ্ট্য"
            />
          </AnimateOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 0.08}>
                <ServiceCard item={item} variant="trust" />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== ONGOING PROJECTS ==================== */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <SectionHeading
              title="চলমান প্রকল্পসমূহ"
              subtitle="আমাদের প্রকল্প"
            />
          </AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <AnimateOnScroll key={project.slug} delay={i * 0.1}>
                <ProjectCard project={project} />
              </AnimateOnScroll>
            ))}
          </div>
          <AnimateOnScroll>
            <div className="text-center mt-12">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-primary text-primary rounded-xl font-semibold text-sm hover:bg-primary hover:text-white transition-colors"
              >
                সকল প্রকল্প দেখুন
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ==================== WORKING PROCESS ==================== */}
      <section className="section-padding bg-bg-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <SectionHeading
              title="আমাদের কার্যপ্রক্রিয়া"
              subtitle="কিভাবে কাজ করি"
            />
          </AnimateOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {workingProcess.map((step, i) => (
              <AnimateOnScroll key={step.step} delay={i * 0.15}>
                <div className="relative text-center">
                  {/* Step Number */}
                  <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold">
                    {step.step}
                  </div>
                  {/* Connector Line (not on last item) */}
                  {i < workingProcess.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-0.5 bg-border" />
                  )}
                  <h3 className="text-lg font-bold text-text mb-2">{step.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TRUST SECTION ==================== */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-3xl p-8 sm:p-12 lg:p-16">
            <AnimateOnScroll>
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  আমাদের উপর আস্থা রাখুন
                </h2>
                <p className="text-primary-light text-teal-200 max-w-xl mx-auto">
                  মুজদালিফাহ প্রপার্টিজ সর্বদা গ্রাহকের আস্থা ও সন্তুষ্টিকে সর্বোচ্চ গুরুত্ব দেয়।
                </p>
              </div>
            </AnimateOnScroll>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trustIndicators.map((item, i) => (
                <AnimateOnScroll key={item} delay={i * 0.1}>
                  <div className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-4 backdrop-blur-sm">
                    <CheckCircle2 className="w-6 h-6 text-gold shrink-0" />
                    <span className="text-white font-medium">{item}</span>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CONTACT CTA ==================== */}
      <section className="section-padding bg-bg-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
                আজই আমাদের সাথে যোগাযোগ করুন
              </h2>
              <p className="text-text-secondary mb-8 leading-relaxed">
                আপনার স্বপ্নের আবাসন সম্পর্কে জানতে বা যেকোনো প্রশ্নের জন্য আমাদের সাথে
                যোগাযোগ করুন। আমাদের বিশেষজ্ঞ দল আপনাকে সাহায্য করতে প্রস্তুত।
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="tel:+8801629556677"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-hover transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  ফোন করুন
                </a>
                <a
                  href="https://wa.me/+8801629556677"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#25D366] text-white rounded-xl font-semibold text-sm hover:bg-[#1da851] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-primary text-primary rounded-xl font-semibold text-sm hover:bg-primary hover:text-white transition-colors"
                >
                  যোগাযোগ করুন
                </Link>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}