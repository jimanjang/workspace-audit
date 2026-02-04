"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    History,
    Clock,
    ShieldAlert,
    Fingerprint,
    Scale,
    Zap,
    Terminal,
    Calendar,
    MessageSquare,
    BookOpen,
    HardDrive,
    Mail,
    Users,
    Store,
    Video,
    Globe,
    Download,
    Activity,
    UserCheck,
    ShieldCheck,
    Briefcase
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const sidebarLinks = [
    {
        title: "OVERVIEW",
        links: [
            { name: "Overview", icon: LayoutDashboard, href: "/" },
            { name: "Report History", icon: History, href: "/reports" },
            { name: "Security Timeline", icon: Clock, href: "/timeline" },
        ]
    },
    {
        title: "CORE AREAS",
        links: [
            { name: "All Issues", icon: ShieldAlert, href: "/core/issues" },
            { name: "Identity & Authentication", icon: Fingerprint, href: "/core/identity" },
            { name: "Legal & Compliance", icon: Scale, href: "/core/legal" },
            { name: "Rules & Detectors", icon: Zap, href: "/core/rules" },
            { name: "API Controls", icon: Terminal, href: "/core/api" },
        ]
    },
    {
        title: "SERVICES",
        links: [
            { name: "Calendar", icon: Calendar, href: "/services/calendar" },
            { name: "Chat", icon: MessageSquare, href: "/services/chat" },
            { name: "Classroom", icon: BookOpen, href: "/services/classroom" },
            { name: "Drive and Docs", icon: HardDrive, href: "/services/drive-and-docs" },
            { name: "Gmail", icon: Mail, href: "/services/gmail" },
            { name: "Groups for Business", icon: Users, href: "/services/groups" },
            { name: "Marketplace", icon: Store, href: "/services/marketplace" },
            { name: "Meet", icon: Video, href: "/services/meet" },
            { name: "Sites", icon: Globe, href: "/services/sites" },
            { name: "User Takeout", icon: Download, href: "/services/takeout" },
            { name: "Service Status", icon: Activity, href: "/services/status" },
        ]
    },
    {
        title: "RISK CENTER",
        links: [
            { name: "Google Groups", icon: Users, href: "/risk/groups" },
            { name: "Group Members", icon: UserCheck, href: "/risk/members" },
            { name: "Shared Drives", icon: HardDrive, href: "/risk/drives" },
            { name: "Third-Party Apps", icon: Zap, href: "/risk/apps" },
            { name: "User Security", icon: ShieldCheck, href: "/risk/security" },
            { name: "Admin Roles", icon: Briefcase, href: "/risk/roles" },
        ]
    }
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="w-60 border-r bg-sidebar h-screen flex flex-col shrink-0">
            <div className="h-12 border-b flex items-center px-4 gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-500" />
                <span className="font-bold text-sm text-blue-500 tracking-tight">Workspace Audit</span>
            </div>

            <ScrollArea className="flex-1">
                <div className="p-2 space-y-4">
                    {sidebarLinks.map((section) => (
                        <div key={section.title} className="space-y-1">
                            <h3 className="px-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                                {section.title}
                            </h3>
                            <div className="space-y-0.5">
                                {section.links.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className={cn(
                                            "flex items-center gap-2 px-3 py-1.5 text-xs rounded-md transition-colors",
                                            pathname === link.href
                                                ? "bg-primary/20 text-primary font-medium"
                                                : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                        )}
                                    >
                                        <link.icon className="w-4 h-4" />
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </div>
    );
}
