import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { ACCENT_THEMES } from '@/lib/accent-theme';
import { type AccentColor, type BreadcrumbItem, type PortfolioService, type PortfolioStat, type ProfileSetting, type SharedData } from '@/types';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Check, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

interface AdminProfileSettingsProps {
    profile: ProfileSetting;
    accentColors: AccentColor[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Portfolio Profile', href: '/admin/portfolio-profile' },
];

export default function AdminProfileSettings({ profile, accentColors }: AdminProfileSettingsProps) {
    const { flash } = usePage<SharedData>().props;
    const [skillsInput, setSkillsInput] = useState((profile.skills ?? []).join(', '));

    const { data, setData, put, processing, errors, transform } = useForm<{
        site_name: string;
        full_name: string;
        role_title: string;
        avatar_url: string;
        accent_color: AccentColor;
        headline: string;
        bio: string;
        location: string;
        availability_status: string;
        email: string;
        phone: string;
        github_url: string;
        linkedin_url: string;
        x_url: string;
        website_url: string;
        resume_url: string;
        skills: string[];
        stats: PortfolioStat[];
        services: PortfolioService[];
        footer_text: string;
    }>({
        site_name: profile.site_name ?? 'Developer Portfolio',
        full_name: profile.full_name ?? '',
        role_title: profile.role_title ?? '',
        avatar_url: profile.avatar_url ?? '',
        accent_color: profile.accent_color ?? 'indigo',
        headline: profile.headline ?? '',
        bio: profile.bio ?? '',
        location: profile.location ?? '',
        availability_status: profile.availability_status ?? '',
        email: profile.email ?? '',
        phone: profile.phone ?? '',
        github_url: profile.github_url ?? '',
        linkedin_url: profile.linkedin_url ?? '',
        x_url: profile.x_url ?? '',
        website_url: profile.website_url ?? '',
        resume_url: profile.resume_url ?? '',
        skills: profile.skills ?? [],
        stats: profile.stats ?? [],
        services: profile.services ?? [],
        footer_text: profile.footer_text ?? '',
    });

    const addStat = () => {
        if (data.stats.length >= 4) return;
        setData('stats', [...data.stats, { value: '', label: '' }]);
    };

    const updateStat = (index: number, field: keyof PortfolioStat, value: string) => {
        const next = data.stats.map((item, idx) => (idx === index ? { ...item, [field]: value } : item));
        setData('stats', next);
    };

    const removeStat = (index: number) => {
        setData(
            'stats',
            data.stats.filter((_, idx) => idx !== index),
        );
    };

    const addService = () => {
        if (data.services.length >= 6) return;
        setData('services', [...data.services, { title: '', description: '' }]);
    };

    const updateService = (index: number, field: keyof PortfolioService, value: string) => {
        const next = data.services.map((item, idx) => (idx === index ? { ...item, [field]: value } : item));
        setData('services', next);
    };

    const removeService = (index: number) => {
        setData(
            'services',
            data.services.filter((_, idx) => idx !== index),
        );
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        const skills = skillsInput
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean);

        transform((current) => ({
            ...current,
            skills,
            role_title: current.role_title || null,
            avatar_url: current.avatar_url || null,
            location: current.location || null,
            phone: current.phone || null,
            github_url: current.github_url || null,
            linkedin_url: current.linkedin_url || null,
            x_url: current.x_url || null,
            website_url: current.website_url || null,
            resume_url: current.resume_url || null,
            footer_text: current.footer_text || null,
            stats: current.stats.filter((item) => item.value.trim() !== '' && item.label.trim() !== ''),
            services: current.services.filter((item) => item.title.trim() !== '' && item.description.trim() !== ''),
        }));

        put(route('admin.portfolio-profile.update'), { preserveScroll: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Portfolio Profile & Site Settings" />
            <div className="flex flex-1 flex-col gap-6 p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">Portfolio Profile &amp; Site Settings</h1>
                    <p className="text-muted-foreground text-sm">
                        Customize your brand identity, accent theme, bio, metrics, services, and contact details—no code edits required.
                    </p>
                </div>

                {flash?.success && (
                    <Alert role="status" aria-live="polite" className="max-w-4xl">
                        <CheckCircle2 className="size-4" />
                        <AlertDescription>{flash.success}</AlertDescription>
                    </Alert>
                )}

                <form onSubmit={submit} className="max-w-4xl space-y-6">
                    {/* Branding & Theme */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Branding &amp; Theme</CardTitle>
                            <CardDescription>Configure the site title, owner identity, portrait, and signature accent color.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="site-name">Site / Browser Title *</Label>
                                    <Input
                                        id="site-name"
                                        required
                                        value={data.site_name}
                                        onChange={(e) => setData('site_name', e.target.value)}
                                        placeholder="Jane Doe — Portfolio"
                                    />
                                    {errors.site_name && <p className="text-destructive text-xs">{errors.site_name}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="full-name">Full Name *</Label>
                                    <Input
                                        id="full-name"
                                        required
                                        value={data.full_name}
                                        onChange={(e) => setData('full_name', e.target.value)}
                                    />
                                    {errors.full_name && <p className="text-destructive text-xs">{errors.full_name}</p>}
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="role-title">Role / Title</Label>
                                    <Input
                                        id="role-title"
                                        value={data.role_title}
                                        onChange={(e) => setData('role_title', e.target.value)}
                                        placeholder="Full-Stack Software Engineer"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="avatar-url">Avatar / Portrait URL</Label>
                                    <Input
                                        id="avatar-url"
                                        type="url"
                                        value={data.avatar_url}
                                        onChange={(e) => setData('avatar_url', e.target.value)}
                                        placeholder="https://example.com/photo.jpg"
                                    />
                                    {errors.avatar_url && <p className="text-destructive text-xs">{errors.avatar_url}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Brand Accent Color</Label>
                                <div className="flex flex-wrap gap-2">
                                    {accentColors.map((color) => {
                                        const preset = ACCENT_THEMES[color];
                                        const selected = data.accent_color === color;
                                        return (
                                            <button
                                                key={color}
                                                type="button"
                                                onClick={() => setData('accent_color', color)}
                                                aria-pressed={selected}
                                                className={`border-border inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                                                    selected ? 'border-foreground bg-accent text-accent-foreground ring-1 ring-ring' : 'hover:bg-muted/60'
                                                }`}
                                            >
                                                <span className={`inline-flex size-4 items-center justify-center rounded-full ${preset.swatch} text-white`}>
                                                    {selected && <Check className="size-3" />}
                                                </span>
                                                <span>{preset.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Hero & Bio */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Hero, Bio &amp; Skills</CardTitle>
                            <CardDescription>Main introduction and technologies displayed on the landing page.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="availability">Availability Status *</Label>
                                    <Input
                                        id="availability"
                                        required
                                        value={data.availability_status}
                                        onChange={(e) => setData('availability_status', e.target.value)}
                                    />
                                    {errors.availability_status && <p className="text-destructive text-xs">{errors.availability_status}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="footer-text">Footer Tagline</Label>
                                    <Input
                                        id="footer-text"
                                        value={data.footer_text}
                                        onChange={(e) => setData('footer_text', e.target.value)}
                                        placeholder="Crafted with Laravel, React & shadcn/ui."
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="headline">Hero Headline *</Label>
                                <Input id="headline" required value={data.headline} onChange={(e) => setData('headline', e.target.value)} />
                                {errors.headline && <p className="text-destructive text-xs">{errors.headline}</p>}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="bio">Bio *</Label>
                                <Textarea id="bio" required rows={4} value={data.bio} onChange={(e) => setData('bio', e.target.value)} />
                                {errors.bio && <p className="text-destructive text-xs">{errors.bio}</p>}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="skills">Skills (comma-separated)</Label>
                                <Input
                                    id="skills"
                                    value={skillsInput}
                                    onChange={(e) => setSkillsInput(e.target.value)}
                                    placeholder="Laravel, React, TypeScript, Tailwind CSS"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Key Metrics / Stats */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between gap-4">
                            <div>
                                <CardTitle className="text-base">Hero Highlights / Stats</CardTitle>
                                <CardDescription>Up to 3–4 short metrics shown in your hero identity card.</CardDescription>
                            </div>
                            <Button type="button" variant="outline" size="sm" onClick={addStat} disabled={data.stats.length >= 4}>
                                <Plus className="mr-1.5 size-3.5" />
                                Add Stat
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {data.stats.length === 0 ? (
                                <p className="text-muted-foreground text-sm">No stats configured. Click &quot;Add Stat&quot; to add highlights.</p>
                            ) : (
                                data.stats.map((stat, index) => (
                                    <div key={index} className="grid gap-3 sm:grid-cols-12">
                                        <div className="sm:col-span-4">
                                            <Input
                                                aria-label={`Stat ${index + 1} value`}
                                                placeholder="5+"
                                                value={stat.value}
                                                onChange={(e) => updateStat(index, 'value', e.target.value)}
                                            />
                                        </div>
                                        <div className="sm:col-span-7">
                                            <Input
                                                aria-label={`Stat ${index + 1} label`}
                                                placeholder="Years Experience"
                                                value={stat.label}
                                                onChange={(e) => updateStat(index, 'label', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex justify-end sm:col-span-1">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => removeStat(index)}
                                                aria-label={`Remove stat ${index + 1}`}
                                            >
                                                <Trash2 className="text-destructive size-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>

                    {/* Services / Capabilities */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between gap-4">
                            <div>
                                <CardTitle className="text-base">Services &amp; Capabilities</CardTitle>
                                <CardDescription>Highlight what you offer (displayed in the Services section on your home page).</CardDescription>
                            </div>
                            <Button type="button" variant="outline" size="sm" onClick={addService} disabled={data.services.length >= 6}>
                                <Plus className="mr-1.5 size-3.5" />
                                Add Service
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {data.services.length === 0 ? (
                                <p className="text-muted-foreground text-sm">No services added yet. Leave empty to hide the Services section.</p>
                            ) : (
                                data.services.map((service, index) => (
                                    <div key={index} className="border-border/70 space-y-2 rounded-lg border p-4">
                                        <div className="flex items-center justify-between gap-3">
                                            <Input
                                                aria-label={`Service ${index + 1} title`}
                                                placeholder="Full-Stack Web Applications"
                                                value={service.title}
                                                onChange={(e) => updateService(index, 'title', e.target.value)}
                                            />
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => removeService(index)}
                                                aria-label={`Remove service ${index + 1}`}
                                            >
                                                <Trash2 className="text-destructive size-4" />
                                            </Button>
                                        </div>
                                        <Textarea
                                            aria-label={`Service ${index + 1} description`}
                                            rows={2}
                                            placeholder="Brief description of this capability..."
                                            value={service.description}
                                            onChange={(e) => updateService(index, 'description', e.target.value)}
                                        />
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>

                    {/* Contact & Social Links */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Contact &amp; Social Links</CardTitle>
                            <CardDescription>Displayed in the Direct Contact card and site header.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div className="grid gap-4 sm:grid-cols-3">
                                <div className="space-y-1.5">
                                    <Label htmlFor="public-email">Public Email *</Label>
                                    <Input
                                        id="public-email"
                                        type="email"
                                        required
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                    />
                                    {errors.email && <p className="text-destructive text-xs">{errors.email}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="public-phone">Phone</Label>
                                    <Input id="public-phone" value={data.phone} onChange={(e) => setData('phone', e.target.value)} />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="public-location">Location</Label>
                                    <Input id="public-location" value={data.location} onChange={(e) => setData('location', e.target.value)} />
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="github-url">GitHub URL</Label>
                                    <Input id="github-url" type="url" value={data.github_url} onChange={(e) => setData('github_url', e.target.value)} />
                                    {errors.github_url && <p className="text-destructive text-xs">{errors.github_url}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="linkedin-url">LinkedIn URL</Label>
                                    <Input
                                        id="linkedin-url"
                                        type="url"
                                        value={data.linkedin_url}
                                        onChange={(e) => setData('linkedin_url', e.target.value)}
                                    />
                                    {errors.linkedin_url && <p className="text-destructive text-xs">{errors.linkedin_url}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="website-url">Website URL</Label>
                                    <Input
                                        id="website-url"
                                        type="url"
                                        value={data.website_url}
                                        onChange={(e) => setData('website_url', e.target.value)}
                                    />
                                    {errors.website_url && <p className="text-destructive text-xs">{errors.website_url}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="resume-url">Resume / CV URL</Label>
                                    <Input
                                        id="resume-url"
                                        type="url"
                                        value={data.resume_url}
                                        onChange={(e) => setData('resume_url', e.target.value)}
                                        placeholder="https://example.com/resume.pdf"
                                    />
                                    {errors.resume_url && <p className="text-destructive text-xs">{errors.resume_url}</p>}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end">
                        <Button type="submit" size="lg" disabled={processing}>
                            {processing ? 'Saving...' : 'Save All Changes'}
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
