import { Head } from '@inertiajs/react';
import {
    Calendar,
    Camera,
    ChevronLeft,
    ChevronRight,
    Film,
    MapPin,
    Maximize2,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PhotoPlaceholder } from '@/components/campaign/photo-placeholder';
import {
    GALLERY_CATEGORIES,
    GALLERY_ITEMS,
    type GalleryCategorySlug,
} from '@/data/campaign';
import { cn } from '@/lib/utils';

export default function Gallery() {
    const initialCategory = (): GalleryCategorySlug | 'all' => {
        if (typeof window === 'undefined') {
            return 'all';
        }
        const param = new URLSearchParams(window.location.search).get(
            'category',
        );
        const match = GALLERY_CATEGORIES.find((cat) => cat.slug === param);
        return match ? match.slug : 'all';
    };

    const [activeCategory, setActiveCategory] = useState<
        GalleryCategorySlug | 'all'
    >(initialCategory);
    const [mediaFilter, setMediaFilter] = useState<'all' | 'photo' | 'video'>(
        'all',
    );
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const filteredItems = GALLERY_ITEMS.filter((item) => {
        const matchesCategory =
            activeCategory === 'all' || item.category === activeCategory;
        const matchesType = mediaFilter === 'all' || item.type === mediaFilter;
        return matchesCategory && matchesType;
    });

    const activeItem =
        selectedIndex !== null ? (filteredItems[selectedIndex] ?? null) : null;

    const closeViewer = () => setSelectedIndex(null);
    const showNext = () => {
        if (selectedIndex === null || filteredItems.length === 0) {
            return;
        }
        setSelectedIndex((selectedIndex + 1) % filteredItems.length);
    };
    const showPrev = () => {
        if (selectedIndex === null || filteredItems.length === 0) {
            return;
        }
        setSelectedIndex(
            (selectedIndex - 1 + filteredItems.length) % filteredItems.length,
        );
    };

    useEffect(() => {
        if (selectedIndex === null) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setSelectedIndex(null);
            } else if (event.key === 'ArrowRight') {
                setSelectedIndex((prev) =>
                    prev === null || filteredItems.length === 0
                        ? null
                        : (prev + 1) % filteredItems.length,
                );
            } else if (event.key === 'ArrowLeft') {
                setSelectedIndex((prev) =>
                    prev === null || filteredItems.length === 0
                        ? null
                        : (prev - 1 + filteredItems.length) %
                          filteredItems.length,
                );
            }
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedIndex, filteredItems.length]);

    return (
        <>
            <Head title="Gallery" />

            {/* Header & Filters */}
            <section className="bg-campaign-pattern bg-brand-navy py-14 text-white sm:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <span className="inline-flex items-center rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold tracking-wider uppercase">
                        Photos & Videos
                    </span>
                    <h1 className="mt-4 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">
                        Campaign Gallery
                    </h1>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-100">
                        Filter by community work category or media type. Tap any
                        item to open the full-screen viewer. Only real photos
                        and videos provided by the campaign will appear here.
                    </p>

                    <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        {/* Category pills */}
                        <div
                            className="flex flex-wrap gap-2"
                            role="tablist"
                            aria-label="Filter gallery by category"
                        >
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeCategory === 'all'}
                                onClick={() => {
                                    setActiveCategory('all');
                                    setSelectedIndex(null);
                                }}
                                className={cn(
                                    'min-h-10 rounded-full px-4 py-2 text-sm font-bold transition',
                                    activeCategory === 'all'
                                        ? 'bg-brand-orange text-white'
                                        : 'border border-white/25 bg-white/10 text-white hover:bg-white/20',
                                )}
                            >
                                All Categories
                            </button>
                            {GALLERY_CATEGORIES.map((cat) => (
                                <button
                                    key={cat.slug}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeCategory === cat.slug}
                                    onClick={() => {
                                        setActiveCategory(cat.slug);
                                        setSelectedIndex(null);
                                    }}
                                    className={cn(
                                        'min-h-10 rounded-full px-4 py-2 text-sm font-bold transition',
                                        activeCategory === cat.slug
                                            ? 'bg-brand-orange text-white'
                                            : 'border border-white/25 bg-white/10 text-white hover:bg-white/20',
                                    )}
                                >
                                    {cat.shortLabel}
                                </button>
                            ))}
                        </div>

                        {/* Photo / Video switcher */}
                        <div className="inline-flex w-fit rounded-full border border-white/25 bg-white/10 p-1">
                            {(
                                [
                                    { id: 'all', label: 'All' },
                                    { id: 'photo', label: 'Photos' },
                                    { id: 'video', label: 'Videos' },
                                ] as const
                            ).map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => {
                                        setMediaFilter(tab.id);
                                        setSelectedIndex(null);
                                    }}
                                    className={cn(
                                        'min-h-9 rounded-full px-4 text-xs font-bold transition',
                                        mediaFilter === tab.id
                                            ? 'bg-white text-brand-navy'
                                            : 'text-white hover:text-orange-200',
                                    )}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid */}
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                {filteredItems.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-border bg-brand-sky/50 p-12 text-center">
                        <p className="text-lg font-bold text-brand-navy">
                            No media items match this filter yet.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveCategory('all');
                                setMediaFilter('all');
                            }}
                            className="mt-4 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-white"
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredItems.map((item, idx) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setSelectedIndex(idx)}
                                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-brand-orange hover:shadow-lg focus:ring-2 focus:ring-brand-orange focus:outline-none"
                            >
                                <div className="relative">
                                    <PhotoPlaceholder
                                        src={item.thumbnailSrc ?? item.mediaSrc}
                                        alt={item.title}
                                        label={item.placeholderLabel}
                                        hint={item.placeholderHint}
                                        kind={item.type}
                                        tone={
                                            item.type === 'video'
                                                ? 'navy'
                                                : 'light'
                                        }
                                        aspectClassName="aspect-[16/10]"
                                        imageClassName={
                                            item.imagePosition ??
                                            'object-center'
                                        }
                                    />
                                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-brand-navy/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                                        {item.type === 'video' ? (
                                            <Film className="size-3 text-brand-orange" />
                                        ) : (
                                            <Camera className="size-3 text-brand-orange" />
                                        )}
                                        {item.type === 'video'
                                            ? 'Video'
                                            : 'Photo'}
                                    </span>
                                    <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-white/90 text-brand-navy opacity-0 shadow transition group-hover:opacity-100">
                                        <Maximize2 className="size-4" />
                                    </span>
                                </div>
                                <div className="flex flex-1 flex-col p-5">
                                    <span className="text-[11px] font-bold tracking-wider text-brand-orange-hover uppercase">
                                        {item.categoryLabel}
                                    </span>
                                    <h2 className="mt-1.5 text-lg font-bold text-brand-navy group-hover:text-brand-orange-hover">
                                        {item.title}
                                    </h2>
                                    <p className="mt-1 text-xs text-slate-600">
                                        {item.location} • {item.date}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </section>

            {/* Full-screen Lightbox Viewer */}
            {activeItem && selectedIndex !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={activeItem.title}
                    className="animate-pop-in fixed inset-0 z-50 flex flex-col bg-brand-navy-deep/95 text-white backdrop-blur-sm"
                >
                    <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 sm:px-6">
                        <div className="min-w-0">
                            <p className="text-xs font-bold text-orange-300 uppercase">
                                {activeItem.categoryLabel} • {selectedIndex + 1}{' '}
                                / {filteredItems.length}
                            </p>
                            <h2 className="truncate text-base font-bold sm:text-lg">
                                {activeItem.title}
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={closeViewer}
                            aria-label="Close full-screen viewer"
                            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-orange"
                        >
                            <X className="size-6" />
                        </button>
                    </div>

                    <div className="relative flex flex-1 items-center justify-center p-4 sm:p-8">
                        <button
                            type="button"
                            onClick={showPrev}
                            aria-label="Previous item"
                            className="absolute left-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-brand-orange sm:left-6"
                        >
                            <ChevronLeft className="size-6" />
                        </button>

                        <div className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-brand-navy shadow-2xl">
                            {activeItem.mediaSrc ? (
                                activeItem.type === 'video' ? (
                                    <video
                                        src={activeItem.mediaSrc}
                                        controls
                                        playsInline
                                        preload="metadata"
                                        className="max-h-[65vh] w-full bg-black object-contain"
                                    />
                                ) : (
                                    <img
                                        src={activeItem.mediaSrc}
                                        alt={activeItem.title}
                                        className="max-h-[65vh] w-full object-contain"
                                    />
                                )
                            ) : (
                                <PhotoPlaceholder
                                    src={null}
                                    alt={activeItem.title}
                                    label={activeItem.placeholderLabel}
                                    hint={activeItem.placeholderHint}
                                    kind={activeItem.type}
                                    tone="blue"
                                    aspectClassName="aspect-[16/9]"
                                />
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={showNext}
                            aria-label="Next item"
                            className="absolute right-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-brand-orange sm:right-6"
                        >
                            <ChevronRight className="size-6" />
                        </button>
                    </div>

                    <div className="border-t border-white/15 px-4 py-4 sm:px-6">
                        <div className="mx-auto flex max-w-4xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-blue-100">
                                {activeItem.caption}
                            </p>
                            <div className="flex flex-wrap items-center gap-4 text-xs text-blue-200">
                                <span className="inline-flex items-center gap-1">
                                    <MapPin className="size-3.5 text-brand-orange" />
                                    {activeItem.location}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                    <Calendar className="size-3.5 text-brand-orange" />
                                    {activeItem.date}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
