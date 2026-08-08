'use client';
import whatsapp from "@/public/whatsapp.png"
import { MessageCircle, Phone } from 'lucide-react';
import Image from "next/image";
import Link from "next/link";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <Link
        href="tel:+8801629556677"
        className="size-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-hover hover:scale-110 transition-all duration-200"
        aria-label="ফোন করুন"
      >
        <Phone className="size-5 lg:size-6" />
      </Link>
      <Link
        href="https://wa.me/+8801629556677"
        target="_blank"
        rel="noopener noreferrer"
        className="size-10 lg:size-12"
        aria-label="WhatsApp"
      >
        <Image src={whatsapp} alt="WhatsApp" className="h-full w-full" />
      </Link>
    </div>
  );
}
