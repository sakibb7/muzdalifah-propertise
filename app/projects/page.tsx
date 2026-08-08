import type { Metadata } from 'next';
import SectionHeading from '@/components/SectionHeading';
import ProjectCard from '@/components/ProjectCard';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { projects } from '@/lib/data';

export const metadata: Metadata = {
  title: 'আমাদের প্রকল্পসমূহ',
  description: 'মুজদালিফাহ প্রপার্টিজের চলমান ও আসন্ন আবাসিক ও বাণিজ্যিক প্রকল্পসমূহ দেখুন।',
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-primary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              আমাদের প্রকল্পসমূহ
            </h1>
            <p className="text-teal-200 max-w-xl mx-auto">
              মুজদালিফাহ প্রপার্টিজের সকল চলমান ও আসন্ন প্রকল্প এক নজরে দেখুন।
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-bg-section">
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
        </div>
      </section>
    </>
  );
}
