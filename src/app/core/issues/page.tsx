"use client";

import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { TrialBanner } from "@/components/content/trial-banner";
import { FilterToolbar } from "@/components/content/filter-toolbar";
import { ComplianceCard } from "@/components/content/compliance-card";
import { Button } from "@/components/ui/button";
import { RotateCcw, Download, FileJson, Loader2, AlertTriangle } from "lucide-react";
import { getAllIssues } from "@/app/actions/overview";
import { DashboardItem } from "@/lib/policy-definitions";

export default function IssuesPage() {
    const [data, setData] = useState<DashboardItem[]>([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        setLoading(true);
        try {
            const issues = await getAllIssues();
            setData(issues);
        } catch (error) {
            console.error("Failed to load issues:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    return (
        <MainLayout>
            <div className="flex flex-col flex-1">
                {/* Header */}
                <div className="px-6 py-4 flex items-center justify-between border-b">
                    <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                        All Issues
                    </h1>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            className="h-8 text-[11px] border-muted-foreground/20 bg-card/30"
                            onClick={loadData}
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5 mr-1.5" />}
                            Refresh
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 text-[11px] border-muted-foreground/20 bg-card/30 text-muted-foreground">
                            <Download className="w-3.5 h-3.5 mr-1.5" /> Export PDF
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 text-[11px] border-muted-foreground/20 bg-card/30 text-muted-foreground">
                            <FileJson className="w-3.5 h-3.5 mr-1.5" /> Export CSV
                        </Button>
                    </div>
                </div>

                <TrialBanner />

                <FilterToolbar />

                <div className="flex-1 px-6 py-4 space-y-3">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-2">
                            <Loader2 className="w-8 h-8 animate-spin" />
                            <p className="text-xs">Scanning for security issues...</p>
                        </div>
                    ) : data.length > 0 ? (
                        data.map((item) => (
                            <ComplianceCard key={item.id} {...item} onSettingFixed={loadData} />
                        ))
                    ) : (
                        <div className="text-center py-20 border-2 border-dashed rounded-lg bg-card/10">
                            <p className="text-sm text-muted-foreground">Great job! No security issues found.</p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
