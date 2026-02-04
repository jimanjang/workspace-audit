"use client";

import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { TrialBanner } from "@/components/content/trial-banner";
import { FilterToolbar } from "@/components/content/filter-toolbar";
import { ComplianceCard } from "@/components/content/compliance-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RotateCcw, Download, FileJson, Loader2 } from "lucide-react";
import { getPolicies } from "@/app/actions/policies";
import { DashboardItem } from "@/lib/policy-definitions";

export default function IdentityPage() {
    const [data, setData] = useState<DashboardItem[]>([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        setLoading(true);
        try {
            // "security" corresponds to the setting type prefix for key security settings (2SV, Password)
            const policies = await getPolicies("security");
            setData(policies);
        } catch (error) {
            console.error("Failed to load identity policies:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Filter for 2-Step Verification tab
    const twoStepItems = data.filter(item => item.subtitle.includes("two_step"));

    // Filter for Password Management tab
    const passwordItems = data.filter(item => item.subtitle.includes("password"));

    return (
        <MainLayout>
            <div className="flex flex-col flex-1">
                {/* Header */}
                <div className="px-6 py-4 flex items-center justify-between border-b">
                    <h1 className="text-xl font-bold text-foreground">Identity & Authentication</h1>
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

                <div className="flex-1 px-6 py-4">
                    <Tabs defaultValue="2step" className="space-y-4">
                        <TabsList className="bg-transparent p-0 border-b w-full justify-start h-auto rounded-none space-x-6">
                            <TabsTrigger
                                value="2step"
                                className="bg-transparent border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:text-blue-500 rounded-none px-0 pb-2 text-xs font-medium text-muted-foreground"
                            >
                                2-Step Verification
                            </TabsTrigger>
                            <TabsTrigger
                                value="password"
                                className="bg-transparent border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:text-blue-500 rounded-none px-0 pb-2 text-xs font-medium text-muted-foreground"
                            >
                                Password Management
                            </TabsTrigger>
                        </TabsList>

                        <div className="pt-2">
                            {loading ? (
                                <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-2">
                                    <Loader2 className="w-8 h-8 animate-spin" />
                                    <p className="text-xs">Fetching identity policies...</p>
                                </div>
                            ) : (
                                <>
                                    <TabsContent value="2step" className="space-y-3 m-0">
                                        {twoStepItems.length > 0 ? (
                                            twoStepItems.map(item => (
                                                <ComplianceCard key={item.id} {...item} />
                                            ))
                                        ) : (
                                            <div className="text-center py-20 border-2 border-dashed rounded-lg bg-card/10">
                                                <p className="text-sm text-muted-foreground">No 2-Step Verification policies found.</p>
                                            </div>
                                        )}
                                    </TabsContent>

                                    <TabsContent value="password" className="space-y-3 m-0">
                                        {passwordItems.length > 0 ? (
                                            passwordItems.map(item => (
                                                <ComplianceCard key={item.id} {...item} />
                                            ))
                                        ) : (
                                            <div className="text-center py-20 border-2 border-dashed rounded-lg bg-card/10">
                                                <p className="text-sm text-muted-foreground">No Password Management policies found.</p>
                                            </div>
                                        )}
                                    </TabsContent>
                                </>
                            )}
                        </div>
                    </Tabs>
                </div>
            </div>
        </MainLayout>
    );
}
