import type { Metadata } from 'next';
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import ContactForm from '@/components/ContactForm';
import { companyInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'যোগাযোগ',
  description:
    'মুজদালিফাহ প্রপার্টিজের সাথে যোগাযোগ করুন — ফোন, WhatsApp, ইমেইল বা অফিসে সরাসরি আসুন।',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-primary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              যোগাযোগ করুন
            </h1>
            <p className="text-teal-200 max-w-xl mx-auto">
              আপনার যেকোনো প্রশ্ন বা সম্পত্তি সংক্রান্ত পরামর্শের জন্য আমাদের সাথে যোগাযোগ করুন।
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <AnimateOnScroll>
                <h2 className="text-2xl font-bold text-text mb-6 heading-accent">
                  যোগাযোগের তথ্য
                </h2>
                <p className="text-text-secondary leading-relaxed mb-8">
                  আমাদের সাথে ফোন, WhatsApp, ইমেইল বা সরাসরি অফিসে এসে যোগাযোগ করতে পারেন।
                  আমাদের দল আপনাকে সাহায্য করতে সর্বদা প্রস্তুত।
                </p>
              </AnimateOnScroll>

              <div className="space-y-6">
                <AnimateOnScroll delay={0.1}>
                  <div className="flex items-start gap-4 bg-bg-section rounded-xl p-5 border border-border">
                    <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text mb-1">ফোন</h3>
                      <a
                        href={`tel:${companyInfo.phone}`}
                        className="text-sm text-text-secondary hover:text-primary transition-colors"
                      >
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>
                </AnimateOnScroll>

                <AnimateOnScroll delay={0.15}>
                  <div className="flex items-start gap-4 bg-bg-section rounded-xl p-5 border border-border">
                    <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text mb-1">WhatsApp</h3>
                      <a
                        href={`https://wa.me/${companyInfo.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-text-secondary hover:text-[#25D366] transition-colors"
                      >
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>
                </AnimateOnScroll>

                <AnimateOnScroll delay={0.2}>
                  <div className="flex items-start gap-4 bg-bg-section rounded-xl p-5 border border-border">
                    <div className="w-12 h-12 rounded-xl bg-gold-light text-gold flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text mb-1">ইমেইল</h3>
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="text-sm text-text-secondary hover:text-primary transition-colors"
                      >
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>
                </AnimateOnScroll>

                <AnimateOnScroll delay={0.25}>
                  <div className="flex items-start gap-4 bg-bg-section rounded-xl p-5 border border-border">
                    <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text mb-1">অফিসের ঠিকানা</h3>
                      <p className="text-sm text-text-secondary">{companyInfo.addressBn}</p>
                    </div>
                  </div>
                </AnimateOnScroll>

                <AnimateOnScroll delay={0.3}>
                  <div className="flex items-start gap-4 bg-bg-section rounded-xl p-5 border border-border">
                    <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text mb-1">অফিস সময়</h3>
                      <p className="text-sm text-text-secondary">শনিবার — বৃহস্পতিবার: সকাল ১০:০০ — সন্ধ্যা ৬:০০</p>
                      <p className="text-sm text-text-secondary">শুক্রবার: বন্ধ</p>
                    </div>
                  </div>
                </AnimateOnScroll>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <AnimateOnScroll>
                <ContactForm />
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-bg-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <AnimateOnScroll>
            <div className="rounded-2xl overflow-hidden border border-border h-[400px] bg-gray-200 flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.077898185373!2d90.41435899999999!3d23.7446014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b955284e4faf%3A0xcac3ecb9d628c3c!2sMuzdalifah%20Properties!5e0!3m2!1sen!2sbd!4v1785841017424!5m2!1sen!2sbd"
                width="600"
                height="400"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
                title="অফিসের লোকেশন"
              ></iframe>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}

