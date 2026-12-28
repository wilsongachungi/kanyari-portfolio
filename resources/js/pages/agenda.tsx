import { Head, Link } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowRight,
    CheckSquare,
    Droplets,
    GraduationCap,
    HeartHandshake,
    Landmark,
    Rocket,
    Route,
    ShieldCheck,
    Waves,
} from 'lucide-react';
import { PhotoPlaceholder } from '@/components/campaign/photo-placeholder';
import { AGENDA_ITEMS, type AgendaItem } from '@/data/campaign';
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

export default function Agenda() {
    return (
        <>
            <Head title="Agenda 2027" />

            {/* Header */}
            <section className="bg-campaign-pattern bg-brand-navy py-14 text-white sm:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <span className="inline-flex items-center rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold tracking-wider uppercase">
                        Agenda 2027 • Eight Priorities
                    </span>
                    <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">
                        Kasarani Deserves Attention. Kasarani Deserves
                        Development.
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
                        Each priority below clearly outlines the problem, our
                        commitment, and a “Planned Actions” placeholder section
                        ready for verified campaign plans.
                    </p>

                    {/* Quick Jump Pills */}
                    <nav
                        aria-label="Agenda sections"
                        className="mt-8 flex flex-wrap gap-2"
                    >
                        {AGENDA_ITEMS.map((item) => (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white transition hover:border-brand-orange hover:bg-brand-orange"
                            >
                                <span className="text-orange-300">
                                    {item.number}
                                </span>
                                <span className="truncate">{item.title}</span>
                            </a>
                        ))}
                    </nav>
                </div>
            </section>

            {/* Agenda Pillar Cards */}
            <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                {AGENDA_ITEMS.map((item, index) => {
                    const Icon = iconMap[item.icon];
                    const isEven = index % 2 === 1;

                    return (
                        <article
                            key={item.id}
                            id={item.id}
                            className="scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-white shadow-sm"
                        >
                            <div
                                className={`grid lg:grid-cols-12 ${isEven ? 'lg:flex-row-reverse' : ''}`}
                            >
                                <div
                                    className={`lg:col-span-5 ${isEven ? 'lg:order-2' : ''}`}
                                >
                                    <PhotoPlaceholder
                                        src={item.imageSrc}
                                        alt={item.title}
                                        label={`Agenda ${item.number} Photo`}
                                        hint={item.placeholderLabel}
                                        tone={index % 2 === 0 ? 'navy' : 'blue'}
                                        aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full"
                                    />
                                </div>

                                <div className="p-6 sm:p-8 lg:col-span-7">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-orange text-white shadow-sm">
                                                <Icon className="size-6" />
                                            </span>
                                            <div>
                                                <p className="text-xs font-bold tracking-wider text-brand-orange-hover uppercase">
                                                    Priority {item.number} •{' '}
                                                    {item.focusArea}
                                                </p>
                                                <h2 className="text-2xl leading-tight font-bold text-brand-navy">
                                                    {item.title}
                                                </h2>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">
                                            <h3 className="text-xs font-bold tracking-wider text-slate-700 uppercase">
                                                The Problem
                                            </h3>
                                            <p className="mt-2 text-sm leading-relaxed text-slate-700">
                                                {item.problem}
                                            </p>
                                        </div>
                                        <div className="rounded-2xl border border-brand-orange/30 bg-brand-orange-soft/70 p-4">
                                            <h3 className="text-xs font-bold tracking-wider text-brand-orange-hover uppercase">
                                                His Commitment
                                            </h3>
                                            <p className="mt-2 text-sm leading-relaxed font-medium text-brand-navy">
                                                {item.commitment}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 rounded-2xl border border-dashed border-brand-blue/35 bg-brand-sky/70 p-5">
                                        <div className="flex items-center gap-2">
                                            <CheckSquare className="size-4 text-brand-blue" />
                                            <h3 className="text-xs font-bold tracking-wider text-brand-navy uppercase">
                                                Planned Actions (To Be Filled
                                                In)
                                            </h3>
                                        </div>
                                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                                            {item.plannedActions.map(
                                                (action, idx) => (
                                                    <li
                                                        key={idx}
                                                        className="flex items-start gap-2.5"
                                                    >
                                                        <span className="mt-1 size-2 shrink-0 rounded-full bg-brand-orange" />
                                                        <span>{action}</span>
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                    </div>

                                    <div className="mt-6 flex flex-wrap items-center gap-3">
                                        <Link
                                            href={`${reportIssueCreate().url}?type=${item.issueType}`}
                                            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-orange"
                                        >
                                            <AlertCircle className="size-4" />
                                            Report an Issue on This Topic
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </section>
        </>
    );
}
