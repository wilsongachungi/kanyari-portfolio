import { Head, useForm, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    CheckCircle2,
    Copy,
    Lock,
    PhoneCall,
    Send,
    ShieldAlert,
    Upload,
    X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { store as reportIssueStore } from '@/actions/App/Http/Controllers/IssueReportController';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CAMPAIGN } from '@/data/campaign';

type Option = {
    value: string;
    label: string;
};

type ReportIssueProps = {
    wards: string[];
    issueTypes: Option[];
    initialType: string;
};

export default function ReportIssue({
    wards,
    issueTypes,
    initialType,
}: ReportIssueProps) {
    const { flash } = usePage().props;
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
    const [copiedRef, setCopiedRef] = useState(false);

    const form = useForm<{
        name: string;
        phone: string;
        ward: string;
        exact_area: string;
        issue_type: string;
        description: string;
        photo: File | null;
        consent_given: boolean;
    }>({
        name: '',
        phone: '',
        ward: '',
        exact_area: '',
        issue_type: initialType || '',
        description: '',
        photo: null,
        consent_given: false,
    });

    useEffect(() => {
        return () => {
            if (photoPreviewUrl) {
                URL.revokeObjectURL(photoPreviewUrl);
            }
        };
    }, [photoPreviewUrl]);

    const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] ?? null;

        if (photoPreviewUrl) {
            URL.revokeObjectURL(photoPreviewUrl);
        }

        if (file) {
            setPhotoPreviewUrl(URL.createObjectURL(file));
            form.setData('photo', file);
        } else {
            setPhotoPreviewUrl(null);
            form.setData('photo', null);
        }
    };

    const removePhoto = () => {
        if (photoPreviewUrl) {
            URL.revokeObjectURL(photoPreviewUrl);
        }
        setPhotoPreviewUrl(null);
        form.setData('photo', null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.submit(reportIssueStore(), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                removePhoto();
                toast.success('Your report has been submitted privately.');
            },
        });
    };

    const copyReference = async (refNumber: string) => {
        try {
            await navigator.clipboard.writeText(refNumber);
            setCopiedRef(true);
            toast.success('Reference number copied.');
            window.setTimeout(() => setCopiedRef(false), 2000);
        } catch {
            toast.error('Please note down the reference number manually.');
        }
    };

    return (
        <>
            <Head title="Report an Issue" />

            {/* Header */}
            <section className="bg-campaign-pattern bg-brand-navy py-12 text-white sm:py-16">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <span className="inline-flex items-center rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold tracking-wider uppercase">
                        Resident Issue Petition
                    </span>
                    <h1 className="mt-4 text-3xl leading-[1.1] font-bold tracking-tight sm:text-5xl">
                        Report an Issue in Kasarani
                    </h1>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-100">
                        Tell Hon. Victor Kanyari’s team what needs attention in
                        your ward or estate. You receive a reference number for
                        follow-up, and your personal details are kept strictly
                        private.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
                {/* Emergency Alert Banner */}
                <div
                    role="alert"
                    className="mb-6 flex flex-col gap-3 rounded-2xl border-2 border-red-200 bg-red-50 p-4 text-red-950 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                >
                    <div className="flex items-start gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
                            <ShieldAlert className="size-5" />
                        </span>
                        <div>
                            <p className="text-sm font-bold sm:text-base">
                                {CAMPAIGN.emergencyNote}
                            </p>
                            <p className="text-xs text-red-800 sm:text-sm">
                                This form is for community advocacy and
                                follow-up, not live emergency dispatch.
                            </p>
                        </div>
                    </div>
                    <div className="flex shrink-0 gap-2">
                        <a
                            href="tel:999"
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-700"
                        >
                            <PhoneCall className="size-4" />
                            999
                        </a>
                        <a
                            href="tel:112"
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-red-300 bg-white px-4 py-2 text-sm font-bold text-red-800 transition hover:bg-red-100"
                        >
                            <PhoneCall className="size-4" />
                            112
                        </a>
                    </div>
                </div>

                {/* Submission Confirmation */}
                {flash?.submittedReference && (
                    <div
                        role="status"
                        className="animate-pop-in mb-8 rounded-3xl border-2 border-emerald-300 bg-emerald-50 p-6 text-emerald-950 shadow-sm sm:p-8"
                    >
                        <div className="flex items-start gap-3">
                            <CheckCircle2 className="mt-0.5 size-7 shrink-0 text-emerald-600" />
                            <div className="min-w-0 flex-1">
                                <h2 className="text-xl font-bold">
                                    Report Received — Thank You
                                </h2>
                                <p className="mt-1 text-sm text-emerald-900">
                                    Save your reference number below. Your name,
                                    phone number, and any uploaded photo remain
                                    confidential and will never be published.
                                </p>
                                <div className="mt-4 flex flex-wrap items-center gap-3">
                                    <code className="rounded-xl bg-white px-4 py-2.5 text-lg font-bold tracking-wider text-brand-navy shadow-sm ring-1 ring-emerald-200">
                                        {flash.submittedReference}
                                    </code>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() =>
                                            copyReference(
                                                flash.submittedReference ?? '',
                                            )
                                        }
                                        className="rounded-full border-emerald-400 bg-white text-emerald-900 hover:bg-emerald-100"
                                    >
                                        <Copy className="mr-1.5 size-4" />
                                        {copiedRef ? 'Copied' : 'Copy Number'}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Form Card */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-8"
                >
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="name">
                                Your Name{' '}
                                <span className="font-normal text-slate-500">
                                    (optional)
                                </span>
                            </Label>
                            <Input
                                id="name"
                                type="text"
                                autoComplete="name"
                                placeholder="Leave blank to stay anonymous"
                                value={form.data.name}
                                onChange={(e) =>
                                    form.setData('name', e.target.value)
                                }
                                className="h-11 rounded-xl"
                            />
                            {form.errors.name && (
                                <p className="text-xs font-medium text-red-600">
                                    {form.errors.name}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="phone">
                                Phone Number{' '}
                                <span className="font-normal text-slate-500">
                                    (optional)
                                </span>
                            </Label>
                            <Input
                                id="phone"
                                type="tel"
                                autoComplete="tel"
                                placeholder="e.g. 07XX XXX XXX"
                                value={form.data.phone}
                                onChange={(e) =>
                                    form.setData('phone', e.target.value)
                                }
                                className="h-11 rounded-xl"
                            />
                            {form.errors.phone && (
                                <p className="text-xs font-medium text-red-600">
                                    {form.errors.phone}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="ward">
                                Ward <span className="text-red-600">*</span>
                            </Label>
                            <select
                                id="ward"
                                required
                                value={form.data.ward}
                                onChange={(e) =>
                                    form.setData('ward', e.target.value)
                                }
                                className="flex h-11 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-brand-navy focus:ring-2 focus:ring-ring focus:outline-none"
                            >
                                <option value="">Select ward</option>
                                {wards.map((ward) => (
                                    <option key={ward} value={ward}>
                                        {ward}
                                    </option>
                                ))}
                            </select>
                            {form.errors.ward && (
                                <p className="text-xs font-medium text-red-600">
                                    {form.errors.ward}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="issue_type">
                                Issue Type{' '}
                                <span className="text-red-600">*</span>
                            </Label>
                            <select
                                id="issue_type"
                                required
                                value={form.data.issue_type}
                                onChange={(e) =>
                                    form.setData('issue_type', e.target.value)
                                }
                                className="flex h-11 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-brand-navy focus:ring-2 focus:ring-ring focus:outline-none"
                            >
                                <option value="">Select issue type</option>
                                {issueTypes.map((type) => (
                                    <option key={type.value} value={type.value}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                            {form.errors.issue_type && (
                                <p className="text-xs font-medium text-red-600">
                                    {form.errors.issue_type}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="exact_area">
                            Exact Area / Estate / Landmark{' '}
                            <span className="text-red-600">*</span>
                        </Label>
                        <Input
                            id="exact_area"
                            type="text"
                            required
                            placeholder="e.g. Estate, road, school, market, or stage name"
                            value={form.data.exact_area}
                            onChange={(e) =>
                                form.setData('exact_area', e.target.value)
                            }
                            className="h-11 rounded-xl"
                        />
                        {form.errors.exact_area && (
                            <p className="text-xs font-medium text-red-600">
                                {form.errors.exact_area}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">
                            Describe the Issue{' '}
                            <span className="text-red-600">*</span>
                        </Label>
                        <textarea
                            id="description"
                            required
                            rows={5}
                            placeholder="Share what is happening, how long it has affected residents, and any helpful context."
                            value={form.data.description}
                            onChange={(e) =>
                                form.setData('description', e.target.value)
                            }
                            className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-brand-navy focus:ring-2 focus:ring-ring focus:outline-none"
                        />
                        {form.errors.description && (
                            <p className="text-xs font-medium text-red-600">
                                {form.errors.description}
                            </p>
                        )}
                    </div>

                    {/* Photo Upload */}
                    <div className="space-y-2">
                        <Label htmlFor="photo">
                            Upload Photo{' '}
                            <span className="font-normal text-slate-500">
                                (optional — JPG, PNG or WebP, max 5 MB)
                            </span>
                        </Label>
                        <div className="rounded-2xl border-2 border-dashed border-brand-blue/25 bg-brand-sky/50 p-4">
                            {photoPreviewUrl ? (
                                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                                    <img
                                        src={photoPreviewUrl}
                                        alt="Selected issue upload preview"
                                        className="h-24 w-32 rounded-xl object-cover shadow-sm"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-brand-navy">
                                            {form.data.photo?.name}
                                        </p>
                                        <p className="text-xs text-slate-600">
                                            Stored privately — visible only to
                                            authorised team members.
                                        </p>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={removePhoto}
                                        className="rounded-full"
                                    >
                                        <X className="mr-1 size-4" />
                                        Remove
                                    </Button>
                                </div>
                            ) : (
                                <label
                                    htmlFor="photo"
                                    className="flex cursor-pointer flex-col items-center justify-center gap-2 py-4 text-center"
                                >
                                    <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-navy/10 text-brand-navy">
                                        <Upload className="size-5" />
                                    </span>
                                    <span className="text-sm font-semibold text-brand-navy">
                                        Tap to choose a photo from your phone
                                    </span>
                                    <span className="text-xs text-slate-600">
                                        Optional — helps the team locate and
                                        assess the issue faster
                                    </span>
                                </label>
                            )}
                            <input
                                ref={fileInputRef}
                                id="photo"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handlePhotoChange}
                                className="sr-only"
                            />
                        </div>
                        {form.errors.photo && (
                            <p className="text-xs font-medium text-red-600">
                                {form.errors.photo}
                            </p>
                        )}
                    </div>

                    {/* Privacy Notice */}
                    <div className="rounded-2xl border border-brand-blue/20 bg-brand-sky p-4 text-sm text-brand-navy">
                        <div className="flex items-start gap-2.5">
                            <Lock className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                            <div>
                                <p className="font-bold">Privacy Notice</p>
                                <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                                    Your optional name, phone number, and any
                                    uploaded photo are stored securely in a
                                    private, password-protected campaign system.
                                    They are used solely to review and follow up
                                    on reported issues and will{' '}
                                    <strong>never</strong> be published on this
                                    website.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Consent Checkbox */}
                    <div className="space-y-1.5">
                        <div className="flex items-start gap-3">
                            <Checkbox
                                id="consent_given"
                                checked={form.data.consent_given}
                                onCheckedChange={(checked) =>
                                    form.setData(
                                        'consent_given',
                                        checked === true,
                                    )
                                }
                                className="mt-0.5"
                            />
                            <Label
                                htmlFor="consent_given"
                                className="cursor-pointer text-sm leading-relaxed font-normal text-slate-700"
                            >
                                I consent to the campaign office storing and
                                reviewing this report to follow up on the issue.
                                I understand that for emergencies I should call{' '}
                                <strong>999</strong> or <strong>112</strong>.{' '}
                                <span className="text-red-600">*</span>
                            </Label>
                        </div>
                        {form.errors.consent_given && (
                            <p className="flex items-center gap-1 text-xs font-medium text-red-600">
                                <AlertTriangle className="size-3.5" />
                                {form.errors.consent_given}
                            </p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        disabled={form.processing}
                        className="h-12 w-full rounded-full bg-brand-orange text-base font-bold text-white shadow-md hover:bg-brand-orange-hover sm:w-auto sm:px-8"
                    >
                        <Send className="mr-2 size-4" />
                        {form.processing
                            ? 'Submitting Report...'
                            : 'Submit Issue Report'}
                    </Button>
                </form>
            </section>
        </>
    );
}
