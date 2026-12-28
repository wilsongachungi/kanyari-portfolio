import { cn } from '@/lib/utils';

type SectionHeadingProps = {
    eyebrow: string;
    title: string;
    description?: string;
    align?: 'left' | 'center';
    invert?: boolean;
    className?: string;
};

export function SectionHeading({
    eyebrow,
    title,
    description,
    align = 'left',
    invert = false,
    className,
}: SectionHeadingProps) {
    return (
        <div
            className={cn(
                align === 'center' && 'mx-auto max-w-2xl text-center',
                className,
            )}
        >
            <p
                className={cn(
                    'text-xs font-bold tracking-[0.14em] uppercase',
                    invert ? 'text-orange-300' : 'text-brand-orange-hover',
                )}
            >
                {eyebrow}
            </p>
            <h2
                className={cn(
                    'mt-2 text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl',
                    invert ? 'text-white' : 'text-brand-navy',
                )}
            >
                {title}
            </h2>
            {description && (
                <p
                    className={cn(
                        'mt-3 text-base leading-relaxed',
                        invert ? 'text-blue-100/90' : 'text-slate-600',
                    )}
                >
                    {description}
                </p>
            )}
        </div>
    );
}
