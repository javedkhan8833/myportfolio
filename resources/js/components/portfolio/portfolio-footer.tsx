import { type ProfileSetting } from '@/types';

interface PortfolioFooterProps {
    profile: ProfileSetting;
}

export function PortfolioFooter({ profile }: PortfolioFooterProps) {
    const year = new Date().getFullYear();

    return (
        <footer className="border-border/80 bg-muted/20 border-t py-10">
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-sm sm:flex-row sm:items-center">
                <div className="space-y-1">
                    <p className="text-foreground font-medium">
                        &copy; {year} {profile.full_name}
                    </p>
                    <p className="text-muted-foreground text-xs">
                        {profile.footer_text || 'Crafted with Laravel, React & shadcn/ui.'}
                    </p>
                </div>

                <div className="text-muted-foreground flex flex-wrap items-center gap-5">
                    <a href="/#projects" className="hover:text-foreground transition-colors">
                        Projects
                    </a>
                    <a href="/#certifications" className="hover:text-foreground transition-colors">
                        Certifications
                    </a>
                    {profile.services && profile.services.length > 0 && (
                        <a href="/#services" className="hover:text-foreground transition-colors">
                            Services
                        </a>
                    )}
                    <a href="/#about" className="hover:text-foreground transition-colors">
                        About
                    </a>
                    <a href="/#contact" className="hover:text-foreground transition-colors">
                        Contact
                    </a>
                </div>
            </div>
        </footer>
    );
}
