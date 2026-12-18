import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { getAccentTheme } from '@/lib/accent-theme';
import { type ProfileSetting, type SharedData } from '@/types';
import { useForm, usePage } from '@inertiajs/react';
import { AlertCircle, Check, CheckCircle2, Copy, Github, Globe, Linkedin, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';
import { FormEventHandler, useRef, useState } from 'react';

interface ContactSectionProps {
    profile: ProfileSetting;
}

export function ContactSection({ profile }: ContactSectionProps) {
    const { flash } = usePage<SharedData>().props;
    const [copied, setCopied] = useState(false);
    const theme = getAccentTheme(profile.accent_color);

    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const subjectRef = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLTextAreaElement>(null);

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        hp_field: '',
    });

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard API may be unavailable
        }
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('contact.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
            },
            onError: (validationErrors) => {
                if (validationErrors.name) nameRef.current?.focus();
                else if (validationErrors.email) emailRef.current?.focus();
                else if (validationErrors.subject) subjectRef.current?.focus();
                else if (validationErrors.message) messageRef.current?.focus();
            },
        });
    };

    return (
        <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 py-16 md:py-24">
            <div className="mb-10 max-w-2xl space-y-3">
                <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${theme.softBadge}`}>
                    <Sparkles className="size-3.5" />
                    <span>Contact</span>
                </div>
                <h2 id="contact-heading" className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
                    Let&apos;s build something remarkable
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                    Have a project in mind, an engineering role to discuss, or a question about my work? Reach out directly or send a message using
                    the form.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-5">
                <div className="space-y-6 lg:col-span-2">
                    <Card className="border-border/80 bg-card/80 overflow-hidden shadow-sm backdrop-blur-sm">
                        <div className={`bg-gradient-to-r h-1 w-full ${theme.topAccentBar}`} />
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base font-semibold">Direct Contact</CardTitle>
                            <CardDescription>Typically responds within 1–2 business days.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                            <div className="flex items-start justify-between gap-2">
                                <div className="flex items-start gap-3">
                                    <span className={`mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg ${theme.iconBox}`}>
                                        <Mail className="size-4" />
                                    </span>
                                    <div>
                                        <p className="text-muted-foreground text-xs">Email</p>
                                        <a href={`mailto:${profile.email}`} className="text-foreground hover:underline font-medium break-all">
                                            {profile.email}
                                        </a>
                                    </div>
                                </div>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="size-8 shrink-0"
                                    onClick={copyEmail}
                                    aria-label="Copy email address"
                                >
                                    {copied ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
                                </Button>
                            </div>

                            {profile.phone && (
                                <div className="flex items-start gap-3">
                                    <span className={`mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg ${theme.iconBox}`}>
                                        <Phone className="size-4" />
                                    </span>
                                    <div>
                                        <p className="text-muted-foreground text-xs">Phone</p>
                                        <a href={`tel:${profile.phone}`} className="text-foreground hover:underline font-medium">
                                            {profile.phone}
                                        </a>
                                    </div>
                                </div>
                            )}

                            {profile.location && (
                                <div className="flex items-start gap-3">
                                    <span className={`mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg ${theme.iconBox}`}>
                                        <MapPin className="size-4" />
                                    </span>
                                    <div>
                                        <p className="text-muted-foreground text-xs">Location</p>
                                        <p className="text-foreground font-medium">{profile.location}</p>
                                    </div>
                                </div>
                            )}

                            <Separator />

                            <div className="flex flex-wrap gap-2">
                                {profile.github_url && (
                                    <Button asChild variant="outline" size="sm">
                                        <a href={profile.github_url} target="_blank" rel="noopener noreferrer">
                                            <Github className="mr-1.5 size-3.5" />
                                            GitHub
                                        </a>
                                    </Button>
                                )}
                                {profile.linkedin_url && (
                                    <Button asChild variant="outline" size="sm">
                                        <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer">
                                            <Linkedin className="mr-1.5 size-3.5" />
                                            LinkedIn
                                        </a>
                                    </Button>
                                )}
                                {profile.website_url && (
                                    <Button asChild variant="outline" size="sm">
                                        <a href={profile.website_url} target="_blank" rel="noopener noreferrer">
                                            <Globe className="mr-1.5 size-3.5" />
                                            Website
                                        </a>
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card className="border-border/80 bg-card/80 overflow-hidden shadow-sm backdrop-blur-sm lg:col-span-3">
                    <div className={`bg-gradient-to-r h-1 w-full ${theme.topAccentBar}`} />
                    <CardHeader className="pb-4">
                        <CardTitle className="text-base font-semibold">Send a Message</CardTitle>
                        <CardDescription>All fields marked with * are required.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div role="status" aria-live="polite" className="mb-4 space-y-3">
                            {flash?.success && (
                                <Alert>
                                    <CheckCircle2 className="size-4" />
                                    <AlertTitle>Message sent</AlertTitle>
                                    <AlertDescription>{flash.success}</AlertDescription>
                                </Alert>
                            )}
                            {(flash?.error || errors.hp_field) && (
                                <Alert variant="destructive">
                                    <AlertCircle className="size-4" />
                                    <AlertTitle>Unable to send message</AlertTitle>
                                    <AlertDescription>{flash?.error || errors.hp_field}</AlertDescription>
                                </Alert>
                            )}
                        </div>

                        <form action={route('contact.store')} method="POST" onSubmit={submit} aria-labelledby="contact-heading" className="space-y-5">
                            {/* Honeypot anti-spam field hidden from users, autofill, and assistive tech */}
                            <div className="sr-only" aria-hidden="true">
                                <input
                                    id="hp_field"
                                    name="hp_field"
                                    type="text"
                                    tabIndex={-1}
                                    autoComplete="new-password"
                                    value={data.hp_field}
                                    onChange={(e) => setData('hp_field', e.target.value)}
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="contact-name">
                                        Full name <span aria-hidden="true">*</span>
                                    </Label>
                                    <Input
                                        ref={nameRef}
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        autoComplete="name"
                                        required
                                        minLength={2}
                                        maxLength={120}
                                        placeholder="Jane Doe"
                                        value={data.name}
                                        onChange={(e) => {
                                            setData('name', e.target.value);
                                            if (errors.name) clearErrors('name');
                                        }}
                                        aria-invalid={errors.name ? 'true' : 'false'}
                                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                                    />
                                    {errors.name && (
                                        <p id="contact-name-error" role="alert" className="text-destructive text-xs">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="contact-email">
                                        Email address <span aria-hidden="true">*</span>
                                    </Label>
                                    <Input
                                        ref={emailRef}
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        autoCorrect="off"
                                        autoCapitalize="none"
                                        spellCheck={false}
                                        required
                                        maxLength={180}
                                        placeholder="jane@company.com"
                                        value={data.email}
                                        onChange={(e) => {
                                            setData('email', e.target.value);
                                            if (errors.email) clearErrors('email');
                                        }}
                                        aria-invalid={errors.email ? 'true' : 'false'}
                                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                                    />
                                    {errors.email && (
                                        <p id="contact-email-error" role="alert" className="text-destructive text-xs">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="contact-subject">
                                    Subject <span aria-hidden="true">*</span>
                                </Label>
                                <Input
                                    ref={subjectRef}
                                    id="contact-subject"
                                    name="subject"
                                    type="text"
                                    required
                                    minLength={3}
                                    maxLength={180}
                                    placeholder="Project inquiry or collaboration"
                                    value={data.subject}
                                    onChange={(e) => {
                                        setData('subject', e.target.value);
                                        if (errors.subject) clearErrors('subject');
                                    }}
                                    aria-invalid={errors.subject ? 'true' : 'false'}
                                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                                />
                                {errors.subject && (
                                    <p id="contact-subject-error" role="alert" className="text-destructive text-xs">
                                        {errors.subject}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="contact-message">
                                    Message <span aria-hidden="true">*</span>
                                </Label>
                                <Textarea
                                    ref={messageRef}
                                    id="contact-message"
                                    name="message"
                                    required
                                    minLength={10}
                                    maxLength={4000}
                                    rows={5}
                                    placeholder="Share a brief overview of your project, timeline, and goals..."
                                    value={data.message}
                                    onChange={(e) => {
                                        setData('message', e.target.value);
                                        if (errors.message) clearErrors('message');
                                    }}
                                    aria-invalid={errors.message ? 'true' : 'false'}
                                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                                />
                                {errors.message && (
                                    <p id="contact-message-error" role="alert" className="text-destructive text-xs">
                                        {errors.message}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                                <p className="text-muted-foreground text-xs">Protected by rate limiting and spam filtering.</p>
                                <Button type="submit" disabled={processing} className={theme.primaryButton}>
                                    <Send className="mr-2 size-4" />
                                    {processing ? 'Sending...' : 'Send message'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}
