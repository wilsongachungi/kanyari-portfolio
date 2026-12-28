import { Head, Link, router } from '@inertiajs/react';
import { Eye, Lock, Phone, Search, Trash2, User, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import {
    destroy as destroyReport,
    update as updateReport,
} from '@/actions/App/Http/Controllers/Dashboard/IssueReportDashboardController';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes';

type Option = {
    value: string;
    label: string;
};

type ReportRow = {
    id: number;
    reference_number: string;
    name: string | null;
    phone: string | null;
    ward: string;
    exact_area: string;
    issue_type: string;
    issue_type_label: string;
    description: string;
    has_photo: boolean;
    photo_url: string | null;
    photo_original_name: string | null;
    status: string;
    status_label: string;
    team_notes: string | null;
    resolved_at: string | null;
    created_at: string | null;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type DashboardProps = {
    reports: {
        data: ReportRow[];
        links: PaginationLink[];
        total: number;
    };
    counts: {
        total: number;
        new: number;
        in_review: number;
        in_progress: number;
        resolved: number;
        archived: number;
    };
    filters: {
        status: string;
        ward: string;
        issue_type: string;
        search: string;
        sort: string;
    };
    wards: string[];
    issueTypes: Option[];
    statuses: Option[];
};

const statusBadgeColors: Record<string, string> = {
    new: 'bg-orange-100 text-orange-800 border-orange-200',
    in_review: 'bg-blue-100 text-blue-800 border-blue-200',
    in_progress: 'bg-amber-100 text-amber-800 border-amber-200',
    resolved: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    archived: 'bg-slate-100 text-slate-700 border-slate-200',
};

function formatDate(iso: string | null): string {
    if (!iso) {
        return '—';
    }
    return new Date(iso).toLocaleDateString('en-KE', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

function ReportCard({
    report,
    statuses,
    onPreviewPhoto,
}: {
    report: ReportRow;
    statuses: Option[];
    onPreviewPhoto: (report: ReportRow) => void;
}) {
    const [status, setStatus] = useState(report.status);
    const [notes, setNotes] = useState(report.team_notes ?? '');
    const [saving, setSaving] = useState(false);

    const handleSave = () => {
        setSaving(true);
        router.patch(
            updateReport.url(report.id),
            {
                status,
                team_notes: notes,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(`Updated ${report.reference_number}`);
                },
                onFinish: () => setSaving(false),
            },
        );
    };

    const handleDelete = () => {
        if (
            !window.confirm(
                `Permanently delete report ${report.reference_number}? This cannot be undone.`,
            )
        ) {
            return;
        }
        router.delete(destroyReport.url(report.id), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(`Deleted ${report.reference_number}`);
            },
        });
    };

    return (
        <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <code className="rounded-lg bg-brand-sky px-2.5 py-1 text-xs font-bold tracking-wider text-brand-navy">
                            {report.reference_number}
                        </code>
                        <span
                            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusBadgeColors[report.status] ?? statusBadgeColors.new}`}
                        >
                            {report.status_label}
                        </span>
                        <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                            {report.issue_type_label}
                        </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-foreground">
                        {report.ward} — {report.exact_area}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                        Submitted {formatDate(report.created_at)}
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    {report.has_photo && report.photo_url && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => onPreviewPhoto(report)}
                        >
                            <Eye className="mr-1.5 size-4" />
                            Private Photo
                        </Button>
                    )}
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={handleDelete}
                        aria-label={`Delete ${report.reference_number}`}
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                        <Trash2 className="size-4" />
                    </Button>
                </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-foreground/90">
                {report.description}
            </p>

            {/* Confidential reporter details */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl bg-muted/60 px-3.5 py-2.5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                    <Lock className="size-3.5 text-brand-orange" />
                    Private:
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <User className="size-3.5" />
                    {report.name || 'Anonymous'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <Phone className="size-3.5" />
                    {report.phone || 'Not provided'}
                </span>
            </div>

            {/* Progress update controls */}
            <div className="mt-4 grid gap-3 border-t border-border pt-4 md:grid-cols-12 md:items-end">
                <div className="space-y-1 md:col-span-3">
                    <Label
                        htmlFor={`status-${report.id}`}
                        className="text-xs font-semibold"
                    >
                        Progress Status
                    </Label>
                    <select
                        id={`status-${report.id}`}
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                    >
                        {statuses.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="space-y-1 md:col-span-7">
                    <Label
                        htmlFor={`notes-${report.id}`}
                        className="text-xs font-semibold"
                    >
                        Internal Team Notes
                    </Label>
                    <Input
                        id={`notes-${report.id}`}
                        type="text"
                        placeholder="Add follow-up notes (never visible publicly)"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="h-10"
                    />
                </div>

                <div className="md:col-span-2">
                    <Button
                        type="button"
                        disabled={saving}
                        onClick={handleSave}
                        className="h-10 w-full bg-brand-navy text-white hover:bg-brand-orange"
                    >
                        {saving ? 'Saving...' : 'Save'}
                    </Button>
                </div>
            </div>
        </article>
    );
}

export default function Dashboard({
    reports,
    counts,
    filters,
    wards,
    issueTypes,
    statuses,
}: DashboardProps) {
    const [searchText, setSearchText] = useState(filters.search);
    const [photoModalReport, setPhotoModalReport] = useState<ReportRow | null>(
        null,
    );

    const applyFilters = (overrides: Partial<DashboardProps['filters']>) => {
        router.get(
            dashboard.url(),
            {
                ...filters,
                search: searchText,
                ...overrides,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        applyFilters({ search: searchText });
    };

    return (
        <>
            <Head title="Issue Reports Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
                {/* Confidentiality notice */}
                <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/30 dark:text-amber-100">
                    <Lock className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />
                    <div>
                        <p className="font-bold">
                            Private Campaign Team Dashboard
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm">
                            Names, phone numbers, and uploaded photos are
                            confidential. Never publish or share personal
                            details publicly.
                        </p>
                    </div>
                </div>

                {/* Counts */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                    {[
                        { label: 'Total', value: counts.total },
                        { label: 'New', value: counts.new },
                        { label: 'In Review', value: counts.in_review },
                        { label: 'In Progress', value: counts.in_progress },
                        { label: 'Resolved', value: counts.resolved },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-2xl border border-border bg-card p-4 shadow-sm"
                        >
                            <p className="text-xs font-semibold text-muted-foreground uppercase">
                                {stat.label}
                            </p>
                            <p className="mt-1 text-2xl font-bold text-foreground tabular-nums">
                                {stat.value}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Filter & Sort Controls */}
                <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                    <form
                        onSubmit={handleSearchSubmit}
                        className="grid gap-3 md:grid-cols-12"
                    >
                        <div className="relative md:col-span-4">
                            <Search className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search ref #, area, or description"
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                className="h-10 pl-9"
                            />
                        </div>

                        <select
                            aria-label="Filter by status"
                            value={filters.status}
                            onChange={(e) =>
                                applyFilters({ status: e.target.value })
                            }
                            className="flex h-10 rounded-lg border border-input bg-background px-3 text-sm md:col-span-2"
                        >
                            <option value="all">All Statuses</option>
                            {statuses.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>

                        <select
                            aria-label="Filter by ward"
                            value={filters.ward}
                            onChange={(e) =>
                                applyFilters({ ward: e.target.value })
                            }
                            className="flex h-10 rounded-lg border border-input bg-background px-3 text-sm md:col-span-2"
                        >
                            <option value="all">All Wards</option>
                            {wards.map((ward) => (
                                <option key={ward} value={ward}>
                                    {ward}
                                </option>
                            ))}
                        </select>

                        <select
                            aria-label="Filter by issue type"
                            value={filters.issue_type}
                            onChange={(e) =>
                                applyFilters({ issue_type: e.target.value })
                            }
                            className="flex h-10 rounded-lg border border-input bg-background px-3 text-sm md:col-span-2"
                        >
                            <option value="all">All Types</option>
                            {issueTypes.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>

                        <select
                            aria-label="Sort reports"
                            value={filters.sort}
                            onChange={(e) =>
                                applyFilters({ sort: e.target.value })
                            }
                            className="flex h-10 rounded-lg border border-input bg-background px-3 text-sm md:col-span-2"
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="status">Sort by Status</option>
                            <option value="ward">Sort by Ward</option>
                            <option value="issue_type">Sort by Type</option>
                        </select>
                    </form>
                </div>

                {/* Reports List */}
                <div className="space-y-4">
                    {reports.data.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-10 text-center">
                            <p className="text-base font-bold text-foreground">
                                No issue reports found
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Submitted reports from Kasarani residents will
                                appear here.
                            </p>
                        </div>
                    ) : (
                        reports.data.map((report) => (
                            <ReportCard
                                key={`${report.id}-${report.status}-${report.team_notes ?? ''}`}
                                report={report}
                                statuses={statuses}
                                onPreviewPhoto={setPhotoModalReport}
                            />
                        ))
                    )}
                </div>

                {/* Pagination */}
                {reports.links.length > 3 && (
                    <nav
                        aria-label="Pagination"
                        className="flex flex-wrap items-center justify-center gap-1.5"
                    >
                        {reports.links.map((link, idx) => (
                            <Link
                                key={idx}
                                href={link.url ?? '#'}
                                preserveScroll
                                className={`inline-flex min-h-9 items-center rounded-lg border px-3 text-xs font-semibold transition ${
                                    link.active
                                        ? 'border-brand-navy bg-brand-navy text-white'
                                        : link.url
                                          ? 'border-border bg-card text-foreground hover:bg-muted'
                                          : 'pointer-events-none border-border/50 text-muted-foreground opacity-50'
                                }`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </nav>
                )}
            </div>

            {/* Private Photo Viewer Modal */}
            {photoModalReport && photoModalReport.photo_url && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Private photo for ${photoModalReport.reference_number}`}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
                >
                    <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-card shadow-2xl">
                        <div className="flex items-center justify-between border-b border-border px-4 py-3">
                            <div>
                                <p className="text-sm font-bold text-foreground">
                                    {photoModalReport.reference_number} —
                                    Confidential Photo
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {photoModalReport.ward} •{' '}
                                    {photoModalReport.exact_area}
                                </p>
                            </div>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => setPhotoModalReport(null)}
                                aria-label="Close photo preview"
                            >
                                <X className="size-5" />
                            </Button>
                        </div>
                        <div className="bg-black p-2">
                            <img
                                src={photoModalReport.photo_url}
                                alt={`Submitted evidence for ${photoModalReport.reference_number}`}
                                className="mx-auto max-h-[70vh] w-auto object-contain"
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Issue Reports',
            href: dashboard(),
        },
    ],
};
