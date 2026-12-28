import { Head, Link, router } from '@inertiajs/react';
import { Lock, Mail, Phone, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import {
    destroy as destroyVolunteer,
    update as updateVolunteer,
} from '@/actions/App/Http/Controllers/Dashboard/VolunteerDashboardController';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index as volunteersIndex } from '@/routes/dashboard/volunteers';

type Option = {
    value: string;
    label: string;
};

type VolunteerRow = {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    ward: string;
    role: string;
    role_label: string;
    message: string | null;
    status: string;
    status_label: string;
    team_notes: string | null;
    created_at: string | null;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type VolunteersDashboardProps = {
    volunteers: {
        data: VolunteerRow[];
        links: PaginationLink[];
        total: number;
    };
    counts: {
        total: number;
        new: number;
        contacted: number;
        active: number;
        archived: number;
    };
    filters: {
        status: string;
        ward: string;
        role: string;
        search: string;
    };
    wards: string[];
    roles: Option[];
    statuses: Option[];
};

function VolunteerCard({
    volunteer,
    statuses,
}: {
    volunteer: VolunteerRow;
    statuses: Option[];
}) {
    const [status, setStatus] = useState(volunteer.status);
    const [notes, setNotes] = useState(volunteer.team_notes ?? '');
    const [saving, setSaving] = useState(false);

    const handleSave = () => {
        setSaving(true);
        router.patch(
            updateVolunteer.url(volunteer.id),
            { status, team_notes: notes },
            {
                preserveScroll: true,
                onSuccess: () => toast.success(`Updated ${volunteer.name}`),
                onFinish: () => setSaving(false),
            },
        );
    };

    const handleDelete = () => {
        if (!window.confirm(`Delete volunteer record for ${volunteer.name}?`)) {
            return;
        }
        router.delete(destroyVolunteer.url(volunteer.id), {
            preserveScroll: true,
            onSuccess: () => toast.success(`Deleted ${volunteer.name}`),
        });
    };

    return (
        <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-foreground">
                            {volunteer.name}
                        </h3>
                        <span className="rounded-full bg-brand-sky px-2.5 py-0.5 text-xs font-semibold text-brand-navy">
                            {volunteer.role_label}
                        </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {volunteer.ward} Ward
                    </p>
                </div>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={handleDelete}
                    aria-label={`Delete ${volunteer.name}`}
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                    <Trash2 className="size-4" />
                </Button>
            </div>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/90">
                <a
                    href={`tel:${volunteer.phone}`}
                    className="inline-flex items-center gap-1.5 font-medium hover:text-brand-orange"
                >
                    <Phone className="size-4 text-brand-orange" />
                    {volunteer.phone}
                </a>
                {volunteer.email && (
                    <a
                        href={`mailto:${volunteer.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-brand-orange"
                    >
                        <Mail className="size-4 text-brand-blue" />
                        {volunteer.email}
                    </a>
                )}
            </div>

            {volunteer.message && (
                <p className="mt-3 rounded-xl bg-muted/60 px-3.5 py-2.5 text-sm text-foreground/90">
                    {volunteer.message}
                </p>
            )}

            <div className="mt-4 grid gap-3 border-t border-border pt-4 md:grid-cols-12 md:items-end">
                <div className="space-y-1 md:col-span-3">
                    <Label
                        htmlFor={`vstatus-${volunteer.id}`}
                        className="text-xs font-semibold"
                    >
                        Status
                    </Label>
                    <select
                        id={`vstatus-${volunteer.id}`}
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
                        htmlFor={`vnotes-${volunteer.id}`}
                        className="text-xs font-semibold"
                    >
                        Internal Notes
                    </Label>
                    <Input
                        id={`vnotes-${volunteer.id}`}
                        type="text"
                        placeholder="Add coordination notes"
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

export default function VolunteersDashboard({
    volunteers,
    counts,
    filters,
    wards,
    roles,
    statuses,
}: VolunteersDashboardProps) {
    const [searchText, setSearchText] = useState(filters.search);

    const applyFilters = (
        overrides: Partial<VolunteersDashboardProps['filters']>,
    ) => {
        router.get(
            volunteersIndex.url(),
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
            <Head title="Volunteers Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
                <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/30 dark:text-amber-100">
                    <Lock className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />
                    <p>
                        Volunteer contact details are confidential and only
                        visible to authorised campaign team members.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                        { label: 'Total', value: counts.total },
                        { label: 'New', value: counts.new },
                        { label: 'Contacted', value: counts.contacted },
                        { label: 'Active', value: counts.active },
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

                <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                    <form
                        onSubmit={handleSearchSubmit}
                        className="grid gap-3 md:grid-cols-12"
                    >
                        <div className="relative md:col-span-5">
                            <Search className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search name, phone, or email"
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
                            aria-label="Filter by role"
                            value={filters.role}
                            onChange={(e) =>
                                applyFilters({ role: e.target.value })
                            }
                            className="flex h-10 rounded-lg border border-input bg-background px-3 text-sm md:col-span-3"
                        >
                            <option value="all">All Roles</option>
                            {roles.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </form>
                </div>

                <div className="space-y-4">
                    {volunteers.data.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-10 text-center">
                            <p className="text-base font-bold text-foreground">
                                No volunteer sign-ups yet
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                New sign-ups from the Get Involved page will
                                appear here.
                            </p>
                        </div>
                    ) : (
                        volunteers.data.map((volunteer) => (
                            <VolunteerCard
                                key={`${volunteer.id}-${volunteer.status}-${volunteer.team_notes ?? ''}`}
                                volunteer={volunteer}
                                statuses={statuses}
                            />
                        ))
                    )}
                </div>

                {volunteers.links.length > 3 && (
                    <nav
                        aria-label="Pagination"
                        className="flex flex-wrap items-center justify-center gap-1.5"
                    >
                        {volunteers.links.map((link, idx) => (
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
        </>
    );
}

VolunteersDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Volunteers',
            href: volunteersIndex(),
        },
    ],
};
