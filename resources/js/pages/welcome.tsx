import { Head, Link } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowRight,
    Droplets,
    GraduationCap,
    HeartHandshake,
    Landmark,
    Megaphone,
    Rocket,
    Route,
    ShieldCheck,
    Users,
    Waves,
} from 'lucide-react';
import { ElectionCountdown } from '@/components/campaign/election-countdown';
import { HeroSlider } from '@/components/campaign/hero-slider';
import { PhotoPlaceholder } from '@/components/campaign/photo-placeholder';
import { SectionHeading } from '@/components/campaign/section-heading';
import { TestimonialsSection } from '@/components/campaign/testimonials-section';
import {
    AGENDA_ITEMS,
    CAMPAIGN,
    COMMUNITY_WORK_ITEMS,
    type AgendaItem,
} from '@/data/campaign';
import { about, agenda, communityWork, gallery } from '@/routes';
import { create as getInvolvedCreate } from '@/routes/get-involved';
import { create as reportIssueCreate } from '@/routes/report-issue';

const iconMap: Record<
    AgendaItem['icon'],
    React.ComponentType<{ className?: string }>
> = {
    route: Route,
    'graduation-cap': GraduationCap,
    'shield-check': ShieldCheck,
    waves: Waves,
    'heart-handshake': HeartHandshake,
    landmark: Landmark,
    droplets: Droplets,
    rocket: Rocket,
};

