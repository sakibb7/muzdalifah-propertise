import type { Metadata } from 'next';
import { Target, Eye, Heart, CheckCircle2, User, Circle } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { whyChooseUs, teamMembers } from '@/lib/data';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'আমাদের সম্পর্কে',
  description:
    'মুজদালিফাহ প্রপার্টিজ সম্পর্কে জানুন — আমাদের মিশন, ভিশন, মূল্যবোধ ও বিশ্বস্ততার গল্প।',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-primary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              আমাদের সম্পর্কে
            </h1>
            <p className="text-teal-200 max-w-xl mx-auto">
              বিশ্বস্ততা, মান ও প্রতিশ্রুতির ভিত্তিতে গড়ে ওঠা একটি রিয়েল এস্টেট প্রতিষ্ঠান।
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-text mb-6 heading-accent-center">
                মুজদালিফাহ প্রপার্টিজ
              </h2>
              <p className="text-text-secondary leading-relaxed mb-6">
                মুজদালিফাহ প্রপার্টিজ বাংলাদেশের একটি বিশ্বস্ত রিয়েল এস্টেট প্রতিষ্ঠান।
                আমরা আবাসিক প্রকল্প, ফ্ল্যাট বিক্রয়, জমি উন্নয়ন এবং বিনিয়োগ সহায়তার
                ক্ষেত্রে কাজ করছি। আমাদের লক্ষ্য হলো প্রতিটি গ্রাহককে মানসম্মত, নিরাপদ
                এবং লাভজনক সম্পত্তি প্রদান করা।
              </p>
              <p className="text-text-secondary leading-relaxed">
                আমরা বিশ্বাস করি, একটি সুন্দর ও নিরাপদ আবাসন প্রতিটি পরিবারের মৌলিক অধিকার।
                সেই বিশ্বাসকে বাস্তবে রূপ দিতে আমরা আন্তর্জাতিক মানের নির্মাণ সামগ্রী,
                অভিজ্ঞ প্রকৌশলী দল এবং স্বচ্ছ ব্যবসায়িক প্রক্রিয়া ব্যবহার করি।
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-bg-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimateOnScroll delay={0}>
              <div className="bg-white rounded-2xl p-8 border border-border h-full">
                <div className="w-14 h-14 rounded-xl bg-primary-light text-primary flex items-center justify-center mb-5">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text mb-3">আমাদের মিশন</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  মানসম্মত নির্মাণ ও স্বচ্ছ লেনদেনের মাধ্যমে প্রতিটি গ্রাহককে
                  তাদের স্বপ্নের আবাসন প্রদান করা এবং রিয়েল এস্টেট শিল্পে
                  বিশ্বস্ততার মানদণ্ড স্থাপন করা।
                </p>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.1}>
              <div className="bg-white rounded-2xl p-8 border border-border h-full">
                <div className="w-14 h-14 rounded-xl bg-gold-light text-gold flex items-center justify-center mb-5">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text mb-3">আমাদের ভিশন</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  বাংলাদেশের শীর্ষস্থানীয় ও সর্বাধিক বিশ্বস্ত রিয়েল এস্টেট
                  প্রতিষ্ঠান হিসেবে নিজেদের প্রতিষ্ঠিত করা এবং আধুনিক, টেকসই
                  ও পরিবেশবান্ধব আবাসন সমাধান প্রদান করা।
                </p>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.2}>
              <div className="bg-white rounded-2xl p-8 border border-border h-full">
                <div className="w-14 h-14 rounded-xl bg-primary-light text-primary flex items-center justify-center mb-5">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-text mb-3">আমাদের মূল্যবোধ</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  সততা, স্বচ্ছতা, গ্রাহক সন্তুষ্টি, মানসম্মত নির্মাণ এবং
                  সামাজিক দায়বদ্ধতা — এই মূল্যবোধগুলো আমাদের প্রতিটি কাজের
                  ভিত্তি।
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Why Trust Us */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <SectionHeading
              title="কেন আমাদের উপর আস্থা রাখবেন"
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

      {/* Team Members */}
      <section className="section-padding bg-bg-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <SectionHeading
              title="আমাদের নিবেদিত টিম"
              subtitle="যাদের অক্লান্ত পরিশ্রমে আমরা এগিয়ে যাচ্ছি"
            />
          </AnimateOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, i) => (
              <AnimateOnScroll key={member.name} delay={i * 0.1}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-border group hover:-translate-y-1">
                  <div className=" bg-gray-50 relative flex items-center justify-center overflow-hidden">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <User className="w-20 h-20 text-gray-300" />
                    )}
                    {/* Social Overlay */}
                    {member.socials && (
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                        {member.socials.facebook && (
                          <a href={member.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                            <Circle className="w-4 h-4" />
                          </a>
                        )}
                        {member.socials.linkedin && (
                          <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-100">
                            <Circle className="w-4 h-4" />
                          </a>
                        )}
                        {member.socials.twitter && (
                          <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-150">
                            <Circle className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="text-lg font-bold text-text mb-1">{member.name}</h3>
                    <p className="text-sm text-primary font-medium">{member.designation}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Banner */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="bg-primary rounded-3xl p-8 sm:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                আমাদের অঙ্গীকার
              </h2>
              <p className="text-teal-200 max-w-2xl mx-auto mb-8">
                মুজদালিফাহ প্রপার্টিজ সর্বদা মানসম্মত নির্মাণ, স্বচ্ছ লেনদেন, এবং
                সময়মতো হস্তান্তরের প্রতিশ্রুতিতে অঙ্গীকারবদ্ধ। আমরা প্রতিটি গ্রাহকের
                স্বপ্নকে বাস্তবে রূপ দিতে বদ্ধপরিকর।
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {['মানসম্মত নির্মাণ', 'স্বচ্ছ লেনদেন', 'সময়মতো হস্তান্তর', 'গ্রাহক সন্তুষ্টি'].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
                      <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                      <span className="text-white font-medium text-sm">{item}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
