import { notFound } from 'next/navigation';
import { bayIconMemberships } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { CheckCircle2, Star, ArrowRight, Crown, ArrowLeft } from 'lucide-react';
import AnimateOnScroll from '@/components/AnimateOnScroll';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const membership = bayIconMemberships.find(m => m.name.toLowerCase() === slug);
  if (!membership) {
    return { title: 'Membership Not Found' };
  }
  return {
    title: `${membership.name} Club Membership | Muzdalifah Properties`,
    description: membership.description,
  };
}

export default async function MembershipDetailsPage({ params }: Props) {
  const { slug } = await params;
  const membership = bayIconMemberships.find(m => m.name.toLowerCase() === slug);

  if (!membership) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-bg pt-28 pb-20">
      {/* Hero Section */}
      <div className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-bg to-gold/10 z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <AnimateOnScroll className="flex-1 text-center lg:text-left">
              <Link href="/memberships" className="inline-flex items-center flex justify-start items-center gap-2 text-sm font-bold text-primary mb-8 hover:text-primary/80 transition-colors">
                <ArrowLeft /> <span className='pt-0.5'>BACK TO MEMBERSHIPS</span>
              </Link>
              <br />
              {membership.badge && (
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 text-gold text-sm font-bold uppercase tracking-wider rounded-full mb-6">
                  <Crown className="w-4 h-4" />
                  {membership.badge}
                </span>
              )}
              <h1 className="text-5xl md:text-7xl font-black text-text mb-4 uppercase tracking-wider">
                {membership.name}
              </h1>
              <p className="text-xl md:text-2xl text-gold font-medium mb-8">
                {membership.heroLabel || membership.tagline}
              </p>
              {membership.description && (
                <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  {membership.description}
                </p>
              )}
            </AnimateOnScroll>

            <AnimateOnScroll className="flex-1 w-full max-w-lg" delay={0.2}>
              <div className="relative aspect-[4/3] w-full bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 p-8 flex items-center justify-center overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-gray-50 to-white z-0" />
                <div className="relative z-10 w-full h-full transform group-hover:scale-105 transition-transform duration-700">
                  <Image
                    src={membership.image}
                    alt={membership.name}
                    fill
                    className="object-contain drop-shadow-2xl"
                  />
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:-mt-12 relative z-20">
        {/* Stats Grid */}
        <AnimateOnScroll delay={0.3}>
          <div className="bg-white rounded-3xl shadow-xl border border-border p-8 grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 mt-12 lg:mt-0">
            <div className="text-center md:border-r border-gray-100">
              <p className="text-sm font-bold text-text-secondary uppercase tracking-widest mb-2">Share Value</p>
              <p className="text-3xl md:text-4xl font-black text-primary">{membership.amount}<span className="text-xl ml-1 text-text-secondary">SFT</span></p>
            </div>
            <div className="text-center md:border-r border-gray-100">
              <p className="text-sm font-bold text-text-secondary uppercase tracking-widest mb-2">Discount</p>
              <p className="text-3xl md:text-4xl font-black text-text">{membership.discount}</p>
            </div>
            <div className="text-center md:border-r border-gray-100">
              <p className="text-sm font-bold text-text-secondary uppercase tracking-widest mb-2">Free Stay</p>
              <p className="text-3xl md:text-4xl font-black text-text">{membership.stay.split(' ')[0]} <span className="text-lg font-medium text-text-secondary">{membership.stay.split(' ').slice(1).join(' ')}</span></p>
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-text-secondary uppercase tracking-widest mb-2">Reward</p>
              <p className="text-3xl md:text-4xl font-black text-gold">{membership.reward}</p>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Highlights Section */}
        {membership.highlights && membership.highlights.length > 0 && (
          <AnimateOnScroll delay={0.4}>
            <div className="mb-20">
              <h2 className="text-3xl font-black text-center text-text mb-12 uppercase tracking-wider">Membership Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {membership.highlights.map((highlight, index) => (
                  <div key={index} className="flex gap-6 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center shrink-0">
                      <Star className="w-7 h-7 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-text mb-2">{highlight.title}</h3>
                      <p className="text-text-secondary leading-relaxed">{highlight.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        )}

        {/* Perks Section */}
        {membership.perks && membership.perks.length > 0 && (
          <AnimateOnScroll delay={0.5}>
            <div className="mb-20">
              <h2 className="text-3xl font-black text-center text-text mb-12 uppercase tracking-wider">Exclusive Privileges</h2>
              <div className="bg-white p-6 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {membership.perks.map((perk, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-lg text-text-secondary leading-relaxed">{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimateOnScroll>
        )}

        {/* CTA Section */}
        <AnimateOnScroll delay={0.6}>
          <div className="bg-primary rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/3 blur-3xl" />

            <div className="relative z-10">
              <Crown className="w-12 h-12 text-gold mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-black mb-6">Ready to join the {membership.name} Club?</h2>
              <p className="text-lg text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
                Elevate your lifestyle with our premium hospitality investment. Contact our team today to begin your membership application.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-white text-primary px-8 py-4 md:px-10 md:py-5 rounded-full font-bold hover:bg-gray-50 hover:scale-105 transition-all duration-300 shadow-xl text-base md:text-lg uppercase tracking-wider"
              >
                Apply Now <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
              </Link>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </main>
  );
}
