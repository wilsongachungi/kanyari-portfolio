import { Head, Link } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowRight,
    Calendar,
    Images,
    MapPin,
} from 'lucide-react';
import { useState } from 'react';
import { PhotoPlaceholder } from '@/components/campaign/photo-placeholder';
import { TestimonialsSection } from '@/components/campaign/testimonials-section';
import {
    COMMUNITY_CATEGORIES,
    COMMUNITY_WORK_ITEMS,
    type CommunityCategorySlug,
} from '@/data/campaign';
import { cn } from '@/lib/utils';
import { gallery } from '@/routes';
import { create as reportIssueCreate } from '@/routes/report-issue';

export default function CommunityWork() {
    const initialCategory = (): CommunityCategorySlug | 'all' => {
        if (typeof window === 'undefined') {
            return 'all';
        }
        const param = new URLSearchParams(window.location.search).get(
            'category',
        );
        const match = COMMUNITY_CATEGORIES.find((cat) => cat.slug === param);
        return match ? match.slug : 'all';
    };

    const [activeCategory, setActiveCategory] = useState<
        CommunityCategorySlug | 'all'
    >(initialCategory);

    const visibleItems =
        activeCategory === 'all'
            ? COMMUNITY_WORK_ITEMS
            : COMMUNITY_WORK_ITEMS.filter(
                  (item) => item.category === activeCategory,
              );

    return (
        <>
            <Head title="Community Work" />

            <section className="bg-campaign-pattern bg-brand-navy py-14 text-white sm:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <span className="inline-flex items-center rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold tracking-wider uppercase">
                        Community Work
                    </span>
                    <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">
                        Our Communities Deserve Better
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
                        Browse community outreach across four areas. Real
                        photos, exact locations, dates, and short stories can be
                        added directly as they are confirmed.
                    </p>

                    {/* Category filter pills */}
                    <div
                        className="mt-8 flex flex-wrap gap-2"
                        role="tablist"
                        aria-label="Filter community work by category"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeCategory === 'all'}
                            onClick={() => setActiveCategory('all')}
                            className={cn(
                                'min-h-10 rounded-full px-4 py-2 text-sm font-bold transition',
                                activeCategory === 'all'
                                    ? 'bg-brand-orange text-white shadow'
                                    : 'border border-white/25 bg-white/10 text-white hover:bg-white/20',
                            )}
                        >
                            All Work ({COMMUNITY_WORK_ITEMS.length})
                        </button>
                        {COMMUNITY_CATEGORIES.map((category) => (
                            <button
                                key={category.slug}
                                type="button"
                                role="tab"
                                aria-selected={activeCategory === category.slug}
                                onClick={() => setActiveCategory(category.slug)}
                                className={cn(
                                    'min-h-10 rounded-full px-4 py-2 text-sm font-bold transition',
                                    activeCategory === category.slug
                                        ? 'bg-brand-orange text-white shadow'
                                        : 'border border-white/25 bg-white/10 text-white hover:bg-white/20',
                                )}
                            >
                                {category.shortLabel}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stories */}
            <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                {visibleItems.map((item) => (
                    <article
                        key={item.id}
                        className="overflow-hidden rounded-3xl border border-border bg-white shadow-sm"
                    >
                        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12">
                                                        <div className="lg:col-span-7">
                                {item.photos.slice(0, 1).map((photo) => (
                                    <PhotoPlaceholder
                                        key={photo.id}
                                        src={photo.src}
                                        alt={photo.alt}
                                        label={photo.placeholderLabel}
                                        tone="navy"
                                        aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-96"
                                        imageClassName="absolute inset-0 object-center"
                                        className="rounded-2xl"
                                    />
                                ))}
                            </div>

                            <div className="flex flex-col justify-center lg:col-span-5">
                                <span className="inline-flex w-fit items-center rounded-full bg-brand-orange-soft px-3 py-1 text-xs font-bold text-brand-orange-hover">
                                    {item.categoryLabel}
                                </span>
                                <h2 className="mt-3 text-2xl leading-tight font-bold text-brand-navy">
                                    {item.title}
                                </h2>

                                <div className="mt-4 space-y-2 text-sm text-slate-700">
                                    <p className="flex items-center gap-2">
                                        <MapPin className="size-4 shrink-0 text-brand-orange-hover" />
                                        <span>
                                            <strong>Location:</strong>{' '}
                                            {item.location}
                                        </span>
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <Calendar className="size-4 shrink-0 text-brand-orange-hover" />
                                        <span>
                                            <strong>Date:</strong> {item.date}
                                        </span>
                                    </p>
                                </div>

                                <div className="mt-5 rounded-2xl border border-dashed border-brand-blue/35 bg-brand-sky/70 p-4">
                                    <p className="text-xs font-bold tracking-wider text-brand-navy uppercase">
                                        Short Story
                                    </p>
                                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                                        {item.shortStory}
                                    </p>
                                </div>

                                <div className="mt-6 flex flex-wrap gap-3">
                                    <Link
                                        href={`${gallery().url}?category=${item.category}`}
                                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-blue"
                                    >
                                        <Images className="size-4" />
                                        View Photos & Videos
                                    </Link>
                                    <Link
                                        href={reportIssueCreate()}
                                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-brand-navy transition hover:bg-brand-sky"
                                    >
                                        <AlertCircle className="size-4 text-brand-orange-hover" />
                                        Share a Need
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </section>

            {/* Full Testimonials Section */}
            <div id="testimonials" className="scroll-mt-20 bg-brand-sky/70">
                <TestimonialsSection />
            </div>
        </>
    );
}
