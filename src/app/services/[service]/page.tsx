"use client";

import { useEffect, useState, use } from "react";
import { RotateCcw, Download, FileJson, Loader2 } from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { TrialBanner } from "@/components/content/trial-banner";
import { FilterToolbar } from "@/components/content/filter-toolbar";
import { ComplianceCard } from "@/components/content/compliance-card";
import { Button } from "@/components/ui/button";
import { getPolicies } from "@/app/actions/policies";
import { DashboardItem } from "@/lib/policy-definitions";

interface ServicePageProps {
    params: Promise<{ service: string }>;
}

export default function ServicePage({ params }: ServicePageProps) {
    const { service } = use(params);
    const [data, setData] = useState<DashboardItem[]>([]);
    const [loading, setLoading] = useState(true);

    // Normalize service slug to API format (e.g., "drive-and-docs" -> "drive_and_docs")
    const apiServiceName = service.replace(/-/g, "_");

    // Format display title (e.g., "drive-and-docs" -> "Drive And Docs")
    const displayTitle = service
        .split("-")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    const loadData = async () => {
        setLoading(true);
        setData([]); // Clear previous data when switching services
        try {
            const policies = await getPolicies(apiServiceName);
            setData(policies);
        } catch (error) {
            console.error(`Failed to load policies for ${service}:`, error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, [service]);

    return (
        <MainLayout>
            <div className="flex flex-col flex-1">
                {/* Page Header */}
                <div className="px-6 py-4 flex items-center justify-between border-b">
                    <h1 className="text-xl font-bold text-foreground">{displayTitle}</h1>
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

                <div className="flex-1 px-6 py-4 space-y-4">
                    <div className="flex gap-4 border-b pb-2 mb-4">
                        <button className="text-xs font-bold text-blue-400 border-b-2 border-blue-400 pb-2 -mb-[9px]">
                            Policy settings
                        </button>
                    </div>

                    <div className="space-y-3">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-2">
                                <Loader2 className="w-8 h-8 animate-spin" />
                                <p className="text-xs">Fetching policies for {displayTitle}...</p>
                            </div>
                        ) : data.length > 0 ? (
                            data.map((item) => (
                                <ComplianceCard key={item.id} {...item} onSettingFixed={loadData} />
                            ))
                        ) : (
                            <div className="text-center py-20 border-2 border-dashed rounded-lg bg-card/10">
                                <p className="text-sm text-muted-foreground">No policies found for this service.</p>
                                <p className="text-[10px] text-muted-foreground/60 mt-2 italic">
                                    Checking CIS benchmarks and configuration...
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
