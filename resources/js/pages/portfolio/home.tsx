import { CertificationsSection } from '@/components/portfolio/certifications-section';
import { ContactSection } from '@/components/portfolio/contact-section';
import { PortfolioFooter } from '@/components/portfolio/portfolio-footer';
import { PortfolioHeader } from '@/components/portfolio/portfolio-header';
import { ProjectCard } from '@/components/portfolio/project-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { getAccentTheme } from '@/lib/accent-theme';
import { type Certification, type ProfileSetting, type Project } from '@/types';
import { Head } from '@inertiajs/react';
import { ArrowDownRight, Code2, Cpu, FileText, Layers, Mail, MapPin, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';

interface HomeProps {
    profile: ProfileSetting;
    projects: Project[];
    categories: string[];
    certifications: Certification[];
}

const SERVICE_ICONS = [Layers, Code2, Cpu];

export default function Home({ profile, projects, categories, certifications }: HomeProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const theme = getAccentTheme(profile.accent_color);

    const filteredProjects = useMemo(() => {
        if (selectedCategory === 'All') {
            return projects;
        }
        return projects.filter((project) => project.category === selectedCategory);
    }, [projects, selectedCategory]);

    return (
        <div className="bg-background text-foreground relative min-h-screen overflow-x-clip">
            <Head title={profile.site_name || `${profile.full_name} — Portfolio`} />

            <PortfolioHeader profile={profile} />

            {/* Ambient Hero Backdrop */}
            <div className="pointer-events-none absolute inset-x-0 top-16 -z-10 h-[560px] overflow-hidden">
                <div className="bg-grid-pattern absolute inset-0 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
                <div
                    className={`bg-radial absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-b blur-3xl ${theme.heroGlow}`}
                />
            </div>

            <main id="main-content" className="mx-auto max-w-6xl px-6">
                {/* Hero Section */}
                <section className="py-16 md:py-24 lg:py-28">
                    <div className="grid items-center gap-12 lg:grid-cols-12">
                        <div className="space-y-6 lg:col-span-8">
                            <div className="flex flex-wrap items-center gap-3 text-xs">
                                <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-medium backdrop-blur-sm ${theme.softBadge}`}>
                                    <span className="relative flex size-2" aria-hidden="true">
                                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                                    </span>
                                    {profile.availability_status}
                                </span>
                                {profile.location && (
                                    <span className="text-muted-foreground inline-flex items-center gap-1.5">
                                        <MapPin className="size-3.5" />
                                        {profile.location}
                                    </span>
                                )}
                            </div>

                            <div className="space-y-3">
                                {profile.role_title && (
                                    <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
                                        {profile.full_name} &middot; {profile.role_title}
                                    </p>
                                )}
                                <h1 className="text-foreground text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">
                                    <span className={`bg-gradient-to-r bg-clip-text text-transparent ${theme.gradientText}`}>{profile.headline}</span>
                                </h1>
                            </div>

                            <p className="text-muted-foreground max-w-2xl text-base leading-relaxed sm:text-lg">{profile.bio}</p>

                            <div className="flex flex-wrap items-center gap-3 pt-2">
                                <Button asChild size="lg" className={theme.primaryButton}>
                                    <a href="#contact">
                                        <Mail className="mr-2 size-4" />
                                        Get in touch
                                    </a>
                                </Button>
                                <Button asChild variant="outline" size="lg" className="bg-background/70 backdrop-blur-sm">
                                    <a href="#projects">
                                        Explore projects
                                        <ArrowDownRight className="ml-2 size-4" />
                                    </a>
                                </Button>
                                {profile.resume_url && (
                                    <Button asChild variant="ghost" size="lg">
                                        <a href={profile.resume_url} target="_blank" rel="noopener noreferrer">
                                            <FileText className="mr-2 size-4" />
                                            Resume
                                        </a>
                                    </Button>
                                )}
                            </div>
                        </div>

                        {/* Right Column: Profile Portrait / Identity Card */}
                        <div className="lg:col-span-4">
                            <Card className="border-border/80 bg-card/80 overflow-hidden shadow-lg backdrop-blur-md">
                                <div className={`bg-gradient-to-r h-1.5 w-full ${theme.topAccentBar}`} />
                                <CardContent className="space-y-5 p-6">
                                    <div className="flex items-center gap-4">
                                        {profile.avatar_url ? (
                                            <img
                                                src={profile.avatar_url}
                                                alt={profile.full_name}
                                                className="border-border size-16 rounded-2xl border object-cover shadow-sm"
                                            />
                                        ) : (
                                            <div className={`flex size-16 items-center justify-center rounded-2xl text-xl font-bold ${theme.brandBadge}`}>
                                                {profile.full_name
                                                    .split(' ')
                                                    .filter(Boolean)
                                                    .slice(0, 2)
                                                    .map((p) => p.charAt(0).toUpperCase())
                                                    .join('') || 'P'}
                                            </div>
                                        )}
                                        <div className="min-w-0">
                                            <p className="text-foreground truncate text-base font-semibold">{profile.full_name}</p>
                                            <p className="text-muted-foreground truncate text-xs">{profile.role_title || 'Software Engineer'}</p>
                                        </div>
                                    </div>

                                    {profile.stats && profile.stats.length > 0 && (
                                        <div className="border-border/70 grid grid-cols-3 gap-2 border-t pt-4">
                                            {profile.stats.slice(0, 3).map((stat, idx) => (
                                                <div key={`${stat.label}-${idx}`} className="bg-muted/40 rounded-lg p-2.5 text-center">
                                                    <p className="text-foreground text-lg font-bold tabular-nums">{stat.value}</p>
                                                    <p className="text-muted-foreground mt-0.5 text-[11px] leading-tight">{stat.label}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {profile.skills && profile.skills.length > 0 && (
                                        <div className="border-border/70 flex flex-wrap gap-1.5 border-t pt-4">
                                            {profile.skills.slice(0, 6).map((skill) => (
                                                <Badge key={skill} variant="secondary" className="text-[11px] font-normal">
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Services / Capabilities Section */}
                {profile.services && profile.services.length > 0 && (
                    <>
                        <Separator />
                        <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 py-16 md:py-24">
                            <div className="mb-10 max-w-2xl space-y-3">
                                <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${theme.softBadge}`}>
                                    <Sparkles className="size-3.5" />
                                    <span>Capabilities</span>
                                </div>
                                <h2 id="services-heading" className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
                                    What I bring to your team
                                </h2>
                            </div>

                            <div className="grid gap-6 md:grid-cols-3">
                                {profile.services.map((service, index) => {
                                    const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
                                    return (
                                        <Card
                                            key={`${service.title}-${index}`}
                                            className={`border-border/80 bg-card/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${theme.cardHoverBorder}`}
                                        >
                                            <CardHeader className="space-y-4">
                                                <span className={`inline-flex size-10 items-center justify-center rounded-xl ${theme.iconBox}`}>
                                                    <Icon className="size-5" />
                                                </span>
                                                <CardTitle className="text-lg font-semibold tracking-tight">{service.title}</CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </div>
                        </section>
                    </>
                )}

                <Separator />

                {/* Projects Section */}
                <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24 py-16 md:py-24">
                    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div className="space-y-3">
                            <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${theme.softBadge}`}>
                                <Layers className="size-3.5" />
                                <span>Selected Work</span>
                            </div>
                            <h2 id="projects-heading" className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
                                Featured &amp; Recent Projects
                            </h2>
                        </div>

                        {categories.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
                                {['All', ...categories].map((category) => (
                                    <Button
                                        key={category}
                                        type="button"
                                        size="sm"
                                        variant={selectedCategory === category ? 'default' : 'outline'}
                                        className={selectedCategory === category ? theme.primaryButton : undefined}
                                        onClick={() => setSelectedCategory(category)}
                                        aria-pressed={selectedCategory === category}
                                    >
                                        {category}
                                    </Button>
                                ))}
                            </div>
                        )}
                    </div>

                    {filteredProjects.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2">
                            {filteredProjects.map((project) => (
                                <ProjectCard key={project.id} project={project} accentColor={profile.accent_color} />
                            ))}
                        </div>
                    ) : (
                        <div className="border-border rounded-xl border border-dashed p-12 text-center">
                            <p className="text-muted-foreground text-sm">No projects found in this category yet.</p>
                        </div>
                    )}
                </section>

                {/* Certifications & Achievements Section */}
                {certifications && certifications.length > 0 && (
                    <>
                        <Separator />
                        <CertificationsSection certifications={certifications} accentColor={profile.accent_color} />
                    </>
                )}

                <Separator />

                {/* About & Skills Section */}
                <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 py-16 md:py-24">
                    <div className="grid gap-10 md:grid-cols-12">
                        <div className="space-y-3 md:col-span-5">
                            <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${theme.softBadge}`}>
                                <Code2 className="size-3.5" />
                                <span>About &amp; Stack</span>
                            </div>
                            <h2 id="about-heading" className="text-foreground text-3xl font-semibold tracking-tight">
                                Engineered for craft, clarity &amp; speed
                            </h2>
                        </div>
                        <div className="space-y-6 md:col-span-7">
                            <p className="text-muted-foreground text-base leading-relaxed">{profile.bio}</p>

                            {profile.skills && profile.skills.length > 0 && (
                                <div className="space-y-3">
                                    <h3 className="text-foreground text-sm font-semibold">Core Technologies &amp; Tools</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {profile.skills.map((skill) => (
                                            <Badge
                                                key={skill}
                                                variant="secondary"
                                                className="border-border/60 border px-3 py-1.5 text-xs font-medium"
                                            >
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                <Separator />

                {/* Contact Details & Form Section */}
                <ContactSection profile={profile} />
            </main>

            <PortfolioFooter profile={profile} />
        </div>
    );
}
