"use client";

import { useState } from "react";
import {
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    Info,
    ArrowRight,
    ShieldCheck,
    ExternalLink,
    Wrench,
    Loader2,
    AlertTriangle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getAdminConsoleUrl } from "@/app/actions/policies";

interface ComplianceCardProps {
    id: string;
    title: string;
    subtitle: string;
    status: "Compliant" | "Accepted" | "High";
    current: string;
    recommended: string;
    description: string;
    appliedTo: string[];
    targetsCount: number;
    learnMoreUrl?: string;
    onSettingFixed?: () => void;
}

export function ComplianceCard({
    id,
    title,
    subtitle,
    status,
    current,
    recommended,
    description,
    appliedTo,
    targetsCount,
    learnMoreUrl,
    onSettingFixed
}: ComplianceCardProps) {
    const [expanded, setExpanded] = useState(false);
    const [fixing, setFixing] = useState(false);
    const [fixError, setFixError] = useState<string | null>(null);
    const [fixSuccess, setFixSuccess] = useState(false);

    const statusColors = {
        Compliant: "bg-green-500/20 text-green-400 border-green-500/30",
        Accepted: "bg-gray-500/20 text-gray-400 border-gray-500/30",
        High: "bg-red-500/20 text-red-400 border-red-500/30",
    };

    const handleLearnMore = () => {
        if (learnMoreUrl) {
            window.open(learnMoreUrl, "_blank", "noopener,noreferrer");
        } else {
            console.warn("No documentation URL available for this policy.");
        }
    };

    const handleFixSetting = async (e: React.MouseEvent) => {
        e.stopPropagation();
        setFixing(true);
        setFixError(null);
        setFixSuccess(false);

        try {
            const result = await getAdminConsoleUrl(subtitle);
            if (result.success && result.adminConsoleUrl) {
                window.open(result.adminConsoleUrl, "_blank", "noopener,noreferrer");
                // We mark it as success to show that we've followed the link
                setFixSuccess(true);
            } else {
                setFixError(result.message);
            }
        } catch (error: any) {
            setFixError(error.message || "Failed to open Admin Console");
        } finally {
            setFixing(false);
        }
    };

    return (
        <div className={cn(
            "border rounded-lg overflow-hidden transition-all",
            expanded ? "bg-card/50" : "bg-card/30"
        )}>
            {/* Header */}
            <div
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-card/50"
                onClick={() => setExpanded(!expanded)}
            >
                <div className="flex items-center gap-4">
                    <CheckCircle2 className={cn(
                        "w-5 h-5",
                        status === "Compliant" ? "text-green-500" : status === "Accepted" ? "text-gray-500" : "text-red-500"
                    )} />
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="font-medium text-sm text-foreground">{title}</h3>
                            <Badge variant="outline" className={cn("text-[10px] h-5 px-1.5 font-bold", statusColors[status])}>
                                {status}
                            </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="text-[11px] flex gap-4">
                        <span className="text-muted-foreground">Current: <span className="text-foreground font-medium">{current}</span></span>
                        <span className="text-muted-foreground">Rec: <span className="text-green-400 font-medium">{recommended}</span></span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="text-[10px] h-5 px-1.5 border-none">
                            {targetsCount} Targets
                        </Badge>
                        {expanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                    </div>
                </div>
            </div>

            {/* Expanded Content */}
            {expanded && (
                <div className="px-14 pb-4 border-t border-dashed bg-muted/20">
                    <div className="grid grid-cols-2 gap-8 pt-4">
                        {/* Left Column: Description & Applied To */}
                        <div className="space-y-4">
                            <div>
                                <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1.5">Description</h4>
                                <p className="text-xs text-foreground leading-relaxed font-medium">{description}</p>
                            </div>

                            <div>
                                <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Applied To</h4>
                                <div className="flex flex-wrap gap-1.5">
                                    {appliedTo.map(item => (
                                        <Badge key={item} variant="outline" className="bg-accent/50 text-[10px] h-5 px-2 font-medium text-foreground">
                                            {item}
                                        </Badge>
                                    ))}
                                    {targetsCount > appliedTo.length && (
                                        <span className="text-[10px] text-blue-400 ml-1 font-medium">+{targetsCount - appliedTo.length} more</span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Current vs Recommended */}
                        <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center">
                            <div className="space-y-2">
                                <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Current</h4>
                                <div className="bg-accent/30 border rounded p-4 h-24 flex items-center justify-center text-xs font-bold text-foreground overflow-hidden text-center">
                                    {current}
                                </div>
                            </div>

                            <ArrowRight className="w-4 h-4 text-muted-foreground mt-6" />

                            <div className="space-y-2">
                                <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Recommended</h4>
                                <div className="bg-green-500/5 border border-green-500/20 rounded p-4 h-24 text-xs">
                                    <span className="text-green-500 font-extrabold block mb-1">Target:</span>
                                    <p className="text-muted-foreground text-[11px] font-medium">{recommended}</p>
                                    <div className="mt-2 pt-2 border-t border-green-500/10">
                                        <span className="text-[9px] text-muted-foreground italic">CIS Benchmarks align with recommended settings.</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    {/* Footer Actions */}
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-dashed">
                        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                            <Badge variant="outline" className="text-[9px] h-4 px-1 flex items-center gap-1 border-muted-foreground/30">
                                <ShieldCheck className="w-2.5 h-2.5" /> CIS 3.1.2.1.1.3 (L2)
                            </Badge>
                            <Info className="w-3 h-3 ml-2" />
                            <span>최상의 보안성을 유지하려면 권장 설정을 적용하십시오.</span>
                        </div>

                        <div className="flex gap-2 items-center">
                            {fixError && (
                                <span className="text-[10px] text-red-400 flex items-center gap-1">
                                    <AlertTriangle className="w-3 h-3" />
                                    {fixError}
                                </span>
                            )}
                            {fixSuccess && (
                                <span className="text-[10px] text-green-400 flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3" />
                                    Admin Console opened.
                                </span>
                            )}
                            {status !== "Compliant" && !fixSuccess && (
                                <Button
                                    size="sm"
                                    className="h-7 text-[10px] px-3 bg-emerald-600 hover:bg-emerald-700 text-white"
                                    onClick={handleFixSetting}
                                    disabled={fixing}
                                >
                                    {fixing ? (
                                        <><Loader2 className="w-3 h-3 mr-1.5 animate-spin" /> opening...</>
                                    ) : (
                                        <><Wrench className="w-3 h-3 mr-1.5" /> Fix in Admin Console</>
                                    )}
                                </Button>
                            )}
                            <Button
                                size="sm"
                                variant="outline"
                                className="h-7 text-[10px] px-3 border-muted-foreground/30"
                                onClick={(e) => { e.stopPropagation(); handleLearnMore(); }}
                                disabled={!learnMoreUrl}
                            >
                                Learn More <ExternalLink className="w-2.5 h-2.5 ml-1" />
                            </Button>
                            {status !== "Compliant" && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="h-7 text-[10px] px-3 border-muted-foreground/30 text-muted-foreground"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    Accept Risk
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

