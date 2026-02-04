"use client";

import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface HealthScoreProps {
    score: number;
}

export function HealthScore({ score }: HealthScoreProps) {
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    // Determine color based on score
    const getColor = (s: number) => {
        if (s >= 80) return "text-green-500";
        if (s >= 50) return "text-yellow-500";
        return "text-red-500";
    };

    const colorClass = getColor(score);

    return (
        <div className="flex flex-col items-center justify-center p-6 bg-card rounded-lg border shadow-sm h-full relative">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wider">
                Health Score <Info className="w-3 h-3" />
            </div>

            <div className="relative w-40 h-40 flex items-center justify-center">
                {/* Background Circle */}
                <svg className="transform -rotate-90 w-full h-full">
                    <circle
                        className="text-muted/20"
                        strokeWidth="12"
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx="80"
                        cy="80"
                    />
                    {/* Progress Circle */}
                    <circle
                        className={cn("transition-all duration-1000 ease-out", colorClass)}
                        strokeWidth="12"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx="80"
                        cy="80"
                    />
                </svg>
                <div className={cn("absolute text-5xl font-black", colorClass)}>
                    {score}
                </div>
            </div>

            <div className="mt-4 flex flex-col items-center gap-2">
                <div className="text-[10px] font-bold bg-red-900/30 text-red-400 px-2 py-0.5 rounded border border-red-500/30">
                    Bottom 40% of Organizations
                </div>
            </div>
        </div>
    );
}
