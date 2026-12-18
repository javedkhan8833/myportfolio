import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { getAccentTheme } from '@/lib/accent-theme';
import { type AccentColor, type Project } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, ExternalLink, Github, ImageIcon, Layers, Sparkles } from 'lucide-react';

interface ProjectCardProps {
    project: Project;
    accentColor?: AccentColor;
}

export function ProjectCard({ project, accentColor }: ProjectCardProps) {
    const theme = getAccentTheme(accentColor);
    const coverImage = project.image_url || project.screenshots?.[0] || null;
    const screenshotCount = project.screenshots?.length ?? 0;

    return (
        <Card
            className={`border-border/80 bg-card/80 group flex h-full flex-col justify-between overflow-hidden backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${theme.cardHoverBorder}`}
        >
            <div>
                {/* Visual Cover Banner */}
                <Link href={route('projects.show', project.slug)} className="relative block aspect-[16/9] w-full overflow-hidden border-b border-border/60">
                    {coverImage ? (
                        <img
                            src={coverImage}
                            alt={`${project.title} UI preview`}
                            loading="lazy"
                            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className={`bg-gradient-to-br relative flex size-full items-center justify-center p-6 ${theme.coverGradient}`}>
                            <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
                            <div className="border-border/60 bg-background/80 relative flex items-center gap-3 rounded-xl border px-4 py-3 shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                                <span className={`inline-flex size-9 items-center justify-center rounded-lg ${theme.iconBox}`}>
                                    <Layers className="size-4" />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-foreground truncate text-sm font-semibold">{project.title}</p>
                                    <p className="text-muted-foreground text-xs">{project.category}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {screenshotCount > 1 && (
                        <div className="bg-background/85 text-foreground border-border/60 absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md">
                            <ImageIcon className="size-3" />
                            <span>{screenshotCount} UI shots</span>
                        </div>
                    )}

                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        {project.featured && (
                            <Badge className={`border backdrop-blur-md text-[11px] font-medium ${theme.softBadge}`}>
                                <Sparkles className="mr-1 size-3" />
                                Featured
                            </Badge>
                        )}
                        {project.completed_at && (
                            <Badge variant="secondary" className="bg-background/80 backdrop-blur-md text-[11px] tabular-nums">
                                {project.completed_at}
                            </Badge>
                        )}
                    </div>
                </Link>

                <CardHeader className="space-y-2 pb-3 pt-5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-muted-foreground font-medium tracking-wider uppercase">{project.category}</span>
                    </div>

                    <div>
                        <Link
                            href={route('projects.show', project.slug)}
                            className="text-foreground group-hover:underline inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight underline-offset-4"
                        >
                            <span>{project.title}</span>
                            <ArrowUpRight className="text-muted-foreground group-hover:text-foreground size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{project.summary}</p>
                    </div>
                </CardHeader>

                <CardContent className="pb-5">
                    {project.tech_stack && project.tech_stack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                            {project.tech_stack.map((tech) => (
                                <Badge key={tech} variant="outline" className="bg-muted/40 text-muted-foreground text-xs font-normal">
                                    {tech}
                                </Badge>
                            ))}
                        </div>
                    )}
                </CardContent>
            </div>

            <CardFooter className="border-border/60 bg-muted/20 flex items-center justify-between border-t py-3 text-xs">
                <Link
                    href={route('projects.show', project.slug)}
                    className="text-foreground hover:opacity-80 inline-flex items-center gap-1 font-medium transition-opacity"
                >
                    <span>Explore case study</span>
                    <ArrowUpRight className="size-3.5" />
                </Link>

                <div className="flex items-center gap-3">
                    {project.repo_url && (
                        <a
                            href={project.repo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                            aria-label={`${project.title} source code`}
                        >
                            <Github className="size-3.5" />
                            <span>Code</span>
                        </a>
                    )}
                    {project.live_url && (
                        <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                            aria-label={`${project.title} live site`}
                        >
                            <ExternalLink className="size-3.5" />
                            <span>Live</span>
                        </a>
                    )}
                </div>
            </CardFooter>
        </Card>
    );
}
