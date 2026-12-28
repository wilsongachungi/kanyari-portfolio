import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import CampaignLayout from '@/layouts/campaign-layout';
import SettingsLayout from '@/layouts/settings/layout';

const publicCampaignPages = new Set([
    'welcome',
    'about',
    'agenda',
    'community-work',
    'gallery',
    'report-issue',
    'get-involved',
]);

void createInertiaApp({
    title: (title) =>
        title
            ? `${title} — Hon. Victor Kanyari | Kasarani 2027`
            : 'Hon. Victor Kanyari — The Voice of Hope | Kasarani 2027',
    layout: (name) => {
        switch (true) {
            case publicCampaignPages.has(name):
                return CampaignLayout;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}
                <Toaster />
            </TooltipProvider>
        );
    },
    progress: {
        color: '#F97316',
    },
});

// This will set light / dark mode on load...
initializeTheme();
