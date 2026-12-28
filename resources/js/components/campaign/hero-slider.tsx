import { Link } from '@inertiajs/react';
import {
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    HeartHandshake,
    Pause,
    Play,
    Users,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '@/data/campaign';
import { cn } from '@/lib/utils';
import { communityWork } from '@/routes';
import { create as getInvolvedCreate } from '@/routes/get-involved';
import { create as reportIssueCreate } from '@/routes/report-issue';

export function HeroSlider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const touchStartX = useRef<number | null>(null);

    const total = HERO_SLIDES.length;
    const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
    const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

    useEffect(() => {
        if (isPaused) {
            return;
        }

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        if (prefersReducedMotion) {
            return;
        }

        const timer = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % total);
        }, 6500);

        return () => window.clearInterval(timer);
    }, [isPaused, total]);

    const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
    };

    const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
        if (touchStartX.current === null) {
            return;
        }

        const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = touchStartX.current - endX;

        if (Math.abs(delta) > 45) {
            if (delta > 0) {
                goNext();
            } else {
                goPrev();
            }
        }

        touchStartX.current = null;
    };

    const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

    return (
        <section
            aria-roledescription="carousel"
            aria-label="Campaign highlights"
            className="relative w-full overflow-hidden bg-brand-navy text-white"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            {/* Background layers */}
            {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                const bgTone =
                    slide.tone === 'orange'
                        ? 'from-[#0B2545] via-[#134074] to-[#9A3412]'
                        : slide.tone === 'blue'
                          ? 'from-[#07192F] via-[#134074] to-[#0B2545]'
                          : 'from-[#07192F] via-[#0B2545] to-[#134074]';

                return (
                    <div
                        key={slide.id}
                        aria-hidden={!isActive}
                        className={cn(
                            'absolute inset-0 transition-opacity duration-500',
                            isActive
                                ? 'opacity-100'
                                : 'pointer-events-none opacity-0',
                        )}
                    >
                        {slide.imageSrc ? (
                            <img
                                src={slide.imageSrc}
                                alt={slide.imageAlt}
                                loading={index === 0 ? 'eager' : 'lazy'}
                                decoding="async"
                                className={cn(
                                    'size-full object-cover',
                                    slide.imagePosition ?? 'object-center',
                                )}
                            />
                        ) : (
                            <div
                                className={cn(
                                    'bg-campaign-pattern size-full bg-gradient-to-br',
                                    bgTone,
                                )}
                            />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep/90 via-brand-navy-deep/45 to-brand-navy-deep/20" />
                        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-deep/75 via-brand-navy-deep/30 to-transparent" />
                    </div>
                );
            })}

            {/* Content container */}
            <div className="relative mx-auto flex min-h-[480px] max-w-6xl flex-col justify-between px-4 pt-12 pb-16 sm:min-h-[540px] sm:px-6 sm:pt-16 sm:pb-20 lg:min-h-[590px] lg:px-8">
                {/* Top badge + placeholder tag */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-3.5 py-1.5 text-xs font-bold tracking-wider text-white uppercase shadow-sm">
                        {activeSlide.eyebrow}
                    </span>

                    {!activeSlide.imageSrc && (
                        <span className="rounded-full border border-white/25 bg-black/25 px-3 py-1 text-[11px] font-medium text-blue-100 backdrop-blur-sm">
                            {activeSlide.placeholderLabel}:{' '}
                            {activeSlide.placeholderHint}
                        </span>
                    )}
                </div>

                {/* Main slogan + CTAs */}
                <div
                    key={activeSlide.id}
                    className="animate-fade-up my-8 max-w-3xl"
                >
                    <h1 className="text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {activeSlide.slogan}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
                        {activeSlide.subtext}
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <Link
                            href={reportIssueCreate()}
                            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-brand-orange-hover active:scale-[0.98]"
                        >
                            <AlertCircle className="size-4" />
                            Report an Issue
                        </Link>
                        <Link
                            href={communityWork()}
                            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-navy shadow-lg transition hover:bg-brand-sky active:scale-[0.98]"
                        >
                            <HeartHandshake className="size-4" />
                            See Our Work
                        </Link>
                        <Link
                            href={getInvolvedCreate()}
                            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/70 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/20 active:scale-[0.98]"
                        >
                            <Users className="size-4" />
                            Join the Movement
                        </Link>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between gap-4">
                    <div
                        className="flex items-center gap-2"
                        role="tablist"
                        aria-label="Slide selector"
                    >
                        {HERO_SLIDES.map((slide, index) => (
                            <button
                                key={slide.id}
                                type="button"
                                role="tab"
                                aria-selected={index === activeIndex}
                                aria-label={`Show slide ${index + 1}: ${slide.slogan}`}
                                onClick={() => setActiveIndex(index)}
                                className={cn(
                                    'h-2.5 rounded-full transition-all',
                                    index === activeIndex
                                        ? 'w-9 bg-brand-orange'
                                        : 'w-2.5 bg-white/45 hover:bg-white/75',
                                )}
                            />
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setIsPaused((prev) => !prev)}
                            aria-label={
                                isPaused
                                    ? 'Resume slideshow'
                                    : 'Pause slideshow'
                            }
                            className="flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
                        >
                            {isPaused ? (
                                <Play className="size-4" />
                            ) : (
                                <Pause className="size-4" />
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={goPrev}
                            aria-label="Previous slide"
                            className="flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
                        >
                            <ChevronLeft className="size-5" />
                        </button>
                        <button
                            type="button"
                            onClick={goNext}
                            aria-label="Next slide"
                            className="flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
                        >
                            <ChevronRight className="size-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
