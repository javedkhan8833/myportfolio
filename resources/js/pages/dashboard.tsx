import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type ContactMessage, type Project } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, FolderKanban, Inbox, Star, UserRound } from 'lucide-react';

interface DashboardProps {
    stats: {
        totalProjects: number;
        publishedProjects: number;
        featuredProjects: number;
        totalCertifications: number;
        totalMessages: number;
        unreadMessages: number;
    };
    recentMessages: ContactMessage[];
    recentProjects: Project[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard({ stats, recentMessages, recentProjects }: DashboardProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Portfolio Overview</h1>
                        <p className="text-muted-foreground text-sm">Manage your portfolio projects, public contact details, and incoming messages.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline" size="sm">
                            <Link href={route('admin.portfolio-profile.edit')}>
                                <UserRound className="mr-1.5 size-4" />
                                Edit Profile
                            </Link>
                        </Button>
                        <Button asChild size="sm">
                            <Link href={route('home')}>
                                View Live Site
                                <ArrowUpRight className="ml-1.5 size-4" />
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Published Projects</CardTitle>
                            <FolderKanban className="text-muted-foreground size-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold tabular-nums">{stats.publishedProjects}</div>
                            <p className="text-muted-foreground text-xs">{stats.totalProjects} total in database</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Featured Work</CardTitle>
                            <Star className="text-muted-foreground size-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold tabular-nums">{stats.featuredProjects}</div>
                            <p className="text-muted-foreground text-xs">Highlighted at top of portfolio</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Unread Messages</CardTitle>
                            <Inbox className="text-muted-foreground size-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold tabular-nums">{stats.unreadMessages}</div>
                            <p className="text-muted-foreground text-xs">{stats.totalMessages} total inquiries</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2">
                            <Link href={route('admin.projects.index')} className="text-foreground hover:underline text-sm font-medium">
                                Manage projects &rarr;
                            </Link>
                            <Link href={route('admin.certifications.index')} className="text-foreground hover:underline text-sm font-medium">
                                Certifications ({stats.totalCertifications}) &rarr;
                            </Link>
                            <Link href={route('admin.messages.index')} className="text-foreground hover:underline text-sm font-medium">
                                Open contact inbox &rarr;
                            </Link>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-base">Recent Messages</CardTitle>
                                <CardDescription>Latest submissions from your contact form.</CardDescription>
                            </div>
                            <Button asChild variant="ghost" size="sm">
                                <Link href={route('admin.messages.index')}>View all</Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {recentMessages.length === 0 ? (
                                <p className="text-muted-foreground text-sm">No contact messages yet.</p>
                            ) : (
                                <div className="divide-border divide-y">
                                    {recentMessages.map((msg) => (
                                        <div key={msg.id} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium">{msg.subject}</p>
                                                <p className="text-muted-foreground truncate text-xs">
                                                    {msg.name} &middot; {msg.email}
                                                </p>
                                            </div>
                                            <Badge variant={msg.status === 'unread' ? 'default' : 'secondary'} className="shrink-0 capitalize">
                                                {msg.status}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-base">Portfolio Projects</CardTitle>
                                <CardDescription>Your currently ordered portfolio items.</CardDescription>
                            </div>
                            <Button asChild variant="ghost" size="sm">
                                <Link href={route('admin.projects.index')}>Manage</Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {recentProjects.length === 0 ? (
                                <p className="text-muted-foreground text-sm">No projects created yet.</p>
                            ) : (
                                <div className="divide-border divide-y">
                                    {recentProjects.map((project) => (
                                        <div key={project.id} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium">{project.title}</p>
                                                <p className="text-muted-foreground truncate text-xs">
                                                    {project.category}
                                                    {project.completed_at ? ` · ${project.completed_at}` : ''}
                                                </p>
                                            </div>
                                            <div className="flex shrink-0 items-center gap-1.5">
                                                {project.featured && <Badge variant="secondary">Featured</Badge>}
                                                <Badge variant={project.published ? 'outline' : 'destructive'}>
                                                    {project.published ? 'Published' : 'Draft'}
                                                </Badge>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
