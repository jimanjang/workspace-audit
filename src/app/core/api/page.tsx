"use client";

import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { TrialBanner } from "@/components/content/trial-banner";
import { FilterToolbar } from "@/components/content/filter-toolbar";
import { ComplianceCard } from "@/components/content/compliance-card";
import { Button } from "@/components/ui/button";
import { RotateCcw, Download, FileJson, Loader2 } from "lucide-react";
import { getPolicies } from "@/app/actions/policies";
import { DashboardItem } from "@/lib/policy-definitions";

export default function ApiControlsPage() {
    const [data, setData] = useState<DashboardItem[]>([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        setLoading(true);
        try {
            // "api" corresponds to the setting type prefix we expect for API settings
            // In policy-definitions.ts we defined "api.unconfigured_third_party_apps"
            const policies = await getPolicies("api");
            setData(policies);
        } catch (error) {
            console.error("Failed to load API policies:", error);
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
                    <h1 className="text-xl font-bold text-foreground">API Controls</h1>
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
                    {/* Tab Headers (Static for now as per design) */}
                    <div className="flex gap-4 border-b pb-2 mb-4">
                        <button className="text-xs font-bold text-blue-400 border-b-2 border-blue-400 pb-2 -mb-[9px]">
                            API Controls
                        </button>
                    </div>

                    <div className="space-y-3">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-2">
                                <Loader2 className="w-8 h-8 animate-spin" />
                                <p className="text-xs">Fetching API policies...</p>
                            </div>
                        ) : data.length > 0 ? (
                            data.map((item) => (
                                <ComplianceCard key={item.id} {...item} />
                            ))
                        ) : (
                            <div className="text-center py-20 border-2 border-dashed rounded-lg bg-card/10">
                                <p className="text-sm text-muted-foreground">No API control policies found.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
