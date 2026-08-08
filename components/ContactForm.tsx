'use client';

export default function ContactForm() {
  return (
    <div className="bg-bg-section rounded-2xl p-6 sm:p-8 border border-border">
      <h2 className="text-2xl font-bold text-text mb-2">বার্তা পাঠান</h2>
      <p className="text-sm text-text-secondary mb-6">
        নিচের ফর্মটি পূরণ করুন, আমরা যত দ্রুত সম্ভব আপনার সাথে যোগাযোগ করব।
      </p>

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-text mb-1.5">
            আপনার নাম *
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="আপনার পুরো নাম লিখুন"
            className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm text-text placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-text mb-1.5">
            মোবাইল নম্বর *
          </label>
          <input
            id="contact-phone"
            type="tel"
            placeholder="০১XXXXXXXXX"
            className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm text-text placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-text mb-1.5">
            ইমেইল
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="example@email.com"
            className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm text-text placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-text mb-1.5">
            আপনার বার্তা *
          </label>
          <textarea
            id="contact-message"
            rows={5}
            placeholder="আপনার প্রশ্ন বা মতামত লিখুন..."
            className="w-full px-4 py-3 rounded-xl border border-border bg-white text-sm text-text placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
          />
        </div>
        <button
          type="submit"
          className="w-full px-7 py-3.5 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-hover transition-colors"
        >
          বার্তা পাঠান
        </button>
      </form>
    </div>
  );
}
