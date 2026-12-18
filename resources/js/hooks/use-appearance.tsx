import { useCallback, useEffect, useState } from 'react';

export type Appearance = 'light' | 'dark' | 'system';

const prefersDark = () => {
    if (typeof window === 'undefined') {
        return false;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const getStoredAppearance = (): Appearance => {
    if (typeof window === 'undefined') {
        return 'system';
    }

    try {
        const stored = localStorage.getItem('appearance');
        if (stored === 'light' || stored === 'dark') {
            return stored;
        }
    } catch {
        // Ignore storage restrictions
    }

    return 'system';
};

const applyTheme = (appearance: Appearance) => {
    if (typeof document === 'undefined') {
        return;
    }

    const isDark = appearance === 'dark' || (appearance === 'system' && prefersDark());
    document.documentElement.classList.toggle('dark', isDark);

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
        meta.setAttribute('content', appearance === 'system' ? 'light dark' : appearance);
    }
};

const mediaQuery = () => (typeof window === 'undefined' ? null : window.matchMedia('(prefers-color-scheme: dark)'));

const handleSystemThemeChange = () => {
    applyTheme(getStoredAppearance());
};

export function initializeTheme() {
    applyTheme(getStoredAppearance());
    mediaQuery()?.addEventListener('change', handleSystemThemeChange);
}

export function useAppearance() {
    const [appearance, setAppearance] = useState<Appearance>(() => getStoredAppearance());
    const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(() => {
        const current = getStoredAppearance();
        if (current === 'dark') return 'dark';
        if (current === 'light') return 'light';
        return prefersDark() ? 'dark' : 'light';
    });

    const syncResolved = useCallback((mode: Appearance) => {
        setResolvedTheme(mode === 'dark' || (mode === 'system' && prefersDark()) ? 'dark' : 'light');
    }, []);

    const updateAppearance = useCallback(
        (mode: Appearance) => {
            setAppearance(mode);
            syncResolved(mode);

            try {
                if (mode === 'system') {
                    localStorage.removeItem('appearance');
                } else {
                    localStorage.setItem('appearance', mode);
                }
            } catch {
                // Apply theme even if storage is blocked
            }

            applyTheme(mode);
        },
        [syncResolved],
    );

    const toggleTheme = useCallback(() => {
        const systemIsDark = prefersDark();
        const target: 'light' | 'dark' = resolvedTheme === 'dark' ? 'light' : 'dark';
        const matchesSystem = (target === 'dark') === systemIsDark;

        updateAppearance(matchesSystem ? 'system' : target);
    }, [resolvedTheme, updateAppearance]);

    useEffect(() => {
        const current = getStoredAppearance();
        setAppearance(current);
        syncResolved(current);
        applyTheme(current);

        const mq = mediaQuery();
        const onMediaChange = () => {
            const latest = getStoredAppearance();
            applyTheme(latest);
            syncResolved(latest);
        };
        const onStorage = (event: StorageEvent) => {
            if (event.key === 'appearance') {
                const latest = getStoredAppearance();
                setAppearance(latest);
                syncResolved(latest);
                applyTheme(latest);
            }
        };

        mq?.addEventListener('change', onMediaChange);
        window.addEventListener('storage', onStorage);

        return () => {
            mq?.removeEventListener('change', onMediaChange);
            window.removeEventListener('storage', onStorage);
        };
    }, [syncResolved]);

    return { appearance, resolvedTheme, updateAppearance, toggleTheme } as const;
}
