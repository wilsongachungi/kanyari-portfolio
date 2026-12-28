import { Link, usePage } from '@inertiajs/react';
import {
    AlertCircle,
    HeartHandshake,
    Home,
    Lock,
    Menu,
    PhoneCall,
    Users,
    X,
} from 'lucide-react';
import { useState } from 'react';
import { CAMPAIGN } from '@/data/campaign';
import { cn } from '@/lib/utils';
import {
    about,
    agenda,
    communityWork,
    dashboard,
    gallery,
    home,
    login,
} from '@/routes';
import { create as getInvolvedCreate } from '@/routes/get-involved';
import { create as reportIssueCreate } from '@/routes/report-issue';

const navLinks = [
    { label: 'Home', href: home(), match: '/' },
    { label: 'About & Vision', href: about(), match: '/about' },
    { label: 'Agenda 2027', href: agenda(), match: '/agenda' },
    {
        label: 'Community Work',
        href: communityWork(),
        match: '/community-work',
    },
    { label: 'Gallery', href: gallery(), match: '/gallery' },
    {
        label: 'Get Involved',
        href: getInvolvedCreate(),
        match: '/get-involved',
    },
];

export default function CampaignLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const page = usePage();
    const currentPath = page.url.split('?')[0] ?? '/';
    const user = page.props.auth?.user;
    const [menuOpen, setMenuOpen] = useState(false);

    const isActive = (match: string) =>
        match === '/' ? currentPath === '/' : currentPath.startsWith(match);

    return (
        <div className="flex min-h-screen flex-col bg-white text-brand-navy">
            {/* Top Emergency Bar */}
            <div className="bg-brand-navy-deep px-4 py-2 text-center text-xs font-medium text-white">
                <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                    <PhoneCall className="size-3.5 text-brand-orange" />
                    <span>For emergencies, call</span>
                    <a
                        href="tel:07000000"
                        className="font-bold text-orange-300 underline decoration-orange-300/60 underline-offset-2 hover:text-white"
                    >
                        070000000
                    </a>
                    <span>or</span>
                    <a
                        href="tel:070000000"
                        className="font-bold text-orange-300 underline decoration-orange-300/60 underline-offset-2 hover:text-white"
                    >
                        07111111111
                    </a>
                    <span className="hidden text-blue-200/70 sm:inline">•</span>
                    <span className="hidden text-blue-100/85 sm:inline">
                        {CAMPAIGN.office}
                    </span>
                </span>
            </div>

            {/* Sticky Navigation Header */}
            <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
                    <Link
                        href={home()}
                        className="flex min-w-0 items-center gap-2.5"
                        onClick={() => setMenuOpen(false)}
                    >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-sm font-bold text-white shadow-sm ring-2 ring-brand-orange/90">
                            VK
                        </span>
                        <span className="flex min-w-0 flex-col">
                            <span className="truncate text-sm leading-tight font-bold tracking-tight text-brand-navy sm:text-base">
                                {CAMPAIGN.candidateName}
                            </span>
                            <span className="truncate text-[11px] leading-tight font-semibold text-brand-orange-hover">
                                {CAMPAIGN.tagline} • Kasarani 2027
                            </span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="Main navigation"
                        className="hidden items-center gap-1 lg:flex"
                    >
                        {navLinks.map((item) => (
                            <Link
                                key={item.match}
                                href={item.href}
                                className={cn(
                                    'rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap transition',
                                    isActive(item.match)
                                        ? 'bg-brand-sky text-brand-navy'
                                        : 'text-slate-700 hover:bg-brand-sky/70 hover:text-brand-navy',
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <Link
                            href={reportIssueCreate()}
                            className="hidden min-h-10 items-center gap-1.5 rounded-full bg-brand-orange px-4 py-2 text-sm font-bold whitespace-nowrap text-white shadow-sm transition hover:bg-brand-orange-hover sm:inline-flex"
                        >
                            <AlertCircle className="size-4" />
                            Report Issue
                        </Link>
                        <button
                            type="button"
                            aria-expanded={menuOpen}
                            aria-controls="mobile-nav-drawer"
                            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className="flex size-10 items-center justify-center rounded-xl border border-border text-brand-navy transition hover:bg-brand-sky lg:hidden"
                        >
                            {menuOpen ? (
                                <X className="size-5" />
                            ) : (
                                <Menu className="size-5" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Drawer */}
                {menuOpen && (
                    <div
                        id="mobile-nav-drawer"
                        className="animate-pop-in border-t border-border bg-white px-4 py-4 shadow-xl lg:hidden"
                    >
                        <nav
                            aria-label="Mobile navigation"
                            className="flex flex-col gap-1.5"
                        >
                            {navLinks.map((item) => (
                                <Link
                                    key={item.match}
                                    href={item.href}
                                    onClick={() => setMenuOpen(false)}
                                    className={cn(
                                        'flex min-h-12 items-center rounded-2xl px-4 text-base font-semibold transition',
                                        isActive(item.match)
                                            ? 'bg-brand-navy text-white'
                                            : 'text-brand-navy hover:bg-brand-sky',
                                    )}
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                href={reportIssueCreate()}
                                onClick={() => setMenuOpen(false)}
                                className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-brand-orange px-4 text-base font-bold text-white shadow-sm"
                            >
                                <AlertCircle className="size-5" />
                                Report an Issue
                            </Link>
                            <Link
                                href={user ? dashboard() : login()}
                                onClick={() => setMenuOpen(false)}
                                className="mt-1 flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-border px-4 text-sm font-semibold text-slate-700"
                            >
                                <Lock className="size-4" />
                                {user ? 'Team Dashboard' : 'Team Login'}
                            </Link>
                        </nav>
                    </div>
                )}
            </header>

            {/* Page Content */}
            <main className="flex-1 pb-20 md:pb-0">{children}</main>

            {/* Footer */}
            <footer className="bg-brand-navy pb-20 text-white md:pb-0">
                <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                        <div className="lg:col-span-2">
                            <div className="flex items-center gap-3">
                                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-orange text-base font-bold text-white">
                                    VK
                                </span>
                                <div>
                                    <p className="text-lg font-bold tracking-tight">
                                        {CAMPAIGN.candidateName}
                                    </p>
                                    <p className="text-xs font-semibold tracking-wider text-orange-300 uppercase">
                                        {CAMPAIGN.tagline}
                                    </p>
                                </div>
                            </div>
                            <p className="mt-4 max-w-md text-sm leading-relaxed text-blue-100/85">
                                {CAMPAIGN.office}. Kasarani Deserves Attention.
                                Kasarani Deserves Development.
                            </p>
                            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-orange-400/40 bg-brand-orange/15 px-4 py-2.5 text-sm font-semibold text-orange-100">
                                <PhoneCall className="size-4 text-brand-orange" />
                                <span>{CAMPAIGN.emergencyNote}</span>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xs font-bold tracking-[0.14em] text-orange-300 uppercase">
                                Campaign Pages
                            </h3>
                            <ul className="mt-4 space-y-2.5 text-sm">
                                {navLinks.map((item) => (
                                    <li key={item.match}>
                                        <Link
                                            href={item.href}
                                            className="text-blue-100/90 transition hover:text-orange-300"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                                <li>
                                    <Link
                                        href={reportIssueCreate()}
                                        className="font-semibold text-orange-300 transition hover:text-white"
                                    >
                                        Report an Issue
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xs font-bold tracking-[0.14em] text-orange-300 uppercase">
                                Key Dates & Office
                            </h3>
                            <ul className="mt-4 space-y-3 text-sm text-blue-100/90">
                                <li>
                                    <span className="block text-xs text-blue-200/70">
                                        General Election
                                    </span>
                                    <strong className="text-white">
                                        {CAMPAIGN.electionDateLabel}
                                    </strong>
                                </li>
                                <li>
                                    <span className="block text-xs text-blue-200/70">
                                        March Nominations
                                    </span>
                                    <span>
                                        {
                                            CAMPAIGN.nominations
                                                .detailsPlaceholder
                                        }
                                    </span>
                                </li>
                                <li className="pt-2">
                                    <Link
                                        href={user ? dashboard() : login()}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                                    >
                                        <Lock className="size-3.5" />
                                        {user
                                            ? 'Open Team Dashboard'
                                            : 'Campaign Team Login'}
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-blue-100/80 sm:flex-row sm:items-center">
                        <p className="font-semibold text-white">
                            {CAMPAIGN.authorisedBy}
                        </p>
                        <p>
                            Personal issue reports are kept confidential and are
                            never published publicly.
                        </p>
                    </div>
                </div>
            </footer>

            {/* Mobile Sticky Bottom Quick Bar */}
            <nav
                aria-label="Quick actions"
                className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-white/95 px-2 py-1.5 shadow-[0_-4px_20px_rgba(11,37,69,0.12)] backdrop-blur-md md:hidden"
            >
                <div className="grid grid-cols-4 gap-1">
                    <Link
                        href={home()}
                        className={cn(
                            'flex min-h-12 flex-col items-center justify-center rounded-xl text-[11px] font-semibold',
                            isActive('/')
                                ? 'bg-brand-sky text-brand-navy'
                                : 'text-slate-600',
                        )}
                    >
                        <Home className="mb-0.5 size-4" />
                        Home
                    </Link>
                    <Link
                        href={communityWork()}
                        className={cn(
                            'flex min-h-12 flex-col items-center justify-center rounded-xl text-[11px] font-semibold',
                            isActive('/community-work')
                                ? 'bg-brand-sky text-brand-navy'
                                : 'text-slate-600',
                        )}
                    >
                        <HeartHandshake className="mb-0.5 size-4" />
                        Our Work
                    </Link>
                    <Link
                        href={getInvolvedCreate()}
                        className={cn(
                            'flex min-h-12 flex-col items-center justify-center rounded-xl text-[11px] font-semibold',
                            isActive('/get-involved')
                                ? 'bg-brand-sky text-brand-navy'
                                : 'text-slate-600',
                        )}
                    >
                        <Users className="mb-0.5 size-4" />
                        Join
                    </Link>
                    <Link
                        href={reportIssueCreate()}
                        className="flex min-h-12 flex-col items-center justify-center rounded-xl bg-brand-orange text-[11px] font-bold text-white shadow-sm"
                    >
                        <AlertCircle className="mb-0.5 size-4" />
                        Report
                    </Link>
                </div>
            </nav>
        </div>
    );
}
