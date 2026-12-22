import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    url: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface FlashMessages {
    success?: string | null;
    error?: string | null;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    flash?: FlashMessages;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
}

export interface Project {
    id: number;
    title: string;
    slug: string;
    summary: string;
    description: string;
    category: string;
    tech_stack: string[];
    live_url: string | null;
    repo_url: string | null;
    image_url: string | null;
    screenshots: string[] | null;
    featured: boolean;
    published: boolean;
    sort_order: number;
    completed_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface ContactMessage {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: 'unread' | 'read' | 'archived';
    ip_address: string | null;
    user_agent: string | null;
    read_at: string | null;
    created_at: string;
    updated_at: string;
}

export type CertificationType = 'certification' | 'achievement';

export interface Certification {
    id: number;
    title: string;
    type: CertificationType;
    category: string;
    issuer: string;
    issued_at: string | null;
    credential_id: string | null;
    credential_url: string | null;
    description: string | null;
    certificate_file: string | null;
    published: boolean;
    sort_order: number;
    created_at: string;
    updated_at: string;
}

export type AccentColor = 'indigo' | 'violet' | 'emerald' | 'amber' | 'rose' | 'sky';

export type PortfolioStat = {
    value: string;
    label: string;
};

export type PortfolioService = {
    title: string;
    description: string;
};

export interface ProfileSetting {
    id?: number;
    site_name: string;
    full_name: string;
    role_title: string | null;
    avatar_url: string | null;
    accent_color: AccentColor;
    headline: string;
    bio: string;
    location: string | null;
    availability_status: string;
    email: string;
    phone: string | null;
    github_url: string | null;
    linkedin_url: string | null;
    x_url: string | null;
    website_url: string | null;
    resume_url: string | null;
    skills: string[];
    stats: PortfolioStat[];
    services: PortfolioService[];
    footer_text: string | null;
}
