import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Phone, MessageCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import ProjectGallery from '@/components/ProjectGallery';
import ProjectVideo from '@/components/ProjectVideo';
import ProjectBrochure from '@/components/ProjectBrochure';
import { projects } from '@/lib/data';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: 'প্রকল্প পাওয়া যায়নি' };
  }

  return {
    title: project.nameBn,
    description: project.shortDescription,
    openGraph: {
      title: `${project.nameBn} | মুজদালিফাহ প্রপার্টিজ`,
      description: project.shortDescription,
      images: [{ url: typeof project.coverImage === 'string' ? project.coverImage : project.coverImage.src }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      {/* Hero Image */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image
          src={project.coverImage}
          alt={project.nameBn}
          fill
          className="object-cover"
          preload
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/80 via-[#111827]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-7xl mx-auto">
            <AnimateOnScroll>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white mb-4 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                সকল প্রকল্প
              </Link>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary text-white">
                  {project.status}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/20 text-white backdrop-blur-sm">
                  {project.type}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
                {project.nameBn}
              </h1>
              <div className="flex items-center gap-2 text-white/80">
                <MapPin className="w-4 h-4" />
                <span>{project.locationBn}</span>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <AnimateOnScroll>
                <h2 className="text-2xl font-bold text-text mb-4 heading-accent">প্রকল্প সম্পর্কে</h2>
                <p className="text-text-secondary leading-relaxed mb-8">
                  {project.fullDescription}
                </p>
              </AnimateOnScroll>

              {/* Highlights */}
              <AnimateOnScroll>
                <h3 className="text-xl font-bold text-text mb-4">বিশেষ বৈশিষ্ট্য</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {project.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-3 bg-primary-light rounded-lg px-4 py-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-sm font-medium text-text">{highlight}</span>
                    </div>
                  ))}
                </div>
              </AnimateOnScroll>

              {/* Facilities */}
              <AnimateOnScroll>
                <h3 className="text-xl font-bold text-text mb-4">সুবিধাসমূহ</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {project.facilities.map((facility) => (
                    <div key={facility} className="flex items-center gap-3 py-2">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                      <span className="text-sm text-text-secondary">{facility}</span>
                    </div>
                  ))}
                </div>
              </AnimateOnScroll>

              {/* Video */}
              {project.videoUrls && project.videoUrls.length > 0 && (
                <AnimateOnScroll>
                  <div className="mb-12">
                    <h3 className="text-xl font-bold text-text mb-4">প্রকল্পের ভিডিও</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {project.videoUrls.map((videoUrl, index) => (
                        <ProjectVideo key={index} videoUrl={videoUrl} />
                      ))}
                    </div>
                  </div>
                </AnimateOnScroll>
              )}

              {/* Brochure */}
              {project.brochure && project.brochure.length > 0 && (
                <AnimateOnScroll>
                  <div className="mb-12">
                    <h3 className="text-xl font-bold text-text mb-4">প্রকল্পের ব্রোশিওর</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {project.brochure.map((brochureItem, index) => (
                        <ProjectBrochure key={index} brochure={brochureItem} />
                      ))}
                    </div>
                  </div>
                </AnimateOnScroll>
              )}

              {/* Gallery */}
              <AnimateOnScroll>
                <div className="mb-12">
                  <h3 className="text-xl font-bold text-text mb-4">গ্যালারি</h3>
                  <ProjectGallery images={project.galleryImages} projectName={project.nameBn} />
                </div>
              </AnimateOnScroll>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <AnimateOnScroll>
                <div className="sticky top-24 space-y-6">
                  {/* Project Info Card */}
                  <div className="bg-bg-section rounded-2xl p-6 border border-border">
                    <h3 className="text-lg font-bold text-text mb-4">প্রকল্পের তথ্য</h3>
                    <div className="space-y-4">
                      {project.projectInfo.map((info) => (
                        <div key={info.label} className="flex justify-between items-start gap-2">
                          <span className="text-sm text-text-secondary">{info.label}</span>
                          <span className="text-sm font-medium text-text text-right">{info.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Memberships CTA */}
                  {project.slug.includes('bay-icon') && (
                    <div className="bg-gradient-to-br from-[#a7893f] to-[#8d6f19] rounded-2xl p-6 text-center shadow-lg shadow-gold/20">
                      <h3 className="text-xl font-bold text-white mb-2">বে আইকন ক্লাব</h3>
                      <p className="text-sm text-white/90 mb-6">
                        আমাদের এক্সক্লুসিভ মেম্বারশিপ ও প্রিমিয়াম সুবিধাগুলো সম্পর্কে বিস্তারিত জানুন।
                      </p>
                      <Link
                        href="/memberships"
                        className="inline-flex items-center justify-center w-full px-5 py-3 bg-white text-[#8d6f19] rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm"
                      >
                        মেম্বারশিপ কার্ড দেখুন
                      </Link>
                    </div>
                  )}

                  {/* CTA Card */}
                  <div className="bg-primary rounded-2xl p-6 text-center">
                    <h3 className="text-lg font-bold text-white mb-2">আগ্রহী?</h3>
                    <p className="text-sm text-teal-200 mb-6">
                      এই প্রকল্প সম্পর্কে বিস্তারিত জানতে আজই যোগাযোগ করুন।
                    </p>
                    <div className="space-y-3">
                      <a
                        href="tel:+8801629556677"
                        className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-white text-primary rounded-xl font-semibold text-sm hover:bg-gray-50 transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        ফোন করুন
                      </a>
                      <a
                        href="https://wa.me/+8801629556677"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#25D366] text-white rounded-xl font-semibold text-sm hover:bg-[#1da851] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
