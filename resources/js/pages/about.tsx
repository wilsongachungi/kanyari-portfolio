import { Head, Link } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowRight,
    HeartHandshake,
    Megaphone,
    Users,
} from 'lucide-react';
import { PhotoPlaceholder } from '@/components/campaign/photo-placeholder';
import { SectionHeading } from '@/components/campaign/section-heading';
import { AGENDA_ITEMS, CAMPAIGN } from '@/data/campaign';
import { agenda, communityWork } from '@/routes';
import { create as getInvolvedCreate } from '@/routes/get-involved';
import { create as reportIssueCreate } from '@/routes/report-issue';

export default function About() {
    return (
        <>
            <Head title="About & Vision" />

            {/* Hero */}
            <section className="bg-campaign-pattern bg-brand-navy py-14 text-white sm:py-20">
                <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                    <div className="lg:col-span-7">
                        <span className="inline-flex items-center rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold tracking-wider uppercase">
                            About & Vision • Kasarani 2027
                        </span>
                        <h1 className="mt-4 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">
                            {CAMPAIGN.candidateName}
                        </h1>
                        <p className="mt-2 text-lg font-semibold text-orange-300">
                            “{CAMPAIGN.tagline}”
                        </p>
                        <p className="mt-5 text-lg leading-relaxed text-blue-50 sm:text-xl">
                            {CAMPAIGN.coreMessage}
                        </p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link
                                href={agenda()}
                                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-bold text-white shadow transition hover:bg-brand-orange-hover"
                            >
                                See Agenda 2027
                                <ArrowRight className="size-4" />
                            </Link>
                            <Link
                                href={getInvolvedCreate()}
                                className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white/70 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/15"
                            >
                                <Users className="size-4" />
                                Join the Movement
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <PhotoPlaceholder
                            src={CAMPAIGN.portraitPhoto.src}
                            alt={CAMPAIGN.portraitPhoto.alt}
                            label="Portrait Photo — Hon. Victor Kanyari"
                            hint="[Upload approved portrait photo — recommended 900×1000 WebP]"
                            tone="blue"
                            aspectClassName="aspect-[2/3]"
                            imageClassName="object-top"
                            priority
                            className="mx-auto max-w-sm rounded-3xl shadow-2xl lg:max-w-none"
                        />
                    </div>
                </div>
            </section>

            {/* Core Message Highlight */}
            <section className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
                <p className="text-xs font-bold tracking-[0.14em] text-brand-orange-hover uppercase">
                    Why This Campaign Matters
                </p>
                <blockquote className="mt-4 text-2xl leading-snug font-bold text-brand-navy sm:text-3xl">
                    “{CAMPAIGN.coreMessage}”
                </blockquote>
                <p className="mt-4 text-sm font-semibold text-slate-600">
                    Kasarani Deserves Attention. Kasarani Deserves Development.
                </p>
            </section>

            {/* His Story — Biography Placeholders */}
            <section className="bg-brand-sky py-14 sm:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="His Story"
                        title="From the Pulpit to the People"
                        description="From the Pulpit to the People

Victor Mwangi Kanyari is the founder of Salvation Healing Ministry in Kayole, Nairobi. Building a ministry has meant speaking before crowds, organising people and keeping a congregation moving in one direction.

In the pulpit, his message has centred on hope. [Add how he started the ministry, how it has grown and who he has mentored.]

Leadership also has to be seen outside the church. Through water delivery, motorbikes for young people, meals at his church and support for people stranded on the streets, he has sought to meet everyday needs. [Add a real example of a problem he faced, what he did and what changed.]

Now he is taking that service into public life. As a DCP aspirant for Member of Parliament for Kasarani, he wants to champion better roads, security, water, education and opportunities for young people across the constituency.

His message is simple: Kasarani deserves attention, and Kasarani deserves development."
                    />

                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        {CAMPAIGN.biographySections.map((section, index) => (
                            <article
                                key={section.heading}
                                className="rounded-3xl border border-dashed border-brand-blue/35 bg-white p-6 shadow-sm"
                            >
                                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand-navy text-sm font-bold text-white">
                                    {index + 1}
                                </span>
                                <h3 className="mt-4 text-lg font-bold text-brand-navy">
                                    {section.heading}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                    {section.placeholder}
                                </p>
                            </article>
                        ))}
                    </div>

                    <div className="mt-10 grid gap-6 md:grid-cols-2">
                        <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-sm">
                            <PhotoPlaceholder
                                src={CAMPAIGN.capWelcomePhoto.src}
                                alt={CAMPAIGN.capWelcomePhoto.alt}
                                label="DCP Cap Moment"
                                aspectClassName="aspect-[4/3]"
                                imageClassName="object-[50%_15%]"
                            />
                            <p className="px-5 py-3 text-xs font-medium text-slate-600">
                                Hon. Victor Kanyari receiving a green DCP cap
                                outdoors.
                            </p>
                        </div>
                        <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-sm">
                            <PhotoPlaceholder
                                src={CAMPAIGN.meetingPhoto.src}
                                alt={CAMPAIGN.meetingPhoto.alt}
                                label="Office Meeting"
                                aspectClassName="aspect-[4/3]"
                                imageClassName="object-center"
                            />
                            <p className="px-5 py-3 text-xs font-medium text-slate-600">
                                Hon. Victor Kanyari hosting residents and
                                supporters in an office meeting.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision Pillars Summary */}
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <SectionHeading
                        eyebrow="Vision for Kasarani"
                        title="Focused on Everyday Dignity"
                        description="Our Communities Deserve Better — starting with Kasarani–Mwiki roads, cabros in schools, security in Chieko areas, drainage, and supporting Gitwamba people."
                    />
                    <Link
                        href={agenda()}
                        className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-blue"
                    >
                        Full Agenda 2027
                        <ArrowRight className="size-4" />
                    </Link>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {AGENDA_ITEMS.map((item) => (
                        <Link
                            key={item.id}
                            href={`${agenda().url}#${item.id}`}
                            className="rounded-2xl border border-border bg-white p-5 transition hover:border-brand-orange hover:shadow-md"
                        >
                            <span className="text-xs font-bold text-brand-orange-hover">
                                Priority {item.number}
                            </span>
                            <h3 className="mt-2 text-sm leading-snug font-bold text-brand-navy">
                                {item.title}
                            </h3>
                        </Link>
                    ))}
                </div>

                {/* March Nominations + Action Strip */}
                <div className="mt-12 grid gap-4 sm:grid-cols-3">
                    <Link
                        href={reportIssueCreate()}
                        className="flex min-h-16 items-center justify-center gap-2 rounded-2xl bg-brand-orange px-5 py-4 text-sm font-bold text-white shadow transition hover:bg-brand-orange-hover"
                    >
                        <AlertCircle className="size-5" />
                        Report an Issue
                    </Link>
                    <Link
                        href={communityWork()}
                        className="flex min-h-16 items-center justify-center gap-2 rounded-2xl bg-brand-navy px-5 py-4 text-sm font-bold text-white shadow transition hover:bg-brand-blue"
                    >
                        <HeartHandshake className="size-5" />
                        See Our Work
                    </Link>
                    <Link
                        href={getInvolvedCreate()}
                        className="flex min-h-16 items-center justify-center gap-2 rounded-2xl border-2 border-brand-navy bg-white px-5 py-4 text-sm font-bold text-brand-navy transition hover:bg-brand-sky"
                    >
                        <Megaphone className="size-5" />
                        March Nominations Info
                    </Link>
                </div>
            </section>
        </>
    );
}
