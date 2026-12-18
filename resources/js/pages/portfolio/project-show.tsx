import { PortfolioFooter } from '@/components/portfolio/portfolio-footer';
import { PortfolioHeader } from '@/components/portfolio/portfolio-header';
import { ProjectCard } from '@/components/portfolio/project-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { getAccentTheme } from '@/lib/accent-theme';
import { type ProfileSetting, type Project } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, Github, Maximize2, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';

interface ProjectShowProps {
    profile: ProfileSetting;
    project: Project;
    relatedProjects: Project[];
}

export default function ProjectShow({ profile, project, relatedProjects }: ProjectShowProps) {
    const paragraphs = project.description.split(/\n\n+/).filter(Boolean);
    const theme = getAccentTheme(profile.accent_color);

    const gallery = useMemo(() => {
        const items: string[] = [];
        if (project.image_url) {
            items.push(project.image_url);
        }
        for (const shot of project.screenshots ?? []) {
            if (shot && !items.includes(shot)) {
                items.push(shot);
            }
        }
        return items;
    }, [project.image_url, project.screenshots]);

    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);

    const activeImage = gallery[activeIndex] ?? null;

    const showPrev = () => {
        setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
    };

    const showNext = () => {
        setActiveIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="bg-background text-foreground relative min-h-screen overflow-x-clip">
            <Head title={`${project.title} — ${profile.site_name || profile.full_name}`} />

            <PortfolioHeader profile={profile} />

            <div className="pointer-events-none absolute inset-x-0 top-16 -z-10 h-[360px] overflow-hidden">
                <div className="bg-grid-pattern absolute inset-0 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
                <div
                    className={`bg-radial absolute -top-24 left-1/2 h-[300px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-b blur-3xl ${theme.heroGlow}`}
                />
            </div>

            <main id="main-content" className="mx-auto max-w-6xl px-6 py-12 md:py-20">
                <div className="mb-8">
                    <Button asChild variant="ghost" size="sm" className="-ml-3">
                        <Link href="/#projects">
                            <ArrowLeft className="mr-1.5 size-4" />
                            Back to projects
                        </Link>
                    </Button>
                </div>

                <article className="space-y-10">
                    <header className="max-w-3xl space-y-5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                            <Badge variant="outline">{project.category}</Badge>
                            {project.featured && (
                                <Badge className={`border ${theme.softBadge}`}>
                                    <Sparkles className="mr-1 size-3" />
                                    Featured
                                </Badge>
                            )}
                            {project.completed_at && <span className="text-muted-foreground tabular-nums">{project.completed_at}</span>}
                        </div>

                        <h1 className="text-foreground text-3xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
                        <p className="text-muted-foreground text-lg leading-relaxed">{project.summary}</p>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                            {project.live_url && (
                                <Button asChild className={theme.primaryButton}>
                                    <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                                        <ExternalLink className="mr-2 size-4" />
                                        Visit live site
                                    </a>
                                </Button>
                            )}
                            {project.repo_url && (
                                <Button asChild variant="outline">
                                    <a href={project.repo_url} target="_blank" rel="noopener noreferrer">
                                        <Github className="mr-2 size-4" />
                                        View source
                                    </a>
                                </Button>
                            )}
                        </div>
                    </header>

                    {/* Interactive UI Screenshots Gallery */}
                    {activeImage && (
                        <section aria-label="Project UI screenshots" className="space-y-4">
                            <div className="border-border/80 bg-card overflow-hidden rounded-2xl border shadow-xl">
                                {/* Sleek Browser Window Top Bar */}
                                <div className="border-border/70 bg-muted/40 flex items-center justify-between border-b px-4 py-2.5">
                                    <div className="flex items-center gap-1.5" aria-hidden="true">
                                        <span className="size-2.5 rounded-full bg-rose-400/80" />
                                        <span className="size-2.5 rounded-full bg-amber-400/80" />
                                        <span className="size-2.5 rounded-full bg-emerald-400/80" />
                                    </div>
                                    <span className="text-muted-foreground truncate px-4 text-xs">
                                        {project.title} — UI Preview {gallery.length > 1 ? `(${activeIndex + 1} / ${gallery.length})` : ''}
                                    </span>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="h-7 px-2 text-xs"
                                        onClick={() => setLightboxOpen(true)}
                                    >
                                        <Maximize2 className="mr-1.5 size-3.5" />
                                        Expand
                                    </Button>
                                </div>

                                <div className="bg-muted/20 group relative aspect-[16/9] w-full overflow-hidden">
                                    <img
                                        src={activeImage}
                                        alt={`${project.title} screenshot ${activeIndex + 1}`}
                                        onClick={() => setLightboxOpen(true)}
                                        className="size-full cursor-zoom-in object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                                    />

                                    {gallery.length > 1 && (
                                        <>
                                            <Button
                                                type="button"
                                                variant="secondary"
                                                size="icon"
                                                onClick={showPrev}
                                                aria-label="Previous screenshot"
                                                className="bg-background/85 hover:bg-background absolute top-1/2 left-3 -translate-y-1/2 rounded-full shadow-md backdrop-blur-md"
                                            >
                                                <ChevronLeft className="size-4" />
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="secondary"
                                                size="icon"
                                                onClick={showNext}
                                                aria-label="Next screenshot"
                                                className="bg-background/85 hover:bg-background absolute top-1/2 right-3 -translate-y-1/2 rounded-full shadow-md backdrop-blur-md"
                                            >
                                                <ChevronRight className="size-4" />
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </div>

                            {gallery.length > 1 && (
                                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                                    {gallery.map((url, idx) => (
                                        <button
                                            key={url}
                                            type="button"
                                            onClick={() => setActiveIndex(idx)}
                                            aria-label={`View screenshot ${idx + 1}`}
                                            aria-current={idx === activeIndex ? 'true' : undefined}
                                            className={`aspect-[16/10] overflow-hidden rounded-lg border transition-all ${
                                                idx === activeIndex
                                                    ? 'border-foreground ring-ring ring-2 ring-offset-2 ring-offset-background'
                                                    : 'border-border/70 opacity-70 hover:opacity-100'
                                            }`}
                                        >
                                            <img src={url} alt={`${project.title} thumbnail ${idx + 1}`} className="size-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </section>
                    )}

                    <Separator />

                    <div className="grid gap-10 lg:grid-cols-3">
                        <div className="space-y-4 lg:col-span-2">
                            <h2 className="text-foreground text-xl font-semibold tracking-tight">Case Study Overview</h2>
                            <div className="text-muted-foreground space-y-4 text-base leading-relaxed">
                                {paragraphs.map((paragraph, index) => (
                                    <p key={index} className="whitespace-pre-line">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>

                        <aside className="space-y-6">
                            <Card className="border-border/80 overflow-hidden">
                                <div className={`bg-gradient-to-r h-1 w-full ${theme.topAccentBar}`} />
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-sm font-semibold">Technology Stack</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech_stack?.map((tech) => (
                                            <Badge key={tech} variant="secondary" className="text-xs font-normal">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </aside>
                    </div>
                </article>

                {relatedProjects.length > 0 && (
                    <>
                        <Separator className="my-16" />
                        <section aria-labelledby="related-heading" className="space-y-6">
                            <h2 id="related-heading" className="text-foreground text-2xl font-semibold tracking-tight">
                                More Projects
                            </h2>
                            <div className="grid gap-6 md:grid-cols-2">
                                {relatedProjects.slice(0, 2).map((item) => (
                                    <ProjectCard key={item.id} project={item} accentColor={profile.accent_color} />
                                ))}
                            </div>
                        </section>
                    </>
                )}
            </main>

            {/* Fullscreen Lightbox */}
            <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
                <DialogContent className="max-w-5xl p-3 sm:p-4">
                    <DialogTitle className="sr-only">
                        {project.title} screenshot {activeIndex + 1}
                    </DialogTitle>
                    {activeImage && (
                        <div className="relative">
                            <img
                                src={activeImage}
                                alt={`${project.title} full-size screenshot ${activeIndex + 1}`}
                                className="max-h-[82vh] w-full rounded-lg object-contain"
                            />
                            {gallery.length > 1 && (
                                <div className="mt-3 flex items-center justify-between">
                                    <Button type="button" variant="outline" size="sm" onClick={showPrev}>
                                        <ChevronLeft className="mr-1 size-4" />
                                        Previous
                                    </Button>
                                    <span className="text-muted-foreground text-xs tabular-nums">
                                        {activeIndex + 1} of {gallery.length}
                                    </span>
                                    <Button type="button" variant="outline" size="sm" onClick={showNext}>
                                        Next
                                        <ChevronRight className="ml-1 size-4" />
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            <PortfolioFooter profile={profile} />
        </div>
    );
}
