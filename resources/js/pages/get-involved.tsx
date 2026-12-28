import { Head, useForm, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    Calendar,
    CheckCircle2,
    Mail,
    MapPin,
    Megaphone,
    MessageCircle,
    Phone,
    Send,
    Share2,
    Users,
} from 'lucide-react';
import { toast } from 'sonner';
import { store as volunteerStore } from '@/actions/App/Http/Controllers/VolunteerController';
import { PhotoPlaceholder } from '@/components/campaign/photo-placeholder';
import { SectionHeading } from '@/components/campaign/section-heading';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CAMPAIGN, SOCIAL_CHANNELS, UPCOMING_EVENTS } from '@/data/campaign';

type Option = {
    value: string;
    label: string;
};

type GetInvolvedProps = {
    wards: string[];
    roles: Option[];
};

export default function GetInvolved({ wards, roles }: GetInvolvedProps) {
    const { flash } = usePage().props;

    const form = useForm({
        name: '',
        phone: '',
        email: '',
        ward: '',
        role: '',
        message: '',
        consent_given: false,
    });

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.submit(volunteerStore(), {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                toast.success('Welcome to the movement!');
            },
        });
    };

    return (
        <>
            <Head title="Get Involved & Contact" />

            {/* Header */}
            <section className="bg-campaign-pattern bg-brand-navy py-14 text-white sm:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <span className="inline-flex items-center rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold tracking-wider uppercase">
                        Join the Movement
                    </span>
                    <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">
                        Get Involved & Contact
                    </h1>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-100">
                        Stand with Hon. Victor Kanyari, “The Voice of Hope”, for
                        a stronger, better-served Kasarani in 2027.
                    </p>
                </div>
            </section>

            {/* March Nominations Callout */}
            <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
                <div className="rounded-3xl border-2 border-brand-orange bg-brand-orange-soft p-6 sm:p-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-4">
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-orange text-white shadow-sm">
                                <Megaphone className="size-6" />
                            </span>
                            <div>
                                <p className="text-xs font-bold tracking-wider text-brand-orange-hover uppercase">
                                    Important Civic Reminder
                                </p>
                                <h2 className="mt-1 text-2xl font-bold text-brand-navy">
                                    {CAMPAIGN.nominations.heading}
                                </h2>
                                <p className="mt-1.5 text-sm leading-relaxed text-slate-800 sm:text-base">
                                    {CAMPAIGN.nominations.callToAction}{' '}
                                    <span className="rounded-md bg-white px-2 py-0.5 text-xs font-bold text-brand-navy ring-1 ring-brand-orange/40 sm:text-sm">
                                        {
                                            CAMPAIGN.nominations
                                                .detailsPlaceholder
                                        }
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Volunteer Form + Contact Details */}
            <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
                {/* Volunteer Sign-up */}
                <div className="lg:col-span-7">
                    <SectionHeading
                        eyebrow="Volunteer Sign-Up"
                        title="Help Build Hope in Your Ward"
                        description="Sign up to volunteer with the Kasarani 2027 campaign team. Your details stay private inside the campaign dashboard."
                    />

                    {flash?.volunteerSuccess && (
                        <div
                            role="status"
                            className="animate-pop-in mt-6 flex items-start gap-3 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4 text-emerald-950"
                        >
                            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
                            <p className="text-sm font-medium">
                                {flash.volunteerSuccess}
                            </p>
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="mt-6 space-y-5 rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-7"
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="vol-name">
                                    Full Name{' '}
                                    <span className="text-red-600">*</span>
                                </Label>
                                <Input
                                    id="vol-name"
                                    type="text"
                                    required
                                    autoComplete="name"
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
                                <Label htmlFor="vol-phone">
                                    Phone / WhatsApp{' '}
                                    <span className="text-red-600">*</span>
                                </Label>
                                <Input
                                    id="vol-phone"
                                    type="tel"
                                    required
                                    autoComplete="tel"
                                    placeholder="07XX XXX XXX"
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

                        <div className="space-y-2">
                            <Label htmlFor="vol-email">
                                Email{' '}
                                <span className="font-normal text-slate-500">
                                    (optional)
                                </span>
                            </Label>
                            <Input
                                id="vol-email"
                                type="email"
                                autoComplete="email"
                                value={form.data.email}
                                onChange={(e) =>
                                    form.setData('email', e.target.value)
                                }
                                className="h-11 rounded-xl"
                            />
                            {form.errors.email && (
                                <p className="text-xs font-medium text-red-600">
                                    {form.errors.email}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="vol-ward">
                                    Ward <span className="text-red-600">*</span>
                                </Label>
                                <select
                                    id="vol-ward"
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
                                <Label htmlFor="vol-role">
                                    How You’d Like to Help{' '}
                                    <span className="text-red-600">*</span>
                                </Label>
                                <select
                                    id="vol-role"
                                    required
                                    value={form.data.role}
                                    onChange={(e) =>
                                        form.setData('role', e.target.value)
                                    }
                                    className="flex h-11 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-brand-navy focus:ring-2 focus:ring-ring focus:outline-none"
                                >
                                    <option value="">Select a role</option>
                                    {roles.map((role) => (
                                        <option
                                            key={role.value}
                                            value={role.value}
                                        >
                                            {role.label}
                                        </option>
                                    ))}
                                </select>
                                {form.errors.role && (
                                    <p className="text-xs font-medium text-red-600">
                                        {form.errors.role}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="vol-message">
                                Availability or Skills{' '}
                                <span className="font-normal text-slate-500">
                                    (optional)
                                </span>
                            </Label>
                            <textarea
                                id="vol-message"
                                rows={3}
                                placeholder="Let us know when you’re available or any way you’d like to support."
                                value={form.data.message}
                                onChange={(e) =>
                                    form.setData('message', e.target.value)
                                }
                                className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-brand-navy focus:ring-2 focus:ring-ring focus:outline-none"
                            />
                            {form.errors.message && (
                                <p className="text-xs font-medium text-red-600">
                                    {form.errors.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex items-start gap-3">
                                <Checkbox
                                    id="vol-consent"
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
                                    htmlFor="vol-consent"
                                    className="cursor-pointer text-sm leading-relaxed font-normal text-slate-700"
                                >
                                    I consent to the campaign team contacting me
                                    about volunteering and community events. My
                                    details will never be published publicly.{' '}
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
                            className="h-12 w-full rounded-full bg-brand-navy text-base font-bold text-white hover:bg-brand-orange sm:w-auto sm:px-8"
                        >
                            <Send className="mr-2 size-4" />
                            {form.processing
                                ? 'Sending...'
                                : 'Join as a Volunteer'}
                        </Button>
                    </form>
                </div>

                {/* Contact, WhatsApp & Socials */}
                <div className="space-y-6 lg:col-span-5">
                    <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-sm">
                        <PhotoPlaceholder
                            src={CAMPAIGN.meetingPhoto.src}
                            alt={CAMPAIGN.meetingPhoto.alt}
                            label="Campaign Office Meeting"
                            aspectClassName="aspect-[16/10]"
                            imageClassName="object-center"
                        />
                        <p className="px-5 py-3 text-xs font-medium text-slate-600">
                            Residents and supporters gathered at an office
                            meeting.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-brand-navy p-6 text-white shadow-lg sm:p-7">
                        <h2 className="text-xl font-bold">
                            Contact the Campaign Office
                        </h2>
                        <p className="mt-1.5 text-sm text-blue-100/85">
                            Placeholders are shown until official numbers and
                            links are confirmed.
                        </p>

                        <div className="mt-6 space-y-4 text-sm">
                            <div className="flex items-start gap-3">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                                    <MessageCircle className="size-5" />
                                </span>
                                <div>
                                    <p className="font-bold">WhatsApp</p>
                                    {CAMPAIGN.contact.whatsappNumber ? (
                                        <a
                                            href={`https://wa.me/${CAMPAIGN.contact.whatsappNumber}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-emerald-300 underline"
                                        >
                                            Chat on WhatsApp
                                        </a>
                                    ) : (
                                        <p className="text-blue-100/80">
                                            {
                                                CAMPAIGN.contact
                                                    .whatsappPlaceholder
                                            }
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                                    <Phone className="size-4" />
                                </span>
                                <div>
                                    <p className="font-bold">Phone</p>
                                    <p className="text-blue-100/80">
                                        {CAMPAIGN.contact.phone}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                                    <Mail className="size-4" />
                                </span>
                                <div>
                                    <p className="font-bold">Email</p>
                                    <p className="text-blue-100/80">
                                        {CAMPAIGN.contact.email}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                                    <MapPin className="size-4" />
                                </span>
                                <div>
                                    <p className="font-bold">Campaign Office</p>
                                    <p className="text-blue-100/80">
                                        {CAMPAIGN.contact.officeAddress}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Social Media Channels */}
                    <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-2">
                            <Share2 className="size-5 text-brand-orange-hover" />
                            <h2 className="text-lg font-bold text-brand-navy">
                                Social Media
                            </h2>
                        </div>
                        <ul className="mt-4 space-y-2.5">
                            {SOCIAL_CHANNELS.map((channel) => (
                                <li
                                    key={channel.id}
                                    className="flex items-center justify-between gap-2 rounded-2xl border border-dashed border-slate-300 bg-brand-sky/50 px-4 py-3 text-sm"
                                >
                                    <span className="font-bold text-brand-navy">
                                        {channel.name}
                                    </span>
                                    {channel.url ? (
                                        <a
                                            href={channel.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="font-semibold text-brand-orange-hover underline"
                                        >
                                            {channel.handle}
                                        </a>
                                    ) : (
                                        <span className="text-xs text-slate-600">
                                            {channel.handle}
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Upcoming Events */}
            <section className="bg-brand-sky py-14 sm:py-16">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Events"
                        title="Upcoming Community Events"
                        description="Add confirmed rallies, ward forums, and youth meet-ups below."
                    />

                    <div className="mt-8 grid gap-6 md:grid-cols-3">
                        {UPCOMING_EVENTS.map((event) => (
                            <article
                                key={event.id}
                                className="flex flex-col rounded-3xl border border-border bg-white p-6 shadow-sm"
                            >
                                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-brand-orange-hover uppercase">
                                    <Calendar className="size-4" />
                                    <span>
                                        {event.date} • {event.time}
                                    </span>
                                </div>
                                <h3 className="mt-3 text-lg font-bold text-brand-navy">
                                    {event.title}
                                </h3>
                                <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                                    <MapPin className="size-3.5 text-brand-blue" />
                                    {event.location}
                                </p>
                                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                                    {event.description}
                                </p>
                                <div className="mt-auto pt-4">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue">
                                        <Users className="size-3.5" />
                                        Open to Kasarani residents
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
