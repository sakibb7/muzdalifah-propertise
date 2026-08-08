import Link from 'next/link';
import Image from 'next/image';
import { MapPin, ArrowRight } from 'lucide-react';
import type { Project } from '@/lib/types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-60 sm:h-72 overflow-hidden">
        <Image
          src={project.coverImage}
          alt={project.nameBn}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Status Badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary text-white">
            {project.status}
          </span>
        </div>
        {/* Type Badge */}
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-text backdrop-blur-sm">
            {project.type}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-text mb-2 group-hover:text-primary transition-colors">
          {project.nameBn}
        </h3>
        <div className="flex items-center gap-1.5 text-text-secondary mb-3">
          <MapPin className="w-4 h-4 shrink-0" />
          <span className="text-sm">{project.locationBn}</span>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-2">
          {project.shortDescription}
        </p>
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          বিস্তারিত দেখুন
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
