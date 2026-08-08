import {
  Building2, Home, MapPin, TrendingUp,
  Shield, Gem, FileCheck, Users, Clock, MapPinned,
} from 'lucide-react';
import type { Service, WhyChooseItem } from '@/lib/types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Home,
  MapPin,
  TrendingUp,
  Shield,
  Gem,
  FileCheck,
  Users,
  Clock,
  MapPinned,
};

interface ServiceCardProps {
  item: Service | WhyChooseItem;
  variant?: 'service' | 'trust';
}

export default function ServiceCard({ item, variant = 'service' }: ServiceCardProps) {
  const Icon = iconMap[item.icon] || Building2;

  return (
    <div className="group bg-white rounded-2xl border border-border p-6 sm:p-8 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${
          variant === 'trust'
            ? 'bg-gold-light text-gold'
            : 'bg-primary-light text-primary'
        } group-hover:scale-110 transition-transform duration-300`}
      >
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-bold text-text mb-2">{item.title}</h3>
      <p className="text-sm text-text-secondary leading-relaxed">
        {item.description}
      </p>
    </div>
  );
}
