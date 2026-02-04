import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TrialBanner() {
    return (
        <div className="mx-6 mt-4 p-3 bg-blue-900/20 border border-blue-500/30 rounded-md flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm text-blue-200">
                <div className="bg-blue-500/20 p-1.5 rounded-full">
                    <Zap className="w-4 h-4 text-blue-400 fill-blue-400" />
                </div>
                <span>
                    <span className="font-bold">Trial Active:</span> You have <span className="font-bold">7 Days</span> left to run unlimited scans and generate reports.
                </span>
            </div>
            <Button size="sm" className="bg-white text-black hover:bg-white/90 font-bold h-8">
                Upgrade Now
            </Button>
        </div>
    );
}
