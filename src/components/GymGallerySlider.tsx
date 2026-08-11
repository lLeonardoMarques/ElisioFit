import React, { useState, useEffect } from 'react';
import { GYM_IMAGES } from '../data/gymImages';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const GymGallerySlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const images = GYM_IMAGES;
  const totalCount = images.length;

  useEffect(() => {
    if (!isPlaying || isFullscreen) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalCount);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlaying, isFullscreen, totalCount]);

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % totalCount);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + totalCount) % totalCount);
  };

  const activeImage = images[currentIndex];

  return (
    <div id="estrutura-galeria" className="w-full relative">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-2">
            <span className="w-2 h-8 bg-red-600 rounded-full inline-block"></span>
            Estrutura ElisioFitness
          </h2>
          <p className="text-sm opacity-70 mt-1">
            Conheça cada ambiente do nosso complexo fitness em alta definição.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-lg bg-zinc-200 dark:bg-zinc-800 hover:bg-red-600 hover:text-white transition-colors text-xs flex items-center gap-1 font-semibold"
            title={isPlaying ? 'Pausar Carrossel' : 'Iniciar Carrossel'}
          >
            {isPlaying ? <Pause className="w-4 h-4 text-red-600 dark:text-red-500 hover:text-white" /> : <Play className="w-4 h-4 text-red-600 dark:text-red-500 hover:text-white" />}
            <span className="hidden sm:inline">{isPlaying ? 'Pausar' : 'Auto'}</span>
          </button>
        </div>
      </div>

      {/* Main Hero Slider Frame */}
      <div className="relative w-full h-[360px] md:h-[480px] lg:h-[540px] rounded-2xl overflow-hidden shadow-2xl bg-zinc-900 border border-zinc-200 dark:border-zinc-800 group">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage.id}
            src={activeImage.url}
            alt={activeImage.title}
            initial={{ opacity: 0.3, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full object-cover select-none cursor-pointer"
            onClick={() => setIsFullscreen(true)}
          />
        </AnimatePresence>

        {/* Gradient overlays for cinematic effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center backdrop-blur-md transition-all shadow-lg hover:scale-110 opacity-90 group-hover:opacity-100 z-20"
          aria-label="Imagem Anterior"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center backdrop-blur-md transition-all shadow-lg hover:scale-110 opacity-90 group-hover:opacity-100 z-20"
          aria-label="Próxima Imagem"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Replicated Exact Camera Badge Counter from Prompt */}
        <div className="absolute bottom-4 left-4 z-30 flex items-center gap-2 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-white shadow-xl">
          <Camera className="w-4 h-4 text-red-500 animate-pulse" />
          <span className="text-xs md:text-sm font-bold tracking-wider">
            {currentIndex + 1}/{totalCount}
          </span>
          <span className="text-xs text-zinc-300 hidden sm:inline border-l border-zinc-700 pl-2">
            Fotos da Estrutura
          </span>
        </div>

        {/* Expand Fullscreen Button */}
        <button
          onClick={() => setIsFullscreen(true)}
          className="absolute top-4 right-4 z-30 bg-black/60 hover:bg-red-600 text-white p-2.5 rounded-lg backdrop-blur-md transition-all flex items-center gap-1.5 text-xs font-medium shadow-lg"
        >
          <Maximize2 className="w-4 h-4" />
          <span className="hidden sm:inline">Ampliar</span>
        </button>

        {/* Image Caption and Description */}
        <div className="absolute bottom-4 right-4 left-24 sm:left-36 pointer-events-none z-20 text-right sm:text-left sm:right-auto sm:max-w-md">
          <p className="text-white font-bold text-sm sm:text-lg drop-shadow-md line-clamp-1">
            {activeImage.title}
          </p>
          <p className="text-zinc-300 text-xs sm:text-sm line-clamp-1 drop-shadow hidden sm:block">
            {activeImage.description}
          </p>
        </div>
      </div>

      {/* Thumbnails Navigation Strip */}
      <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar scroll-smooth">
        {images.map((img, idx) => (
          <button
            key={img.id}
            onClick={() => setCurrentIndex(idx)}
            className={`relative shrink-0 w-20 h-14 md:w-24 md:h-16 rounded-lg overflow-hidden border-2 transition-all ${
              idx === currentIndex
                ? 'border-red-600 scale-105 shadow-md ring-2 ring-red-500/50'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/20"></div>
            <span className="absolute bottom-0.5 right-1 text-[10px] text-white bg-black/80 px-1 rounded font-bold">
              #{idx + 1}
            </span>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 md:p-8"
            onClick={() => setIsFullscreen(false)}
          >
            {/* Header */}
            <div className="flex items-center justify-between text-white z-10" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-3">
                <Camera className="w-6 h-6 text-red-500" />
                <div>
                  <h3 className="font-bold text-lg">{activeImage.title}</h3>
                  <p className="text-xs text-zinc-400">
                    Foto {currentIndex + 1} de {totalCount} • ElisioFitness
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsFullscreen(false)}
                className="p-2 rounded-full bg-zinc-800 hover:bg-red-600 text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Center Main View */}
            <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <motion.img
                key={`full-${activeImage.id}`}
                src={activeImage.url}
                alt={activeImage.title}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="max-h-[80vh] max-w-full object-contain rounded-xl shadow-2xl border border-zinc-800"
              />

              <button
                onClick={handlePrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/70 hover:bg-red-600 text-white flex items-center justify-center transition-all"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/70 hover:bg-red-600 text-white flex items-center justify-center transition-all"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>

            {/* Caption & Thumbnails */}
            <div className="text-center text-zinc-300 text-sm z-10 max-w-2xl mx-auto" onClick={(e) => e.stopPropagation()}>
              <p className="mb-4">{activeImage.description}</p>
              <div className="flex justify-center gap-1.5 overflow-x-auto py-1">
                {images.map((img, idx) => (
                  <button
                    key={img.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-12 h-8 rounded overflow-hidden border ${
                      idx === currentIndex ? 'border-red-500 ring-2 ring-red-500/50' : 'border-zinc-700 opacity-40'
                    }`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
