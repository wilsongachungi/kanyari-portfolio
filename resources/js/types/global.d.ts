import type { Auth } from '@/types/auth';

export type FlashMessages = {
    submittedReference?: string | null;
    volunteerSuccess?: string | null;
    success?: string | null;
};

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebarOpen: boolean;
            flash: FlashMessages;
            [key: string]: unknown;
        };
    }
}
