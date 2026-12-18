import { type AccentColor } from '@/types';

export interface AccentTheme {
    label: string;
    swatch: string;
    heroGlow: string;
    gradientText: string;
    brandBadge: string;
    primaryButton: string;
    softBadge: string;
    iconBox: string;
    cardHoverBorder: string;
    coverGradient: string;
    topAccentBar: string;
}

export const ACCENT_THEMES: Record<AccentColor, AccentTheme> = {
    indigo: {
        label: 'Indigo',
        swatch: 'bg-indigo-500',
        heroGlow: 'from-indigo-500/20 via-blue-500/10 to-transparent dark:from-indigo-500/25 dark:via-blue-500/10',
        gradientText: 'from-indigo-600 via-blue-600 to-cyan-500 dark:from-indigo-400 dark:via-blue-400 dark:to-cyan-300',
        brandBadge: 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-sm shadow-indigo-500/30',
        primaryButton: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/25 hover:from-indigo-500 hover:to-blue-500',
        softBadge: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
        iconBox: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400 ring-1 ring-indigo-500/20',
        cardHoverBorder: 'hover:border-indigo-500/40 dark:hover:border-indigo-400/40',
        coverGradient: 'from-indigo-500/20 via-blue-500/10 to-cyan-500/15 dark:from-indigo-500/25 dark:via-blue-500/15 dark:to-cyan-500/15',
        topAccentBar: 'from-indigo-500 via-blue-500 to-cyan-500',
    },
    violet: {
        label: 'Violet',
        swatch: 'bg-violet-500',
        heroGlow: 'from-violet-500/20 via-fuchsia-500/10 to-transparent dark:from-violet-500/25 dark:via-fuchsia-500/10',
        gradientText: 'from-violet-600 via-purple-600 to-fuchsia-500 dark:from-violet-400 dark:via-purple-400 dark:to-fuchsia-300',
        brandBadge: 'bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-sm shadow-violet-500/30',
        primaryButton: 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/25 hover:from-violet-500 hover:to-fuchsia-500',
        softBadge: 'border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300',
        iconBox: 'bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400 ring-1 ring-violet-500/20',
        cardHoverBorder: 'hover:border-violet-500/40 dark:hover:border-violet-400/40',
        coverGradient: 'from-violet-500/20 via-purple-500/10 to-fuchsia-500/15 dark:from-violet-500/25 dark:via-purple-500/15 dark:to-fuchsia-500/15',
        topAccentBar: 'from-violet-500 via-purple-500 to-fuchsia-500',
    },
    emerald: {
        label: 'Emerald',
        swatch: 'bg-emerald-500',
        heroGlow: 'from-emerald-500/20 via-teal-500/10 to-transparent dark:from-emerald-500/25 dark:via-teal-500/10',
        gradientText: 'from-emerald-600 via-teal-600 to-cyan-500 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-300',
        brandBadge: 'bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-sm shadow-emerald-500/30',
        primaryButton: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/25 hover:from-emerald-500 hover:to-teal-500',
        softBadge: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
        iconBox: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400 ring-1 ring-emerald-500/20',
        cardHoverBorder: 'hover:border-emerald-500/40 dark:hover:border-emerald-400/40',
        coverGradient: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/15 dark:from-emerald-500/25 dark:via-teal-500/15 dark:to-cyan-500/15',
        topAccentBar: 'from-emerald-500 via-teal-500 to-cyan-500',
    },
    amber: {
        label: 'Amber',
        swatch: 'bg-amber-500',
        heroGlow: 'from-amber-500/20 via-orange-500/10 to-transparent dark:from-amber-500/25 dark:via-orange-500/10',
        gradientText: 'from-amber-600 via-orange-600 to-rose-500 dark:from-amber-400 dark:via-orange-400 dark:to-rose-300',
        brandBadge: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm shadow-amber-500/30',
        primaryButton: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25 hover:from-amber-400 hover:to-orange-500',
        softBadge: 'border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300',
        iconBox: 'bg-amber-500/10 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400 ring-1 ring-amber-500/20',
        cardHoverBorder: 'hover:border-amber-500/40 dark:hover:border-amber-400/40',
        coverGradient: 'from-amber-500/20 via-orange-500/10 to-rose-500/15 dark:from-amber-500/25 dark:via-orange-500/15 dark:to-rose-500/15',
        topAccentBar: 'from-amber-500 via-orange-500 to-rose-500',
    },
    rose: {
        label: 'Rose',
        swatch: 'bg-rose-500',
        heroGlow: 'from-rose-500/20 via-pink-500/10 to-transparent dark:from-rose-500/25 dark:via-pink-500/10',
        gradientText: 'from-rose-600 via-pink-600 to-orange-500 dark:from-rose-400 dark:via-pink-400 dark:to-orange-300',
        brandBadge: 'bg-gradient-to-br from-rose-600 to-pink-600 text-white shadow-sm shadow-rose-500/30',
        primaryButton: 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-md shadow-rose-500/25 hover:from-rose-500 hover:to-pink-500',
        softBadge: 'border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300',
        iconBox: 'bg-rose-500/10 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400 ring-1 ring-rose-500/20',
        cardHoverBorder: 'hover:border-rose-500/40 dark:hover:border-rose-400/40',
        coverGradient: 'from-rose-500/20 via-pink-500/10 to-orange-500/15 dark:from-rose-500/25 dark:via-pink-500/15 dark:to-orange-500/15',
        topAccentBar: 'from-rose-500 via-pink-500 to-orange-500',
    },
    sky: {
        label: 'Sky',
        swatch: 'bg-sky-500',
        heroGlow: 'from-sky-500/20 via-cyan-500/10 to-transparent dark:from-sky-500/25 dark:via-cyan-500/10',
        gradientText: 'from-sky-600 via-cyan-600 to-indigo-500 dark:from-sky-400 dark:via-cyan-400 dark:to-indigo-300',
        brandBadge: 'bg-gradient-to-br from-sky-600 to-cyan-600 text-white shadow-sm shadow-sky-500/30',
        primaryButton: 'bg-gradient-to-r from-sky-600 to-cyan-600 text-white shadow-md shadow-sky-500/25 hover:from-sky-500 hover:to-cyan-500',
        softBadge: 'border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300',
        iconBox: 'bg-sky-500/10 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400 ring-1 ring-sky-500/20',
        cardHoverBorder: 'hover:border-sky-500/40 dark:hover:border-sky-400/40',
        coverGradient: 'from-sky-500/20 via-cyan-500/10 to-indigo-500/15 dark:from-sky-500/25 dark:via-cyan-500/15 dark:to-indigo-500/15',
        topAccentBar: 'from-sky-500 via-cyan-500 to-indigo-500',
    },
};

export function getAccentTheme(color?: string | null): AccentTheme {
    if (color && color in ACCENT_THEMES) {
        return ACCENT_THEMES[color as AccentColor];
    }

    return ACCENT_THEMES.indigo;
}
