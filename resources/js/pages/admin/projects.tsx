import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type Project, type SharedData } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { CheckCircle2, ExternalLink, ImageIcon, Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { ChangeEvent, DragEvent, FormEventHandler, useEffect, useMemo, useRef, useState } from 'react';

interface AdminProjectsProps {
    projects: Project[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Projects', href: '/admin/projects' },
];

const MAX_SCREENSHOTS = 8;

interface ProjectFormState {
    title: string;
    slug: string;
    summary: string;
    description: string;
    category: string;
    live_url: string;
    repo_url: string;
    image_url: string;
    featured: boolean;
    published: boolean;
    sort_order: number;
    completed_at: string;
}

const initialFormState = (): ProjectFormState => ({
    title: '',
    slug: '',
    summary: '',
    description: '',
    category: 'Full-Stack',
    live_url: '',
    repo_url: '',
    image_url: '',
    featured: false,
    published: true,
    sort_order: 0,
    completed_at: new Date().getFullYear().toString(),
});

export default function AdminProjects({ projects }: AdminProjectsProps) {
    const { flash } = usePage<SharedData>().props;
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [form, setForm] = useState<ProjectFormState>(initialFormState);
    const [techStackInput, setTechStackInput] = useState('');
    const [existingScreenshots, setExistingScreenshots] = useState<string[]>([]);
    const [newFiles, setNewFiles] = useState<File[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const fileInputRef = useRef<HTMLInputElement>(null);

    const newFilePreviews = useMemo(
        () => newFiles.map((file) => ({ file, url: URL.createObjectURL(file) })),
        [newFiles],
    );

    useEffect(() => {
        return () => {
            newFilePreviews.forEach((item) => URL.revokeObjectURL(item.url));
        };
    }, [newFilePreviews]);

    const totalScreenshotsCount = existingScreenshots.length + newFiles.length;
    const remainingSlots = Math.max(0, MAX_SCREENSHOTS - totalScreenshotsCount);

    const openCreate = () => {
        setEditingProject(null);
        setErrors({});
        setForm(initialFormState());
        setTechStackInput('Laravel, React, TypeScript, Tailwind CSS');
        setExistingScreenshots([]);
        setNewFiles([]);
        setDialogOpen(true);
    };

    const openEdit = (project: Project) => {
        setEditingProject(project);
        setErrors({});
        setForm({
            title: project.title,
            slug: project.slug,
            summary: project.summary,
            description: project.description,
            category: project.category,
            live_url: project.live_url ?? '',
            repo_url: project.repo_url ?? '',
            image_url: project.image_url ?? '',
            featured: project.featured,
            published: project.published,
            sort_order: project.sort_order,
            completed_at: project.completed_at ?? '',
        });
        setTechStackInput((project.tech_stack ?? []).join(', '));
        setExistingScreenshots(project.screenshots ?? []);
        setNewFiles([]);
        setDialogOpen(true);
    };

    const appendFiles = (incoming: FileList | File[]) => {
        const imageFiles = Array.from(incoming).filter((file) => file.type.startsWith('image/'));
        if (imageFiles.length === 0) return;

        setNewFiles((prev) => {
            const allowed = Math.max(0, MAX_SCREENSHOTS - existingScreenshots.length - prev.length);
            return [...prev, ...imageFiles.slice(0, allowed)];
        });
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            appendFiles(e.target.files);
            e.target.value = '';
        }
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files) {
            appendFiles(e.dataTransfer.files);
        }
    };

    const removeExistingScreenshot = (url: string) => {
        setExistingScreenshots((prev) => prev.filter((item) => item !== url));
    };

    const removeNewFile = (index: number) => {
        setNewFiles((prev) => prev.filter((_, idx) => idx !== index));
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        const parsedStack = techStackInput
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean);

        const payload = new FormData();
        payload.append('title', form.title);
        if (form.slug.trim()) payload.append('slug', form.slug.trim());
        payload.append('summary', form.summary);
        payload.append('description', form.description);
        payload.append('category', form.category);
        if (form.live_url.trim()) payload.append('live_url', form.live_url.trim());
        if (form.repo_url.trim()) payload.append('repo_url', form.repo_url.trim());
        if (form.image_url.trim()) payload.append('image_url', form.image_url.trim());
        payload.append('featured', form.featured ? '1' : '0');
        payload.append('published', form.published ? '1' : '0');
        payload.append('sort_order', String(form.sort_order));
        if (form.completed_at.trim()) payload.append('completed_at', form.completed_at.trim());

        parsedStack.forEach((tech, idx) => {
            payload.append(`tech_stack[${idx}]`, tech);
        });

        newFiles.forEach((file, idx) => {
            payload.append(`screenshots[${idx}]`, file);
        });

        if (editingProject) {
            payload.append('_method', 'put');
            if (existingScreenshots.length === 0) {
                payload.append('existing_screenshots', '');
            } else {
                existingScreenshots.forEach((url, idx) => {
                    payload.append(`existing_screenshots[${idx}]`, url);
                });
            }

            router.post(route('admin.projects.update', editingProject.slug), payload, {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => {
                    setDialogOpen(false);
                    setNewFiles([]);
                },
                onError: (validationErrors) => {
                    setErrors(validationErrors);
                },
                onFinish: () => setProcessing(false),
            });
        } else {
            router.post(route('admin.projects.store'), payload, {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => {
                    setDialogOpen(false);
                    setNewFiles([]);
                },
                onError: (validationErrors) => {
                    setErrors(validationErrors);
                },
                onFinish: () => setProcessing(false),
            });
        }
    };

    const deleteProject = (project: Project) => {
        if (!window.confirm(`Delete "${project.title}"? This action cannot be undone.`)) {
            return;
        }
        router.delete(route('admin.projects.destroy', project.slug), { preserveScroll: true });
    };

    const screenshotError = Object.entries(errors).find(([key]) => key === 'screenshots' || key.startsWith('screenshots.'))?.[1];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Projects" />
            <div className="flex flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
                        <p className="text-muted-foreground text-sm">
                            Add, edit, upload UI screenshots, feature, or unpublish projects displayed on your portfolio.
                        </p>
                    </div>
                    <Button type="button" onClick={openCreate}>
                        <Plus className="mr-2 size-4" />
                        New Project
                    </Button>
                </div>

                {flash?.success && (
                    <Alert role="status" aria-live="polite">
                        <CheckCircle2 className="size-4" />
                        <AlertDescription>{flash.success}</AlertDescription>
                    </Alert>
                )}

                <div className="grid gap-4 md:grid-cols-2">
                    {projects.map((project) => {
                        const shotCount = project.screenshots?.length ?? 0;
                        const previewImage = project.image_url || project.screenshots?.[0];

                        return (
                            <Card key={project.id} className="flex flex-col justify-between overflow-hidden">
                                {previewImage && (
                                    <div className="border-border/60 aspect-[16/8] w-full overflow-hidden border-b">
                                        <img src={previewImage} alt={project.title} className="size-full object-cover" />
                                    </div>
                                )}
                                <CardHeader className="space-y-2 pb-3">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <CardTitle className="text-base">{project.title}</CardTitle>
                                            <CardDescription>
                                                {project.category}
                                                {project.completed_at ? ` · ${project.completed_at}` : ''} &middot; Order #{project.sort_order}
                                            </CardDescription>
                                        </div>
                                        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                                            {shotCount > 0 && (
                                                <Badge variant="outline" className="gap-1 text-xs font-normal">
                                                    <ImageIcon className="size-3" />
                                                    {shotCount}
                                                </Badge>
                                            )}
                                            {project.featured && <Badge variant="secondary">Featured</Badge>}
                                            <Badge variant={project.published ? 'outline' : 'destructive'}>
                                                {project.published ? 'Published' : 'Draft'}
                                            </Badge>
                                        </div>
                                    </div>
                                    <p className="text-muted-foreground text-sm">{project.summary}</p>
                                </CardHeader>

                                <CardContent className="flex items-center justify-between gap-2 pt-0">
                                    <div className="flex flex-wrap gap-1">
                                        {project.tech_stack?.slice(0, 4).map((tech) => (
                                            <Badge key={tech} variant="outline" className="text-xs font-normal">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>

                                    <div className="flex shrink-0 items-center gap-1">
                                        {project.published && (
                                            <Button asChild variant="ghost" size="icon" aria-label={`View ${project.title}`}>
                                                <a href={route('projects.show', project.slug)} target="_blank" rel="noopener noreferrer">
                                                    <ExternalLink className="size-4" />
                                                </a>
                                            </Button>
                                        )}
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => openEdit(project)}
                                            aria-label={`Edit ${project.title}`}
                                        >
                                            <Pencil className="size-4" />
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => deleteProject(project)}
                                            aria-label={`Delete ${project.title}`}
                                        >
                                            <Trash2 className="text-destructive size-4" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>{editingProject ? 'Edit Project' : 'Create Project'}</DialogTitle>
                            <DialogDescription>
                                Upload UI screenshots and configure project details shown on your public portfolio.
                            </DialogDescription>
                        </DialogHeader>

                        <form onSubmit={submit} className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="project-title">Title *</Label>
                                    <Input
                                        id="project-title"
                                        required
                                        value={form.title}
                                        onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                                        aria-invalid={errors.title ? 'true' : 'false'}
                                    />
                                    {errors.title && <p className="text-destructive text-xs">{errors.title}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="project-category">Category *</Label>
                                    <Input
                                        id="project-category"
                                        required
                                        value={form.category}
                                        onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                                        placeholder="Full-Stack, Frontend, Backend..."
                                    />
                                    {errors.category && <p className="text-destructive text-xs">{errors.category}</p>}
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="project-summary">Short Summary *</Label>
                                <Input
                                    id="project-summary"
                                    required
                                    maxLength={320}
                                    value={form.summary}
                                    onChange={(e) => setForm((prev) => ({ ...prev, summary: e.target.value }))}
                                />
                                {errors.summary && <p className="text-destructive text-xs">{errors.summary}</p>}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="project-description">Case Study / Description *</Label>
                                <Textarea
                                    id="project-description"
                                    required
                                    rows={4}
                                    value={form.description}
                                    onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                                />
                                {errors.description && <p className="text-destructive text-xs">{errors.description}</p>}
                            </div>

                            {/* UI Screenshots Uploader */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="project-screenshots">Project UI Screenshots (up to {MAX_SCREENSHOTS})</Label>
                                    <span className="text-muted-foreground text-xs">
                                        {totalScreenshotsCount} / {MAX_SCREENSHOTS} selected
                                    </span>
                                </div>

                                <div
                                    onDragOver={(e) => {
                                        e.preventDefault();
                                        setIsDragging(true);
                                    }}
                                    onDragLeave={() => setIsDragging(false)}
                                    onDrop={handleDrop}
                                    className={`border-border rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                                        isDragging ? 'border-primary bg-accent/60' : 'bg-muted/25 hover:bg-muted/40'
                                    }`}
                                >
                                    <input
                                        ref={fileInputRef}
                                        id="project-screenshots"
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp,image/gif"
                                        multiple
                                        disabled={remainingSlots === 0}
                                        onChange={handleFileChange}
                                        className="sr-only"
                                    />
                                    <Upload className="text-muted-foreground mx-auto mb-2 size-6" />
                                    <p className="text-foreground text-sm font-medium">
                                        {remainingSlots > 0
                                            ? 'Drag & drop UI screenshots here, or browse files'
                                            : 'Maximum of 8 screenshots reached'}
                                    </p>
                                    <p className="text-muted-foreground mt-1 text-xs">
                                        PNG, JPG, WebP, or GIF up to 5 MB each. The first screenshot automatically becomes the card preview.
                                    </p>
                                    {remainingSlots > 0 && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            className="mt-3"
                                            onClick={() => fileInputRef.current?.click()}
                                        >
                                            Choose Screenshots
                                        </Button>
                                    )}
                                </div>

                                {screenshotError && <p className="text-destructive text-xs">{screenshotError}</p>}

                                {(existingScreenshots.length > 0 || newFilePreviews.length > 0) && (
                                    <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
                                        {existingScreenshots.map((url, idx) => (
                                            <div key={url} className="border-border group relative aspect-[16/10] overflow-hidden rounded-lg border">
                                                <img src={url} alt={`Uploaded screenshot ${idx + 1}`} className="size-full object-cover" />
                                                <button
                                                    type="button"
                                                    onClick={() => removeExistingScreenshot(url)}
                                                    aria-label={`Remove screenshot ${idx + 1}`}
                                                    className="bg-background/90 text-foreground hover:bg-destructive hover:text-destructive-foreground absolute top-1.5 right-1.5 inline-flex size-6 items-center justify-center rounded-full shadow-sm transition-colors"
                                                >
                                                    <X className="size-3.5" />
                                                </button>
                                                {idx === 0 && !form.image_url && (
                                                    <span className="bg-background/85 text-foreground absolute bottom-1.5 left-1.5 rounded px-1.5 py-0.5 text-[10px] font-medium">
                                                        Cover
                                                    </span>
                                                )}
                                            </div>
                                        ))}

                                        {newFilePreviews.map((item, idx) => (
                                            <div
                                                key={`${item.file.name}-${idx}`}
                                                className="border-primary/50 group relative aspect-[16/10] overflow-hidden rounded-lg border"
                                            >
                                                <img src={item.url} alt={`New screenshot ${idx + 1}`} className="size-full object-cover" />
                                                <button
                                                    type="button"
                                                    onClick={() => removeNewFile(idx)}
                                                    aria-label={`Remove pending screenshot ${item.file.name}`}
                                                    className="bg-background/90 text-foreground hover:bg-destructive hover:text-destructive-foreground absolute top-1.5 right-1.5 inline-flex size-6 items-center justify-center rounded-full shadow-sm transition-colors"
                                                >
                                                    <X className="size-3.5" />
                                                </button>
                                                <span className="bg-primary text-primary-foreground absolute bottom-1.5 left-1.5 rounded px-1.5 py-0.5 text-[10px] font-medium">
                                                    New
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="project-tech">Tech Stack (comma-separated)</Label>
                                <Input
                                    id="project-tech"
                                    value={techStackInput}
                                    onChange={(e) => setTechStackInput(e.target.value)}
                                    placeholder="Laravel, React, TypeScript, Tailwind CSS"
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="project-live">Live URL</Label>
                                    <Input
                                        id="project-live"
                                        type="url"
                                        value={form.live_url}
                                        onChange={(e) => setForm((prev) => ({ ...prev, live_url: e.target.value }))}
                                        placeholder="https://example.com"
                                    />
                                    {errors.live_url && <p className="text-destructive text-xs">{errors.live_url}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="project-repo">Repository URL</Label>
                                    <Input
                                        id="project-repo"
                                        type="url"
                                        value={form.repo_url}
                                        onChange={(e) => setForm((prev) => ({ ...prev, repo_url: e.target.value }))}
                                        placeholder="https://github.com/username/repo"
                                    />
                                    {errors.repo_url && <p className="text-destructive text-xs">{errors.repo_url}</p>}
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="project-image">External Cover Image URL (optional override)</Label>
                                <Input
                                    id="project-image"
                                    type="url"
                                    value={form.image_url}
                                    onChange={(e) => setForm((prev) => ({ ...prev, image_url: e.target.value }))}
                                    placeholder="https://example.com/project-cover.png"
                                />
                                {errors.image_url && <p className="text-destructive text-xs">{errors.image_url}</p>}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <div className="space-y-1.5">
                                    <Label htmlFor="project-slug">Custom Slug</Label>
                                    <Input
                                        id="project-slug"
                                        value={form.slug}
                                        onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
                                        placeholder="auto-generated"
                                    />
                                    {errors.slug && <p className="text-destructive text-xs">{errors.slug}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="project-year">Year</Label>
                                    <Input
                                        id="project-year"
                                        value={form.completed_at}
                                        onChange={(e) => setForm((prev) => ({ ...prev, completed_at: e.target.value }))}
                                        placeholder="2026"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="project-order">Sort Order</Label>
                                    <Input
                                        id="project-order"
                                        type="number"
                                        min={0}
                                        value={form.sort_order}
                                        onChange={(e) => setForm((prev) => ({ ...prev, sort_order: Number(e.target.value) }))}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-6 pt-1">
                                <div className="flex items-center gap-2">
                                    <Checkbox
                                        id="project-featured"
                                        checked={form.featured}
                                        onCheckedChange={(checked) => setForm((prev) => ({ ...prev, featured: checked === true }))}
                                    />
                                    <Label htmlFor="project-featured">Featured project</Label>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Checkbox
                                        id="project-published"
                                        checked={form.published}
                                        onCheckedChange={(checked) => setForm((prev) => ({ ...prev, published: checked === true }))}
                                    />
                                    <Label htmlFor="project-published">Published</Label>
                                </div>
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Saving...' : editingProject ? 'Save Changes' : 'Create Project'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </AppLayout>
    );
}
