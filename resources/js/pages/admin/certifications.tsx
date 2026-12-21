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
import { type BreadcrumbItem, type Certification, type CertificationType, type SharedData } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { Award, CheckCircle2, ExternalLink, FileText, Pencil, Plus, Trash2, Trophy, Upload, X } from 'lucide-react';
import { ChangeEvent, DragEvent, FormEventHandler, useEffect, useMemo, useRef, useState } from 'react';

interface AdminCertificationsProps {
    certifications: Certification[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Certifications & Achievements', href: '/admin/certifications' },
];

interface CertificationFormState {
    title: string;
    type: CertificationType;
    issuer: string;
    issued_at: string;
    credential_id: string;
    credential_url: string;
    description: string;
    published: boolean;
    sort_order: number;
}

const initialFormState = (): CertificationFormState => ({
    title: '',
    type: 'certification',
    issuer: '',
    issued_at: new Date().getFullYear().toString(),
    credential_id: '',
    credential_url: '',
    description: '',
    published: true,
    sort_order: 0,
});

const isPdfUrl = (url?: string | null) => Boolean(url && url.toLowerCase().endsWith('.pdf'));

export default function AdminCertifications({ certifications }: AdminCertificationsProps) {
    const { flash } = usePage<SharedData>().props;
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<Certification | null>(null);
    const [form, setForm] = useState<CertificationFormState>(initialFormState);
    const [existingFileUrl, setExistingFileUrl] = useState<string | null>(null);
    const [removeExistingFile, setRemoveExistingFile] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const fileInputRef = useRef<HTMLInputElement>(null);

    const selectedFilePreview = useMemo(() => {
        if (!selectedFile || !selectedFile.type.startsWith('image/')) {
            return null;
        }
        return URL.createObjectURL(selectedFile);
    }, [selectedFile]);

    useEffect(() => {
        return () => {
            if (selectedFilePreview) {
                URL.revokeObjectURL(selectedFilePreview);
            }
        };
    }, [selectedFilePreview]);

    const openCreate = () => {
        setEditingItem(null);
        setErrors({});
        setForm(initialFormState());
        setExistingFileUrl(null);
        setRemoveExistingFile(false);
        setSelectedFile(null);
        setDialogOpen(true);
    };

    const openEdit = (item: Certification) => {
        setEditingItem(item);
        setErrors({});
        setForm({
            title: item.title,
            type: item.type,
            issuer: item.issuer,
            issued_at: item.issued_at ?? '',
            credential_id: item.credential_id ?? '',
            credential_url: item.credential_url ?? '',
            description: item.description ?? '',
            published: item.published,
            sort_order: item.sort_order,
        });
        setExistingFileUrl(item.certificate_file);
        setRemoveExistingFile(false);
        setSelectedFile(null);
        setDialogOpen(true);
    };

    const handleFilePick = (file: File | undefined) => {
        if (!file) return;
        const allowed = file.type.startsWith('image/') || file.type === 'application/pdf';
        if (!allowed) return;
        setSelectedFile(file);
        setRemoveExistingFile(false);
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        handleFilePick(e.target.files?.[0]);
        e.target.value = '';
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        handleFilePick(e.dataTransfer.files?.[0]);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        const payload = new FormData();
        payload.append('title', form.title);
        payload.append('type', form.type);
        payload.append('issuer', form.issuer);
        if (form.issued_at.trim()) payload.append('issued_at', form.issued_at.trim());
        if (form.credential_id.trim()) payload.append('credential_id', form.credential_id.trim());
        if (form.credential_url.trim()) payload.append('credential_url', form.credential_url.trim());
        if (form.description.trim()) payload.append('description', form.description.trim());
        payload.append('published', form.published ? '1' : '0');
        payload.append('sort_order', String(form.sort_order));

        if (selectedFile) {
            payload.append('certificate_file', selectedFile);
        }

        if (editingItem) {
            payload.append('_method', 'put');
            payload.append('remove_certificate_file', removeExistingFile ? '1' : '0');

            router.post(route('admin.certifications.update', editingItem.id), payload, {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => {
                    setDialogOpen(false);
                    setSelectedFile(null);
                },
                onError: (validationErrors) => setErrors(validationErrors),
                onFinish: () => setProcessing(false),
            });
        } else {
            router.post(route('admin.certifications.store'), payload, {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => {
                    setDialogOpen(false);
                    setSelectedFile(null);
                },
                onError: (validationErrors) => setErrors(validationErrors),
                onFinish: () => setProcessing(false),
            });
        }
    };

    const deleteItem = (item: Certification) => {
        if (!window.confirm(`Delete "${item.title}"? This action cannot be undone.`)) {
            return;
        }
        router.delete(route('admin.certifications.destroy', item.id), { preserveScroll: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Certifications & Achievements" />
            <div className="flex flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Certifications &amp; Achievements</h1>
                        <p className="text-muted-foreground text-sm">
                            Upload certificates (images or PDFs), add verification links, and showcase achievements on your public portfolio.
                        </p>
                    </div>
                    <Button type="button" onClick={openCreate}>
                        <Plus className="mr-2 size-4" />
                        Add Certification / Achievement
                    </Button>
                </div>

                {flash?.success && (
                    <Alert role="status" aria-live="polite">
                        <CheckCircle2 className="size-4" />
                        <AlertDescription>{flash.success}</AlertDescription>
                    </Alert>
                )}

                {certifications.length === 0 ? (
                    <Card>
                        <CardContent className="text-muted-foreground py-12 text-center text-sm">
                            No certifications or achievements added yet. Click &quot;Add Certification / Achievement&quot; to upload your first one.
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {certifications.map((item) => {
                            const isPdf = isPdfUrl(item.certificate_file);
                            const isAchievement = item.type === 'achievement';

                            return (
                                <Card key={item.id} className="flex flex-col justify-between overflow-hidden">
                                    <div>
                                        {item.certificate_file && !isPdf && (
                                            <div className="border-border/60 aspect-[16/9] w-full overflow-hidden border-b">
                                                <img src={item.certificate_file} alt={item.title} className="size-full object-cover" />
                                            </div>
                                        )}
                                        {item.certificate_file && isPdf && (
                                            <div className="border-border/60 bg-muted/30 flex items-center gap-2 border-b px-4 py-3 text-xs font-medium">
                                                <FileText className="size-4" />
                                                <span>PDF Certificate attached</span>
                                            </div>
                                        )}

                                        <CardHeader className="space-y-2 pb-3">
                                            <div className="flex items-start justify-between gap-2">
                                                <Badge variant="secondary" className="gap-1 capitalize">
                                                    {isAchievement ? <Trophy className="size-3" /> : <Award className="size-3" />}
                                                    {item.type}
                                                </Badge>
                                                <Badge variant={item.published ? 'outline' : 'destructive'}>
                                                    {item.published ? 'Published' : 'Draft'}
                                                </Badge>
                                            </div>
                                            <div>
                                                <CardTitle className="text-base">{item.title}</CardTitle>
                                                <CardDescription className="mt-0.5">
                                                    {item.issuer}
                                                    {item.issued_at ? ` · ${item.issued_at}` : ''}
                                                </CardDescription>
                                            </div>
                                            {item.description && <p className="text-muted-foreground text-sm">{item.description}</p>}
                                        </CardHeader>
                                    </div>

                                    <CardContent className="flex items-center justify-between gap-2 pt-0">
                                        <span className="text-muted-foreground text-xs">Order #{item.sort_order}</span>
                                        <div className="flex items-center gap-1">
                                            {item.credential_url && (
                                                <Button asChild variant="ghost" size="icon" aria-label={`Verify ${item.title}`}>
                                                    <a href={item.credential_url} target="_blank" rel="noopener noreferrer">
                                                        <ExternalLink className="size-4" />
                                                    </a>
                                                </Button>
                                            )}
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => openEdit(item)}
                                                aria-label={`Edit ${item.title}`}
                                            >
                                                <Pencil className="size-4" />
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => deleteItem(item)}
                                                aria-label={`Delete ${item.title}`}
                                            >
                                                <Trash2 className="text-destructive size-4" />
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                )}

                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>{editingItem ? 'Edit Certification / Achievement' : 'Add Certification / Achievement'}</DialogTitle>
                            <DialogDescription>
                                Upload a certificate image or PDF and fill in the credential details shown on your portfolio.
                            </DialogDescription>
                        </DialogHeader>

                        <form onSubmit={submit} className="space-y-4">
                            {/* Type Selector */}
                            <div className="space-y-1.5">
                                <Label>Type *</Label>
                                <div className="flex gap-2">
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant={form.type === 'certification' ? 'default' : 'outline'}
                                        onClick={() => setForm((prev) => ({ ...prev, type: 'certification' }))}
                                    >
                                        <Award className="mr-1.5 size-3.5" />
                                        Certification
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant={form.type === 'achievement' ? 'default' : 'outline'}
                                        onClick={() => setForm((prev) => ({ ...prev, type: 'achievement' }))}
                                    >
                                        <Trophy className="mr-1.5 size-3.5" />
                                        Achievement
                                    </Button>
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="cert-title">Title *</Label>
                                    <Input
                                        id="cert-title"
                                        required
                                        value={form.title}
                                        onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                                        placeholder="AWS Certified Solutions Architect"
                                    />
                                    {errors.title && <p className="text-destructive text-xs">{errors.title}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="cert-issuer">Issuing Organization *</Label>
                                    <Input
                                        id="cert-issuer"
                                        required
                                        value={form.issuer}
                                        onChange={(e) => setForm((prev) => ({ ...prev, issuer: e.target.value }))}
                                        placeholder="Amazon Web Services, Google, Coursera..."
                                    />
                                    {errors.issuer && <p className="text-destructive text-xs">{errors.issuer}</p>}
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <div className="space-y-1.5">
                                    <Label htmlFor="cert-date">Date / Year</Label>
                                    <Input
                                        id="cert-date"
                                        value={form.issued_at}
                                        onChange={(e) => setForm((prev) => ({ ...prev, issued_at: e.target.value }))}
                                        placeholder="Dec 2025"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="cert-id">Credential ID</Label>
                                    <Input
                                        id="cert-id"
                                        value={form.credential_id}
                                        onChange={(e) => setForm((prev) => ({ ...prev, credential_id: e.target.value }))}
                                        placeholder="Optional ID"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="cert-order">Sort Order</Label>
                                    <Input
                                        id="cert-order"
                                        type="number"
                                        min={0}
                                        value={form.sort_order}
                                        onChange={(e) => setForm((prev) => ({ ...prev, sort_order: Number(e.target.value) }))}
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="cert-url">Credential Verification URL (optional)</Label>
                                <Input
                                    id="cert-url"
                                    type="url"
                                    value={form.credential_url}
                                    onChange={(e) => setForm((prev) => ({ ...prev, credential_url: e.target.value }))}
                                    placeholder="https://www.credly.com/badges/..."
                                />
                                {errors.credential_url && <p className="text-destructive text-xs">{errors.credential_url}</p>}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="cert-desc">Description (optional)</Label>
                                <Textarea
                                    id="cert-desc"
                                    rows={3}
                                    value={form.description}
                                    onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                                    placeholder="Key skills validated or details about the achievement..."
                                />
                            </div>

                            {/* Certificate Image / PDF Upload */}
                            <div className="space-y-2">
                                <Label htmlFor="cert-file">Upload Certificate (Image or PDF, max 5 MB)</Label>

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
                                        id="cert-file"
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp,image/gif,application/pdf"
                                        onChange={handleFileChange}
                                        className="sr-only"
                                    />
                                    <Upload className="text-muted-foreground mx-auto mb-2 size-6" />
                                    <p className="text-foreground text-sm font-medium">Drag &amp; drop your certificate here, or browse</p>
                                    <p className="text-muted-foreground mt-1 text-xs">Supports PNG, JPG, WebP, GIF, or PDF up to 5 MB.</p>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="mt-3"
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        Choose File
                                    </Button>
                                </div>

                                {errors.certificate_file && <p className="text-destructive text-xs">{errors.certificate_file}</p>}

                                {/* Preview of newly selected file */}
                                {selectedFile && (
                                    <div className="border-primary/50 bg-muted/20 relative flex items-center justify-between gap-3 rounded-lg border p-3">
                                        <div className="flex items-center gap-3 overflow-hidden">
                                            {selectedFilePreview ? (
                                                <img
                                                    src={selectedFilePreview}
                                                    alt="Selected certificate preview"
                                                    className="size-14 shrink-0 rounded object-cover"
                                                />
                                            ) : (
                                                <span className="bg-muted inline-flex size-12 shrink-0 items-center justify-center rounded">
                                                    <FileText className="size-5" />
                                                </span>
                                            )}
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium">{selectedFile.name}</p>
                                                <p className="text-muted-foreground text-xs">Ready to upload</p>
                                            </div>
                                        </div>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => setSelectedFile(null)}
                                            aria-label="Clear selected file"
                                        >
                                            <X className="size-4" />
                                        </Button>
                                    </div>
                                )}

                                {/* Preview of existing uploaded file */}
                                {!selectedFile && existingFileUrl && !removeExistingFile && (
                                    <div className="border-border bg-muted/20 flex items-center justify-between gap-3 rounded-lg border p-3">
                                        <div className="flex items-center gap-3 overflow-hidden">
                                            {!isPdfUrl(existingFileUrl) ? (
                                                <img
                                                    src={existingFileUrl}
                                                    alt="Current certificate"
                                                    className="size-14 shrink-0 rounded object-cover"
                                                />
                                            ) : (
                                                <span className="bg-muted inline-flex size-12 shrink-0 items-center justify-center rounded">
                                                    <FileText className="size-5" />
                                                </span>
                                            )}
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium">Current uploaded certificate</p>
                                                <a
                                                    href={existingFileUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-muted-foreground hover:underline text-xs"
                                                >
                                                    Open file
                                                </a>
                                            </div>
                                        </div>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setRemoveExistingFile(true)}
                                            className="text-destructive hover:text-destructive"
                                        >
                                            Remove
                                        </Button>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center gap-2 pt-1">
                                <Checkbox
                                    id="cert-published"
                                    checked={form.published}
                                    onCheckedChange={(checked) => setForm((prev) => ({ ...prev, published: checked === true }))}
                                />
                                <Label htmlFor="cert-published">Published (visible on public portfolio)</Label>
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Saving...' : editingItem ? 'Save Changes' : 'Add Item'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </AppLayout>
    );
}