export default function Welcome() {
    return (
        <>
            <Head title="Home" />

            {/* Full-width Slogan Photo Slider */}
            <HeroSlider />

            {/* Countdown to 10 August 2027 */}
            <ElectionCountdown />

            {/* Short Introduction */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
                <div className="grid items-center gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <PhotoPlaceholder
                            src={CAMPAIGN.portraitPhoto.src}
                            alt={CAMPAIGN.portraitPhoto.alt}
                            label="Candidate Portrait Photo"
                            hint="[Upload portrait photo of Hon. Victor Kanyari — recommended 900×1000 WebP]"
                            tone="navy"
                            aspectClassName="aspect-[2/3]"
                            imageClassName="object-top"
                            priority
                            className="mx-auto max-w-sm rounded-3xl shadow-xl lg:max-w-none"
                        />
                    </div>
                    <div className="lg:col-span-7">
                        <SectionHeading
                            eyebrow="Meet the Aspirant"
                            title={CAMPAIGN.candidateName}
                            description={CAMPAIGN.office}
                        />
                        <blockquote className="mt-6 rounded-2xl border-l-4 border-brand-orange bg-brand-orange-soft/70 p-5 text-lg leading-relaxed font-semibold text-brand-navy sm:text-xl">
                            “{CAMPAIGN.coreMessage}”
                        </blockquote>
                        <p className="mt-5 rounded-2xl border border-dashed border-brand-blue/30 bg-brand-sky/70 p-4 text-sm leading-relaxed text-slate-700">
                            {CAMPAIGN.homeIntroPlaceholder}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                                href={about()}
                                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-blue"
                            >
                                Read About & Vision
                                <ArrowRight className="size-4" />
                            </Link>
                            <Link
                                href={agenda()}
                                className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-brand-navy px-5 py-2.5 text-sm font-bold text-brand-navy transition hover:bg-brand-sky"
                            >
                                Explore Agenda 2027
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Community Work Highlights */}
            <section className="bg-brand-sky py-14 sm:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                        <SectionHeading
                            eyebrow="Community Work"
                            title="Showing Up Across Kasarani"
                            description="Highlights of ongoing community support. Real photos, locations, dates, and verified stories will appear as provided."
                        />
                        <Link
                            href={communityWork()}
                            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-blue"
                        >
                            See All Work
                            <ArrowRight className="size-4" />
                        </Link>
                    </div>

                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {COMMUNITY_WORK_ITEMS.map((item) => (
                            <Link
                                key={item.id}
                                href={`${communityWork().url}?category=${item.category}`}
                                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <PhotoPlaceholder
                                    src={item.photos[0]?.src ?? null}
                                    alt={item.photos[0]?.alt ?? item.title}
                                    label={
                                        item.photos[0]?.placeholderLabel ??
                                        item.title
                                    }
                                    tone="light"
                                    aspectClassName="aspect-[4/3]"
                                />
                                <div className="flex flex-1 flex-col p-5">
                                    <span className="inline-flex w-fit items-center rounded-full bg-brand-orange-soft px-2.5 py-1 text-[11px] font-bold text-brand-orange-hover">
                                        {item.categoryLabel}
                                    </span>
                                    <h3 className="mt-3 text-lg leading-snug font-bold text-brand-navy group-hover:text-brand-orange-hover">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-xs text-slate-600">
                                        {item.location} • {item.date}
                                    </p>
                                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold text-brand-blue">
                                        View story
                                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-8 text-center">
                        <Link
                            href={gallery()}
                            className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-brand-blue bg-white px-5 py-2.5 text-sm font-bold text-brand-navy transition hover:bg-brand-navy hover:text-white"
                        >
                            Browse Photo & Video Gallery
                            <ArrowRight className="size-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Agenda 2027 Preview */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
                <SectionHeading
                    eyebrow="Agenda 2027"
                    title="Eight Priorities for Kasarani"
                    description="Starting with Kasarani–Mwiki roads, schools with cabros including Chokaa, security in Chieko areas, drainage, and supporting Gitwamba people."
                    align="center"
                />

                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {AGENDA_ITEMS.map((item) => {
                        const Icon = iconMap[item.icon];
                        return (
                            <Link
                                key={item.id}
                                href={`${agenda().url}#${item.id}`}
                                className="group rounded-3xl border border-border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-orange hover:shadow-md"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-navy text-white transition group-hover:bg-brand-orange">
                                        <Icon className="size-6" />
                                    </span>
                                    <span className="text-2xl font-bold text-slate-300 group-hover:text-brand-orange/70">
                                        {item.number}
                                    </span>
                                </div>
                                <h3 className="mt-4 text-lg leading-snug font-bold text-brand-navy">
                                    {item.title}
                                </h3>
                                <p className="mt-1.5 text-xs font-semibold tracking-wide text-brand-orange-hover uppercase">
                                    {item.focusArea}
                                </p>
                                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                    {item.commitment}
                                </p>
                            </Link>
                        );
                    })}

                    <Link
                        href={reportIssueCreate()}
                        className="flex flex-col justify-between rounded-3xl bg-brand-orange p-6 text-white shadow-md transition hover:-translate-y-1 hover:bg-brand-orange-hover"
                    >
                        <div>
                            <span className="flex size-12 items-center justify-center rounded-2xl bg-white/20">
                                <AlertCircle className="size-6" />
                            </span>
                            <h3 className="mt-4 text-xl font-bold">
                                Speak Up for Your Neighbourhood
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-orange-50">
                                Submit an issue report privately to the campaign
                                team and get a tracking reference number.
                            </p>
                        </div>
                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                            Report an Issue
                            <ArrowRight className="size-4" />
                        </span>
                    </Link>
                </div>
            </section>

            {/* Testimonials of People Helped */}
            <div className="bg-brand-sky/70">
                <TestimonialsSection compact />
                <div className="pb-14 text-center sm:pb-16">
                    <Link
                        href={`${communityWork().url}#testimonials`}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-brand-navy bg-white px-5 py-2.5 text-sm font-bold text-brand-navy transition hover:bg-brand-navy hover:text-white"
                    >
                        Read All Testimonial Drafts
                        <ArrowRight className="size-4" />
                    </Link>
                </div>
            </div>

            {/* March Nominations & Join Banner */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="bg-campaign-pattern overflow-hidden rounded-3xl bg-brand-navy p-7 text-white shadow-xl sm:p-10">
                    <div className="grid items-center gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                            <span className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold tracking-wider uppercase">
                                <Megaphone className="size-3.5" />
                                {CAMPAIGN.nominations.heading}
                            </span>
                            <h2 className="mt-4 text-2xl leading-tight font-bold sm:text-3xl">
                                {CAMPAIGN.nominations.callToAction}
                            </h2>
                            <p className="mt-3 text-sm text-orange-200">
                                Details to confirm:{' '}
                                <strong className="font-bold text-white">
                                    {CAMPAIGN.nominations.detailsPlaceholder}
                                </strong>
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
                            <Link
                                href={getInvolvedCreate()}
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-bold text-white shadow transition hover:bg-brand-orange-hover"
                            >
                                <Users className="size-4" />
                                Join the Movement
                            </Link>
                            <Link
                                href={communityWork()}
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                            >
                                <HeartHandshake className="size-4" />
                                See Our Work
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
