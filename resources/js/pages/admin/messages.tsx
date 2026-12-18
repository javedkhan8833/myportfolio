import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type ContactMessage, type SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Archive, CheckCircle2, Mail, MailOpen, Trash2 } from 'lucide-react';

interface AdminMessagesProps {
    messages: ContactMessage[];
    activeFilter: string;
    counts: {
        all: number;
        unread: number;
        read: number;
        archived: number;
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Messages', href: '/admin/messages' },
];

export default function AdminMessages({ messages, activeFilter, counts }: AdminMessagesProps) {
    const { flash } = usePage<SharedData>().props;

    const updateStatus = (message: ContactMessage, status: 'unread' | 'read' | 'archived') => {
        router.patch(route('admin.messages.update', message.id), { status }, { preserveScroll: true });
    };

    const deleteMessage = (message: ContactMessage) => {
        if (!window.confirm(`Delete message from ${message.name}?`)) {
            return;
        }
        router.delete(route('admin.messages.destroy', message.id), { preserveScroll: true });
    };

    const filters = [
        { key: 'all', label: `All (${counts.all})`, href: route('admin.messages.index') },
        { key: 'unread', label: `Unread (${counts.unread})`, href: route('admin.messages.index', { status: 'unread' }) },
        { key: 'read', label: `Read (${counts.read})`, href: route('admin.messages.index', { status: 'read' }) },
        { key: 'archived', label: `Archived (${counts.archived})`, href: route('admin.messages.index', { status: 'archived' }) },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Contact Messages" />
            <div className="flex flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Contact Inbox</h1>
                        <p className="text-muted-foreground text-sm">Review and triage messages submitted through your portfolio contact form.</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {filters.map((filter) => (
                            <Button key={filter.key} asChild size="sm" variant={activeFilter === filter.key ? 'default' : 'outline'}>
                                <Link href={filter.href}>{filter.label}</Link>
                            </Button>
                        ))}
                    </div>
                </div>

                {flash?.success && (
                    <Alert role="status" aria-live="polite">
                        <CheckCircle2 className="size-4" />
                        <AlertDescription>{flash.success}</AlertDescription>
                    </Alert>
                )}

                {messages.length === 0 ? (
                    <Card>
                        <CardContent className="text-muted-foreground py-12 text-center text-sm">
                            No messages match this filter.
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {messages.map((msg) => (
                            <Card key={msg.id}>
                                <CardHeader className="pb-3">
                                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <CardTitle className="text-base">{msg.subject}</CardTitle>
                                                <Badge variant={msg.status === 'unread' ? 'default' : 'secondary'} className="capitalize">
                                                    {msg.status}
                                                </Badge>
                                            </div>
                                            <CardDescription className="mt-1">
                                                From <span className="text-foreground font-medium">{msg.name}</span> ({msg.email}) &middot;{' '}
                                                {new Date(msg.created_at).toLocaleString()}
                                            </CardDescription>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2">
                                            <Button asChild variant="outline" size="sm">
                                                <a href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}>
                                                    <Mail className="mr-1.5 size-3.5" />
                                                    Reply
                                                </a>
                                            </Button>

                                            {msg.status !== 'read' && (
                                                <Button type="button" variant="outline" size="sm" onClick={() => updateStatus(msg, 'read')}>
                                                    <MailOpen className="mr-1.5 size-3.5" />
                                                    Mark read
                                                </Button>
                                            )}

                                            {msg.status !== 'archived' && (
                                                <Button type="button" variant="outline" size="sm" onClick={() => updateStatus(msg, 'archived')}>
                                                    <Archive className="mr-1.5 size-3.5" />
                                                    Archive
                                                </Button>
                                            )}

                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => deleteMessage(msg)}
                                                aria-label={`Delete message from ${msg.name}`}
                                            >
                                                <Trash2 className="text-destructive size-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground whitespace-pre-line text-sm leading-relaxed">{msg.message}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
