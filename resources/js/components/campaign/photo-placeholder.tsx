import { Camera, Film } from 'lucide-react';
import { cn } from '@/lib/utils';

type PhotoPlaceholderProps = {
    src?: string | null;
    alt: string;
    label: string;
    hint?: string;
    kind?: 'photo' | 'video';
    tone?: 'navy' | 'blue' | 'orange' | 'light';
    className?: string;
    aspectClassName?: string;
    imageClassName?: string;
    priority?: boolean;
};

const toneStyles: Record<NonNullable<PhotoPlaceholderProps['tone']>, string> = {
    navy: 'bg-brand-navy text-white border-white/15',
    blue: 'bg-brand-blue text-white border-white/15',
    orange: 'bg-gradient-to-br from-brand-navy via-brand-blue to-[#9a3412] text-white border-white/15',
    light: 'bg-brand-sky text-brand-navy border-dashed border-brand-blue/35',
};

export function PhotoPlaceholder({
    src,
    alt,
    label,
    hint,
    kind = 'photo',
    tone = 'light',
    className,
    aspectClassName = 'aspect-[16/10]',
    imageClassName = 'object-center',
    priority = false,
}: PhotoPlaceholderProps) {
    if (src) {
        return (
            <div
                className={cn(
                    'relative overflow-hidden bg-brand-navy',
                    aspectClassName,
                    className,
                )}
            >
                <img
                    src={src}
                    alt={alt}
                    loading={priority ? 'eager' : 'lazy'}
                    decoding="async"
                    className={cn('size-full object-cover', imageClassName)}
                />
                {kind === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-brand-navy/35">
                        <span className="flex size-14 items-center justify-center rounded-full bg-brand-orange text-white shadow-lg">
                            <Film className="size-6" />
                        </span>
                    </div>
                )}
            </div>
        );
    }

    const Icon = kind === 'video' ? Film : Camera;
    const isLight = tone === 'light';

    return (
        <div
            role="img"
            aria-label={alt}
            className={cn(
                'bg-campaign-pattern relative flex flex-col items-center justify-center overflow-hidden border p-5 text-center',
                aspectClassName,
                toneStyles[tone],
                className,
            )}
        >
            <span
                className={cn(
                    'mb-2.5 flex size-12 items-center justify-center rounded-2xl',
                    isLight
                        ? 'bg-brand-orange/15 text-brand-orange-hover'
                        : 'bg-white/15 text-brand-orange',
                )}
            >
                <Icon className="size-6" />
            </span>
            <p
                className={cn(
                    'max-w-xs text-sm font-bold tracking-tight',
                    isLight ? 'text-brand-navy' : 'text-white',
                )}
            >
                {label}
            </p>
            {hint && (
                <p
                    className={cn(
                        'mt-1.5 max-w-sm text-xs leading-relaxed',
                        isLight ? 'text-slate-600' : 'text-white/75',
                    )}
                >
                    {hint}
                </p>
            )}
        </div>
    );
}
