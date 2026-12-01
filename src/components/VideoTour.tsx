import React, { useCallback, useEffect, useRef, useState } from 'react';

export type TourVideo = {
    src: string;
    poster: string;
    title: string;
    tag?: string;
};

type VideoTourProps = {
    title: string;
    description?: string;
    videos: TourVideo[];
    background?: string;
};

const Arrow = ({ dir }: { dir: 'left' | 'right' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
        <path d={dir === 'left' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
    </svg>
);

// Janela que abre o vídeo no tamanho original (vertical)
function VideoModal({
    videos,
    index,
    onClose,
    onChange,
}: {
    videos: TourVideo[];
    index: number;
    onClose: () => void;
    onChange: (i: number) => void;
}) {
    const video = videos[index];
    const prev = useCallback(() => onChange((index - 1 + videos.length) % videos.length), [index, videos.length, onChange]);
    const next = useCallback(() => onChange((index + 1) % videos.length), [index, videos.length, onChange]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
        };
        document.addEventListener('keydown', onKey);
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = overflow;
        };
    }, [onClose, prev, next]);

    return (
        <div
            className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={video.title}
        >
            <div className="relative flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
                <video
                    key={video.src}
                    src={video.src}
                    poster={video.poster}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[82vh] max-w-[92vw] w-auto rounded-2xl bg-black shadow-2xl"
                />
                <div className="mt-3 text-center text-white">
                    {video.tag && <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/70 mr-2">{video.tag}</span>}
                    <span className="font-bold">{video.title}</span>
                    <span className="ml-2 text-white/50 text-sm">
                        {index + 1}/{videos.length}
                    </span>
                </div>

                {videos.length > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={prev}
                            className="absolute left-2 md:-left-16 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center shadow-lg"
                            aria-label="Vídeo anterior"
                        >
                            <Arrow dir="left" />
                        </button>
                        <button
                            type="button"
                            onClick={next}
                            className="absolute right-2 md:-right-16 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center shadow-lg"
                            aria-label="Próximo vídeo"
                        >
                            <Arrow dir="right" />
                        </button>
                    </>
                )}
            </div>

            <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white text-2xl leading-none flex items-center justify-center"
                aria-label="Fechar vídeo"
            >
                ×
            </button>
        </div>
    );
}

export default function VideoTour({ title, description, videos, background = 'bg-white' }: VideoTourProps) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(true);

    const updateArrows = useCallback(() => {
        const el = trackRef.current;
        if (!el) return;
        setCanPrev(el.scrollLeft > 4);
        setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    }, []);

    useEffect(() => {
        updateArrows();
        window.addEventListener('resize', updateArrows);
        return () => window.removeEventListener('resize', updateArrows);
    }, [updateArrows]);

    // Avança/volta um card por clique
    const scrollByCard = (dir: 1 | -1) => {
        const el = trackRef.current;
        if (!el) return;
        const card = el.querySelector<HTMLElement>('[data-card]');
        const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
        el.scrollBy({ left: dir * step, behavior: 'smooth' });
    };

    return (
        <section className={`${background} py-16 px-4`}>
            <div className="max-w-5xl mx-auto text-center mb-10">
                <h2
                    className="text-3xl md:text-4xl font-bold text-black mb-3"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    {title}
                </h2>
                {description && <p className="text-gray-600 text-sm max-w-2xl mx-auto">{description}</p>}
            </div>

            <div className="relative max-w-6xl mx-auto">
                <div
                    ref={trackRef}
                    onScroll={updateArrows}
                    className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {videos.map((video, i) => (
                        <button
                            key={video.src}
                            data-card
                            type="button"
                            onClick={() => setOpenIndex(i)}
                            className="group relative flex-shrink-0 w-[78%] sm:w-[45%] lg:w-[calc((100%-40px)/3)] aspect-square rounded-3xl overflow-hidden shadow-lg bg-black snap-start text-left"
                            aria-label={`Assistir vídeo: ${video.title}`}
                        >
                            <img
                                src={video.poster}
                                alt={video.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                                <svg viewBox="0 0 24 24" className="w-7 h-7 ml-1 text-primary" fill="currentColor">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            </span>
                            <div className="absolute bottom-0 left-0 right-0 p-5">
                                {video.tag && (
                                    <span className="block text-[11px] font-bold tracking-[0.15em] uppercase text-white/80 mb-1">
                                        {video.tag}
                                    </span>
                                )}
                                <span className="block text-white font-bold text-lg leading-tight">{video.title}</span>
                            </div>
                        </button>
                    ))}
                </div>

                {canPrev && (
                    <button
                        type="button"
                        onClick={() => scrollByCard(-1)}
                        className="absolute left-0 md:-left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:bg-gray-100 z-10"
                        aria-label="Vídeos anteriores"
                    >
                        <Arrow dir="left" />
                    </button>
                )}
                {canNext && (
                    <button
                        type="button"
                        onClick={() => scrollByCard(1)}
                        className="absolute right-0 md:-right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:bg-gray-100 z-10"
                        aria-label="Próximos vídeos"
                    >
                        <Arrow dir="right" />
                    </button>
                )}
            </div>

            {openIndex !== null && (
                <VideoModal videos={videos} index={openIndex} onClose={() => setOpenIndex(null)} onChange={setOpenIndex} />
            )}
        </section>
    );
}
