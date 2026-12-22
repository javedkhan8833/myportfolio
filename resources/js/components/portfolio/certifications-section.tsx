import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { getAccentTheme } from '@/lib/accent-theme';
import { type AccentColor, type Certification } from '@/types';
import { Award, ExternalLink, FileText, Maximize2, Tag, Trophy } from 'lucide-react';
import { useMemo, useState } from 'react';

interface CertificationsSectionProps {
    certifications: Certification[];
    accentColor?: AccentColor;
}

const isPdfFile = (url?: string | null) => Boolean(url && url.toLowerCase().endsWith('.pdf'));

export function CertificationsSection({ certifications, accentColor }: CertificationsSectionProps) {
    const [typeFilter, setTypeFilter] = useState<'all' | 'certification' | 'achievement'>('all');
    const [categoryFilter, setCategoryFilter] = useState<string>('All');
    const [previewItem, setPreviewItem] = useState<Certification | null>(null);
    const theme = getAccentTheme(accentColor);

    const hasCertifications = useMemo(() => certifications.some((c) => c.type === 'certification'), [certifications]);
    const hasAchievements = useMemo(() => certifications.some((c) => c.type === 'achievement'), [certifications]);

    const categories = useMemo(() => {
        const seen = new Set<string>();
        for (const item of certifications) {
            if (item.category && item.category.trim() !== '') {
                seen.add(item.category.trim());
            }
        }
        return Array.from(seen);
    }, [certifications]);

    const filtered = useMemo(() => {
        return certifications.filter((item) => {
            const matchesType = typeFilter === 'all' || item.type === typeFilter;
            const matchesCategory = categoryFilter === 'All' || (item.category || 'General') === categoryFilter;
            return matchesType && matchesCategory;
        });
    }, [certifications, typeFilter, categoryFilter]);

    if (certifications.length === 0) {
        return null;
    }

    return (
        <section id="certifications" aria-labelledby="certifications-heading" className="scroll-mt-24 py-16 md:py-24">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="space-y-3">
                    <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${theme.softBadge}`}>
                        <Award className="size-3.5" />
                        <span>Credentials &amp; Recognition</span>
                    </div>
                    <h2 id="certifications-heading" className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
                        Certifications &amp; Achievements
                    </h2>
                </div>

                {hasCertifications && hasAchievements && (
                    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter credentials by type">
                        {[
                            { key: 'all', label: 'All' },
                            { key: 'certification', label: 'Certifications' },
                            { key: 'achievement', label: 'Achievements' },
                        ].map((tab) => (
                            <Button
                                key={tab.key}
                                type="button"
                                size="sm"
                                variant={typeFilter === tab.key ? 'default' : 'outline'}
                                className={typeFilter === tab.key ? theme.primaryButton : undefined}
                                onClick={() => setTypeFilter(tab.key as 'all' | 'certification' | 'achievement')}
                                aria-pressed={typeFilter === tab.key}
                            >
                                {tab.label}
                            </Button>
                        ))}
                    </div>
                )}
            </div>

            {/* Category Filter Pills */}
            {categories.length > 1 && (
                <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter certifications by category">
                    <span className="text-muted-foreground mr-1 inline-flex items-center gap-1 text-xs font-medium">
                        <Tag className="size-3.5" />
                        Category:
                    </span>
                    {['All', ...categories].map((category) => {
                        const count =
                            category === 'All'
                                ? certifications.filter((item) => typeFilter === 'all' || item.type === typeFilter).length
                                : certifications.filter(
                                      (item) =>
                                          (typeFilter === 'all' || item.type === typeFilter) &&
                                          (item.category || 'General') === category,
                                  ).length;

                        return (
                            <Button
                                key={category}
                                type="button"
                                size="sm"
                                variant={categoryFilter === category ? 'secondary' : 'ghost'}
                                className={`h-8 rounded-full px-3 text-xs ${
                                    categoryFilter === category ? 'border-border border font-semibold' : 'text-muted-foreground'
                                }`}
                                onClick={() => setCategoryFilter(category)}
                                aria-pressed={categoryFilter === category}
                            >
                                <span>{category}</span>
                                <span className="ml-1.5 opacity-70 tabular-nums">({count})</span>
                            </Button>
                        );
                    })}
                </div>
            )}

            {filtered.length === 0 ? (
                <div className="border-border rounded-xl border border-dashed p-10 text-center">
                    <p className="text-muted-foreground text-sm">No certifications or achievements match the selected filters.</p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((item) => {
                        const isAchievement = item.type === 'achievement';
                        const isPdf = isPdfFile(item.certificate_file);
                        const hasImage = Boolean(item.certificate_file && !isPdf);

                        return (
                            <Card
                                key={item.id}
                                className={`border-border/80 bg-card/80 group flex h-full flex-col justify-between overflow-hidden backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${theme.cardHoverBorder}`}
                            >
                                <div>
                                    {/* Certificate Preview Banner */}
                                    {hasImage && item.certificate_file ? (
                                        <button
                                            type="button"
                                            onClick={() => setPreviewItem(item)}
                                            className="border-border/60 bg-muted/30 relative block aspect-[16/10] w-full overflow-hidden border-b text-left"
                                            aria-label={`View full certificate for ${item.title}`}
                                        >
                                            <img
                                                src={item.certificate_file}
                                                alt={`${item.title} certificate`}
                                                loading="lazy"
                                                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <span className="bg-background/85 text-foreground absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium opacity-0 shadow-sm backdrop-blur-md transition-opacity group-hover:opacity-100">
                                                <Maximize2 className="size-3" />
                                                Inspect
                                            </span>
                                        </button>
                                    ) : isPdf && item.certificate_file ? (
                                        <a
                                            href={item.certificate_file}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`bg-gradient-to-br border-border/60 relative flex aspect-[16/10] w-full items-center justify-center border-b p-5 ${theme.coverGradient}`}
                                        >
                                            <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
                                            <div className="border-border/60 bg-background/85 relative flex items-center gap-3 rounded-xl border px-4 py-3 shadow-sm backdrop-blur-md">
                                                <span className={`inline-flex size-9 items-center justify-center rounded-lg ${theme.iconBox}`}>
                                                    <FileText className="size-4" />
                                                </span>
                                                <div>
                                                    <p className="text-foreground text-xs font-semibold">PDF Certificate</p>
                                                    <p className="text-muted-foreground text-[11px]">Click to open document</p>
                                                </div>
                                            </div>
                                        </a>
                                    ) : (
                                        <div className={`bg-gradient-to-r h-1 w-full ${theme.topAccentBar}`} />
                                    )}

                                    <CardHeader className="space-y-3 pb-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                <Badge className={`border text-[11px] font-medium ${theme.softBadge}`}>
                                                    {isAchievement ? (
                                                        <>
                                                            <Trophy className="mr-1 size-3" />
                                                            Achievement
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Award className="mr-1 size-3" />
                                                            Certification
                                                        </>
                                                    )}
                                                </Badge>
                                                {item.category && (
                                                    <Badge variant="outline" className="text-muted-foreground text-[11px] font-normal">
                                                        {item.category}
                                                    </Badge>
                                                )}
                                            </div>
                                            {item.issued_at && (
                                                <span className="text-muted-foreground text-xs tabular-nums">{item.issued_at}</span>
                                            )}
                                        </div>

                                        <div>
                                            <CardTitle className="text-base leading-snug font-semibold tracking-tight">{item.title}</CardTitle>
                                            <p className="text-muted-foreground mt-1 text-xs font-medium">{item.issuer}</p>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="space-y-2 pb-4">
                                        {item.description && (
                                            <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                                        )}
                                        {item.credential_id && (
                                            <p className="text-muted-foreground text-xs">
                                                Credential ID: <span className="text-foreground font-mono">{item.credential_id}</span>
                                            </p>
                                        )}
                                    </CardContent>
                                </div>

                                {(item.certificate_file || item.credential_url) && (
                                    <CardFooter className="border-border/60 bg-muted/20 flex items-center justify-between gap-2 border-t py-3 text-xs">
                                        {hasImage ? (
                                            <button
                                                type="button"
                                                onClick={() => setPreviewItem(item)}
                                                className="text-foreground hover:opacity-80 inline-flex items-center gap-1 font-medium transition-opacity"
                                            >
                                                <Maximize2 className="size-3.5" />
                                                <span>View certificate</span>
                                            </button>
                                        ) : isPdf && item.certificate_file ? (
                                            <a
                                                href={item.certificate_file}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-foreground hover:opacity-80 inline-flex items-center gap-1 font-medium transition-opacity"
                                            >
                                                <FileText className="size-3.5" />
                                                <span>Open PDF</span>
                                            </a>
                                        ) : (
                                            <span />
                                        )}

                                        {item.credential_url && (
                                            <a
                                                href={item.credential_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                                            >
                                                <span>Verify</span>
                                                <ExternalLink className="size-3.5" />
                                            </a>
                                        )}
                                    </CardFooter>
                                )}
                            </Card>
                        );
                    })}
                </div>
            )}

            {/* Fullscreen Certificate Lightbox */}
            <Dialog open={previewItem !== null} onOpenChange={(open) => !open && setPreviewItem(null)}>
                <DialogContent className="max-w-4xl p-4 sm:p-6">
                    {previewItem && (
                        <>
                            <DialogHeader>
                                <DialogTitle>{previewItem.title}</DialogTitle>
                                <DialogDescription>
                                    {previewItem.category ? `${previewItem.category} · ` : ''}
                                    {previewItem.issuer}
                                    {previewItem.issued_at ? ` · ${previewItem.issued_at}` : ''}
                                    {previewItem.credential_id ? ` · ID: ${previewItem.credential_id}` : ''}
                                </DialogDescription>
                            </DialogHeader>
                            {previewItem.certificate_file && (
                                <div className="bg-muted/20 overflow-hidden rounded-lg border">
                                    <img
                                        src={previewItem.certificate_file}
                                        alt={`${previewItem.title} full certificate`}
                                        className="max-h-[75vh] w-full object-contain"
                                    />
                                </div>
                            )}
                            {previewItem.credential_url && (
                                <div className="flex justify-end">
                                    <Button asChild variant="outline" size="sm">
                                        <a href={previewItem.credential_url} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="mr-1.5 size-3.5" />
                                            Verify Credential Online
                                        </a>
                                    </Button>
                                </div>
                            )}
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </section>
    );
}
