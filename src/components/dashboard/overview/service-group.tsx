"use client";

import { ComplianceCard } from "@/components/content/compliance-card";
import { DashboardItem } from "@/lib/policy-definitions";
import { LayoutGrid } from "lucide-react";

interface ServiceGroupProps {
    title: string;
    items: DashboardItem[];
}

export function ServiceGroup({ title, items }: ServiceGroupProps) {
    if (items.length === 0) return null;

    return (
        <div className="space-y-2">
            <div className="bg-muted/30 px-4 py-2 rounded border-l-4 border-l-blue-500 flex items-center gap-2">
                <LayoutGrid className="w-3 h-3 text-muted-foreground" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {title}
                </h3>
            </div>
            <div className="space-y-3">
                {items.map((item) => (
                    <ComplianceCard key={item.id} {...item} />
                ))}
            </div>
        </div>
    );
}
