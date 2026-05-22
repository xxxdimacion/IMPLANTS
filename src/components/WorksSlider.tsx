import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function WorksSlider() {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [zoomPhotoUrl, setZoomPhotoUrl] = useState<string | null>(null);

  const worksPhotos = [
    { url: "https://i.ibb.co/d40XbZmW/IMG-4257.jpg", caption: "Реабилитация и эстетика улыбки - до и после" },
    { url: "https://i.ibb.co/k2Kvwcjy/IMG-4258.jpg", caption: "Восстановление зубов и жевательной функции" },
    { url: "https://i.ibb.co/GSMPk0k/IMG-4259.jpg", caption: "Комплексная реставрация и имплантация" },
    { url: "https://i.ibb.co/fVDzq5qf/IMG-4260.jpg", caption: "Эстетическое протезирование на имплантах" }
  ];

  const handlePrev = () => {
    setActivePhotoIdx((prev) => (prev - 1 + worksPhotos.length) % worksPhotos.length);
  };

  const handleNext = () => {
    setActivePhotoIdx((prev) => (prev + 1) % worksPhotos.length);
  };

  return (
    <section id="do-posle" className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section title description layout */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest text-[#4cb814] uppercase">результаты преображения</span>
          <h2 className="mt-2 text-3xl sm:text-4.5xl font-extrabold tracking-tight text-gray-900">
            Наши работы <span className="text-[#4cb814]">«до» и «после»</span> имплантации
          </h2>
          <p className="mt-3 text-sm text-gray-500 max-w-2xl mx-auto">
            Реальные клинические примеры восстановления зубов доктором Азнабакиевым. Нажмите на фото, чтобы рассмотреть в высоком качестве.
          </p>
        </div>

        {/* Carousel Slider Card */}
        <div className="relative max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-[#fbfbfb]">
          
          <div className="relative aspect-4/3 overflow-hidden select-none bg-black">
            <AnimatePresence mode="wait">
              <motion.img
                key={activePhotoIdx}
                src={worksPhotos[activePhotoIdx].url}
                alt={worksPhotos[activePhotoIdx].caption}
                className="absolute inset-0 h-full w-full object-contain cursor-pointer"
                onClick={() => setZoomPhotoUrl(worksPhotos[activePhotoIdx].url)}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              />
            </AnimatePresence>

            {/* Hover maximize indicator */}
            <button
              onClick={() => setZoomPhotoUrl(worksPhotos[activePhotoIdx].url)}
              className="absolute top-4 right-4 h-10 w-10 flex items-center justify-center rounded-full bg-black/60 hover:bg-[#4cb814] text-white backdrop-blur-xs transition-colors shadow-md"
              aria-label="Zoom"
            >
              <Maximize2 size={16} />
            </button>
          </div>

          {/* Slider controls footer */}
          <div className="p-5 flex items-center justify-between bg-white border-t border-gray-100">
            <div className="space-y-0.5 max-w-[70%]">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                Пример {activePhotoIdx + 1} из {worksPhotos.length}
              </span>
              <p className="text-sm font-semibold text-gray-800 line-clamp-1">
                {worksPhotos[activePhotoIdx].caption}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="h-10 w-10 flex items-center justify-center rounded-full bg-[#daffc7] hover:bg-[#4cb814] text-[#4cb814] hover:text-white transition-all cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={handleNext}
                className="h-10 w-10 flex items-center justify-center rounded-full bg-[#daffc7] hover:bg-[#4cb814] text-[#4cb814] hover:text-white transition-all cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Lightbox popover zoomed Image */}
      <AnimatePresence>
        {zoomPhotoUrl && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomPhotoUrl(null)}
              className="fixed inset-0 bg-black/95 backdrop-blur-xs"
            />
            
            <button
              onClick={() => setZoomPhotoUrl(null)}
              className="absolute top-6 right-6 h-12 w-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#4cb814] text-white transition-colors z-10"
              aria-label="Close zoom"
            >
              <X size={24} />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-5xl max-h-[85vh] overflow-hidden"
            >
              <img
                src={zoomPhotoUrl}
                alt="Clinic Work Zoom"
                className="max-w-full max-h-[80vh] object-contain rounded-lg border border-white/10 shadow-2xl"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
