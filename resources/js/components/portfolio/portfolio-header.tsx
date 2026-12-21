import { Button } from '@/components/ui/button';
import { useAppearance } from '@/hooks/use-appearance';
import { getAccentTheme } from '@/lib/accent-theme';
import { type ProfileSetting, type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, FileText, Moon, Sun } from 'lucide-react';

interface PortfolioHeaderProps {
    profile: ProfileSetting;
}

export function PortfolioHeader({ profile }: PortfolioHeaderProps) {
    const { auth } = usePage<SharedData>().props;
    const { resolvedTheme, toggleTheme } = useAppearance();
    const theme = getAccentTheme(profile.accent_color);

    const initials = profile.full_name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('');

    return (
        <>
            <a
                href="#main-content"
                className="bg-primary text-primary-foreground focus:not-sr-only sr-only fixed top-3 left-3 z-50 rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-ring"
            >
                Skip to content
            </a>

            <header className="border-border/70 bg-background/75 sticky top-0 z-40 border-b backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
                    <Link href={route('home')} className="text-foreground group flex items-center gap-2.5 text-sm font-semibold tracking-tight">
                        <span
                            className={`inline-flex size-8 items-center justify-center rounded-lg text-xs font-bold transition-transform duration-200 group-hover:scale-105 ${theme.brandBadge}`}
                        >
                            {initials || 'P'}
                        </span>
                        <div className="flex flex-col leading-tight">
                            <span>{profile.full_name}</span>
                            {profile.role_title && <span className="text-muted-foreground hidden text-[11px] font-normal sm:inline">{profile.role_title}</span>}
                        </div>
                    </Link>

                    <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-sm md:flex">
                        <a href="/#projects" className="text-muted-foreground hover:text-foreground font-medium transition-colors">
                            Projects
                        </a>
                        <a href="/#certifications" className="text-muted-foreground hover:text-foreground font-medium transition-colors">
                            Certifications
                        </a>
                        {profile.services && profile.services.length > 0 && (
                            <a href="/#services" className="text-muted-foreground hover:text-foreground font-medium transition-colors">
                                Services
                            </a>
                        )}
                        <a href="/#about" className="text-muted-foreground hover:text-foreground font-medium transition-colors">
                            About
                        </a>
                        <a href="/#contact" className="text-muted-foreground hover:text-foreground font-medium transition-colors">
                            Contact
                        </a>
                    </nav>

                    <div className="flex items-center gap-2">
                        {profile.resume_url && (
                            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                                <a href={profile.resume_url} target="_blank" rel="noopener noreferrer">
                                    <FileText className="mr-1.5 size-3.5" />
                                    Resume
                                </a>
                            </Button>
                        )}

                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={toggleTheme}
                            aria-label={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                            title={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                        >
                            {resolvedTheme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
                        </Button>

                        {auth?.user ? (
                            <Button asChild variant="outline" size="sm">
                                <Link href={route('dashboard')}>
                                    Dashboard
                                    <ArrowUpRight className="ml-1 size-3.5" />
                                </Link>
                            </Button>
                        ) : (
                            <Button asChild variant="outline" size="sm">
                                <Link href={route('login')}>Admin</Link>
                            </Button>
                        )}
                    </div>
                </div>
            </header>
        </>
    );
}
