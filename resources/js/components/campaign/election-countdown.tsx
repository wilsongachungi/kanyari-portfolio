import { Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CAMPAIGN } from '@/data/campaign';

type TimeLeft = {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    passed: boolean;
};

function computeTimeLeft(targetIso: string): TimeLeft {
    const targetMs = new Date(targetIso).getTime();
    const nowMs = Date.now();
    const diff = targetMs - nowMs;

    if (diff <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return { days, hours, minutes, seconds, passed: false };
}

function pad(value: number): string {
    return String(value).padStart(2, '0');
}

export function ElectionCountdown() {
    const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

    useEffect(() => {
        const update = () => {
            setTimeLeft(computeTimeLeft(CAMPAIGN.electionDateIso));
        };

        update();
        const intervalId = window.setInterval(update, 1000);

        return () => window.clearInterval(intervalId);
    }, []);

    const units = timeLeft
        ? [
              { label: 'Days', value: String(timeLeft.days) },
              { label: 'Hours', value: pad(timeLeft.hours) },
              { label: 'Mins', value: pad(timeLeft.minutes) },
              { label: 'Secs', value: pad(timeLeft.seconds) },
          ]
        : [
              { label: 'Days', value: '—' },
              { label: 'Hours', value: '—' },
              { label: 'Mins', value: '—' },
              { label: 'Secs', value: '—' },
          ];

    return (
        <section
            aria-label="Countdown to Kenya General Election"
            className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6 lg:px-8"
        >
            <div className="relative z-10 overflow-hidden rounded-3xl bg-brand-navy p-5 text-white shadow-xl ring-4 ring-white sm:p-7">
                <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">
                    <div className="text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 rounded-full bg-brand-orange/20 px-3 py-1 text-xs font-bold tracking-wider text-orange-300 uppercase">
                            <Calendar className="size-3.5" />
                            General Election • {CAMPAIGN.electionDateLabel}
                        </div>
                        <h2 className="mt-2.5 text-xl font-bold tracking-tight sm:text-2xl">
                            {timeLeft?.passed
                                ? 'Election Day Is Here — Kasarani Decides!'
                                : 'Counting Down to Kasarani’s Future'}
                        </h2>
                        <p className="mt-1 text-sm text-blue-100/85">
                            Kenya General Election (East Africa Time, UTC+3)
                        </p>
                    </div>

                    <div
                        className="grid w-full max-w-md grid-cols-4 gap-2 sm:gap-3"
                        aria-live="off"
                    >
                        {units.map((unit) => (
                            <div
                                key={unit.label}
                                className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-2 py-3 sm:py-4"
                            >
                                <span className="text-2xl leading-none font-bold tabular-nums sm:text-3xl">
                                    {unit.value}
                                </span>
                                <span className="mt-1.5 text-[11px] font-semibold tracking-wider text-orange-300 uppercase">
                                    {unit.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
