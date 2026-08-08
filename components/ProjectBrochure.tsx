"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { X, ZoomIn } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface ProjectBrochureProps {
  brochure: {
    previewImage: string | StaticImageData;
    largeImage: string | StaticImageData;
  };
}

export default function ProjectBrochure({ brochure }: ProjectBrochureProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        className="relative rounded-2xl overflow-hidden cursor-pointer group border border-border bg-white shadow-sm hover:shadow-md transition-shadow"
        onClick={() => setIsOpen(true)}
      >
        <div className="relative aspect-[1/1.414] w-full">
          <Image
            src={brochure.previewImage}
            alt="Project Brochure Preview"
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white transform scale-90 group-hover:scale-100 transition-transform duration-300">
              <ZoomIn className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-6"
            onClick={() => setIsOpen(false)}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-2 z-[101]"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-dvw max-h-[90vh] rounded-xl overflow-hidden shadow-2xl flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[90vh]">
                <Image
                  src={brochure.largeImage}
                  alt="Project Brochure Full"
                  fill
                  className="object-contain"
                  quality={100}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
