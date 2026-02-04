"use client";

import { ShieldCheck, Info, AlertTriangle } from "lucide-react";

interface StatsCardsProps {
    secureCount: number;
    riskCount: number;
}

export function StatsCards({ secureCount, riskCount }: StatsCardsProps) {
    return (
        <div className="grid grid-cols-2 gap-4 h-full">
            {/* Secure Settings Card */}
            <div className="flex flex-col items-center justify-center p-6 bg-card rounded-lg border shadow-sm">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wider">
                    Secure Settings <Info className="w-3 h-3" />
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-5xl font-black text-green-500">
                        {secureCount}
                    </div>
                    <ShieldCheck className="w-12 h-12 text-green-500/20" />
                </div>
                <div className="mt-2 text-sm text-muted-foreground font-medium">
                    Passing Checks
                </div>
            </div>

            {/* Action Items Card */}
            <div className="flex flex-col items-center justify-center p-6 bg-card rounded-lg border shadow-sm">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wider">
                    Action Items <Info className="w-3 h-3" />
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-5xl font-black text-red-500">
                        {riskCount}
                    </div>
                    <AlertTriangle className="w-12 h-12 text-red-500/20" />
                </div>
                <div className="mt-2 text-sm text-muted-foreground font-medium">
                    Risks Detected
                </div>
            </div>
        </div>
    );
}
