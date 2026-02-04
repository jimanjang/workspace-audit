"use client";

import { HeartPulse } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface CoreHealthCheckProps {
    passed: number;
    total: number;
}

export function CoreHealthCheck({ passed, total }: CoreHealthCheckProps) {
    const percentage = total > 0 ? (passed / total) * 100 : 0;

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <HeartPulse className="w-5 h-5 text-red-500" />
                    <h2 className="text-lg font-bold text-foreground">Core Security Health Check</h2>
                </div>
                <Badge variant="outline" className="font-bold text-base px-3 py-1 bg-card">
                    {passed} / {total} Passed
                </Badge>
            </div>

            <Progress value={percentage} className="h-2" indicatorClassName="bg-green-500" />

            <p className="text-xs text-muted-foreground">
                These are the {total} most critical settings every Google Workspace admin must configure.
            </p>
        </div>
    );
}
