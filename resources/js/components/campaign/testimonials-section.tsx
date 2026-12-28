import { MapPin, Quote, User } from 'lucide-react';
import { SectionHeading } from '@/components/campaign/section-heading';
import { TESTIMONIALS } from '@/data/campaign';

export function TestimonialsSection({
    compact = false,
}: {
    compact?: boolean;
}) {
    const items = compact ? TESTIMONIALS.slice(0, 3) : TESTIMONIALS;

    return (
        <section
            aria-label="Testimonials from people helped"
            className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
            <SectionHeading
                eyebrow="Voices From the Community"
                title="Testimonials of People Helped"
                description="Editable testimonial drafts covering community outreach and Gitwamba support. Replace each draft with a real, verified quote and confirm consent before publishing."
                align="center"
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                    <article
                        key={item.id}
                        className="flex flex-col rounded-3xl border border-dashed border-brand-blue/35 bg-white p-6 shadow-sm transition hover:border-brand-orange hover:shadow-md"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center rounded-full bg-brand-orange-soft px-3 py-1 text-[11px] font-bold text-brand-orange-hover">
                                {item.category}
                            </span>
                            {item.isDraft && (
                                <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">
                                    Draft — Edit
                                </span>
                            )}
                        </div>

                        <Quote className="mt-4 size-7 text-brand-orange/75" />
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">
                            {item.quote}
                        </p>

                        <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                            {item.photoSrc ? (
                                <img
                                    src={item.photoSrc}
                                    alt={item.name}
                                    loading="lazy"
                                    decoding="async"
                                    className="size-11 rounded-full object-cover"
                                />
                            ) : (
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-sky text-brand-navy">
                                    <User className="size-5" />
                                </span>
                            )}
                            <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-brand-navy">
                                    {item.name}
                                </p>
                                <p className="flex items-center gap-1 truncate text-xs text-slate-600">
                                    <MapPin className="size-3 shrink-0 text-brand-orange-hover" />
                                    {item.location} • {item.date}
                                </p>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
