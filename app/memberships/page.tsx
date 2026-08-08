import Image from 'next/image';
import { Metadata } from 'next';
import { bayIconMemberships } from '@/lib/data';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { CheckCircle2, Shield, Star, Crown } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'বে আইকন মেম্বারশিপ | মুজদালিফাহ প্রপার্টিজ',
  description: 'বে আইকনের প্রিমিয়াম মেম্বারশিপ টায়ার এবং সুবিধাসমূহ।',
};

export default function MembershipsPage() {
  return (
    <main className="min-h-screen bg-bg pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-bold uppercase tracking-widest mb-4">
              <Crown className="w-4 h-4" />
              Premium Club
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-text mb-6">বে আইকন ক্লাব মেম্বারশিপ</h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              আমাদের এক্সক্লুসিভ মেম্বারশিপ ক্লাবে যোগ দিন এবং উপভোগ করুন প্রিমিয়াম সব সুবিধা, আকর্ষণীয় ডিসকাউন্ট এবং আজীবন আয়ের সুযোগ।
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bayIconMemberships.map((membership, index) => (
            <AnimateOnScroll key={membership.name} delay={index * 0.1}>
              <Link href={`/memberships/${membership.name.toLowerCase()}`} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-border group h-full flex flex-col relative block cursor-pointer">
                {/* Image Section */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-50 p-6 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 z-0" />
                  <div className="relative z-10 w-full h-full transform group-hover:scale-105 transition-transform duration-700">
                    <Image
                      src={membership.image}
                      alt={membership.name}
                      fill
                      className="object-contain drop-shadow-xl"
                    />
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 flex-1 flex flex-col bg-white z-10 relative">
                  <div className="text-center mb-4">
                    {membership.badge && (
                      <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                        {membership.badge}
                      </span>
                    )}
                    <h3 className="text-2xl font-black text-text mb-1 uppercase tracking-wider">{membership.name}</h3>
                    <p className="text-gold text-sm font-medium">{membership.heroLabel || membership.tagline}</p>
                  </div>

                  {/* {membership.description && (
                    <p className="text-text-secondary text-sm text-center mb-6 leading-relaxed">
                      {membership.description}
                    </p>
                  )} */}

                  <div className="mb-6 pb-6 border-b border-gray-100 text-center">
                    <p className="text-text-secondary text-xs uppercase tracking-widest mb-2">Share Value</p>
                    <p className="text-4xl font-black text-primary">
                      {membership.amount}
                      <span className="text-lg font-medium text-text-secondary ml-1">SFT</span>
                    </p>
                  </div>

                  <div className="space-y-5 mb-6">
                    <div className="flex justify-between items-center group/item">
                      <span className="text-text-secondary flex items-center gap-3 text-sm font-medium">
                        <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center group-hover/item:bg-primary group-hover/item:text-white transition-colors">
                          <CheckCircle2 className="w-4 h-4 text-primary group-hover/item:text-white" />
                        </div>
                        Discount
                      </span>
                      <span className="font-bold text-text text-lg">{membership.discount}</span>
                    </div>
                    <div className="flex justify-between items-center group/item gap-2">
                      <span className="text-text-secondary flex items-center gap-3 text-sm font-medium">
                        <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center group-hover/item:bg-primary group-hover/item:text-white transition-colors">
                          <Shield className="w-4 h-4 text-primary group-hover/item:text-white" />
                        </div>
                        Complimentary Stay
                      </span>
                      <span className="font-bold text-text text-end">{membership.stay}</span>
                    </div>
                    <div className="flex justify-between items-center group/item">
                      <span className="text-text-secondary flex items-center gap-3 text-sm font-medium">
                        <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center group-hover/item:bg-gold group-hover/item:text-white transition-colors">
                          <Star className="w-4 h-4 text-gold group-hover/item:text-white" />
                        </div>
                        Reward
                      </span>
                      <span className="font-bold text-gold text-lg">{membership.reward}</span>
                    </div>
                  </div>

                  {/* {membership.perks && (
                    <div className="mb-8 flex-1">
                      <div className="h-px w-full bg-gray-100 mb-6"></div>
                      <p className="text-text font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Crown className="w-4 h-4 text-gold" /> Exclusive Privileges
                      </p>
                      <ul className="space-y-3">
                        {membership.perks.map((perk, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )} */}

                  <div className="w-full py-4 px-4 bg-gray-50 text-text rounded-2xl font-bold group-hover:bg-primary group-hover:text-white transition-all duration-300 border border-gray-200 group-hover:border-transparent flex items-center justify-center gap-2 text-sm uppercase tracking-wider mt-auto">
                    <Crown className="w-4 h-4" />
                    View Details
                  </div>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </main>
  );
}
