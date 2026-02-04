"use client";

import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { TrialBanner } from "@/components/content/trial-banner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Clock,
    RotateCcw,
    Loader2,
    Wrench,
    CheckCircle2,
    XCircle,
    ArrowRight,
    History
} from "lucide-react";
import { getTimelineEvents, TimelineEvent } from "@/lib/timeline";

export default function TimelinePage() {
    const [events, setEvents] = useState<TimelineEvent[]>([]);
    const [loading, setLoading] = useState(true);

    const loadEvents = async () => {
        setLoading(true);
        try {
            const data = await getTimelineEvents();
            setEvents(data);
        } catch (error) {
            console.error("Failed to load timeline:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadEvents();
    }, []);

    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        return new Intl.DateTimeFormat('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        }).format(date);
    };

    const getEventTypeIcon = (type: string) => {
        switch (type) {
            case 'fix_setting':
                return <Wrench className="w-4 h-4" />;
            case 'accept_risk':
                return <CheckCircle2 className="w-4 h-4" />;
            case 'scan':
                return <RotateCcw className="w-4 h-4" />;
            default:
                return <History className="w-4 h-4" />;
        }
    };

    const getEventTypeLabel = (type: string) => {
        switch (type) {
            case 'fix_setting':
                return 'Fix Setting';
            case 'accept_risk':
                return 'Accept Risk';
            case 'scan':
                return 'Security Scan';
            default:
                return type;
        }
    };

    return (
        <MainLayout>
            <div className="flex flex-col flex-1">
                {/* Header */}
                <div className="px-6 py-4 flex items-center justify-between border-b">
                    <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
                        <Clock className="w-5 h-5 text-blue-500" />
                        Security Timeline
                    </h1>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            className="h-8 text-[11px] border-muted-foreground/20 bg-card/30"
                            onClick={loadEvents}
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5 mr-1.5" />}
                            Refresh
                        </Button>
                    </div>
                </div>

                <TrialBanner />

                <div className="flex-1 px-6 py-4">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-2">
                            <Loader2 className="w-8 h-8 animate-spin" />
                            <p className="text-xs">Loading timeline events...</p>
                        </div>
                    ) : events.length > 0 ? (
                        <div className="relative">
                            {/* Timeline line */}
                            <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

                            <div className="space-y-4">
                                {events.map((event) => (
                                    <div key={event.id} className="relative pl-10">
                                        {/* Timeline dot */}
                                        <div className={`absolute left-2 top-4 w-4 h-4 rounded-full border-2 flex items-center justify-center ${event.status === 'success'
                                                ? 'border-green-500 bg-green-500/20'
                                                : 'border-red-500 bg-red-500/20'
                                            }`}>
                                            {event.status === 'success'
                                                ? <CheckCircle2 className="w-2.5 h-2.5 text-green-500" />
                                                : <XCircle className="w-2.5 h-2.5 text-red-500" />
                                            }
                                        </div>

                                        {/* Event card */}
                                        <div className="border rounded-lg p-4 bg-card/30 hover:bg-card/50 transition-colors">
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className={`p-1.5 rounded ${event.status === 'success'
                                                            ? 'bg-green-500/10 text-green-500'
                                                            : 'bg-red-500/10 text-red-500'
                                                        }`}>
                                                        {getEventTypeIcon(event.type)}
                                                    </div>
                                                    <div>
                                                        <h3 className="font-medium text-sm text-foreground">
                                                            {event.policyTitle}
                                                        </h3>
                                                        <p className="text-xs text-muted-foreground">
                                                            {event.settingType}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Badge
                                                        variant="outline"
                                                        className={`text-[10px] h-5 px-1.5 font-bold ${event.status === 'success'
                                                                ? 'bg-green-500/20 text-green-400 border-green-500/30'
                                                                : 'bg-red-500/20 text-red-400 border-red-500/30'
                                                            }`}
                                                    >
                                                        {event.status === 'success' ? 'Success' : 'Failed'}
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-[10px] h-5 px-1.5 border-none">
                                                        {getEventTypeLabel(event.type)}
                                                    </Badge>
                                                </div>
                                            </div>

                                            <div className="mt-3 flex items-center gap-4 text-xs">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-muted-foreground">From:</span>
                                                    <span className="text-red-400 font-medium">{event.previousValue}</span>
                                                </div>
                                                <ArrowRight className="w-3 h-3 text-muted-foreground" />
                                                <div className="flex items-center gap-2">
                                                    <span className="text-muted-foreground">To:</span>
                                                    <span className="text-green-400 font-medium">{event.newValue}</span>
                                                </div>
                                            </div>

                                            <div className="mt-3 pt-3 border-t border-dashed flex items-center justify-between text-[10px] text-muted-foreground">
                                                <div className="flex items-center gap-2">
                                                    <span>Applied to:</span>
                                                    {event.appliedTo.slice(0, 3).map(target => (
                                                        <Badge key={target} variant="outline" className="text-[9px] h-4 px-1">
                                                            {target}
                                                        </Badge>
                                                    ))}
                                                    {event.appliedTo.length > 3 && (
                                                        <span className="text-blue-400">+{event.appliedTo.length - 3} more</span>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span>By: <span className="text-foreground">{event.actor}</span></span>
                                                    <span>{formatTimestamp(event.timestamp)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-20 border-2 border-dashed rounded-lg bg-card/10">
                            <History className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
                            <p className="text-sm text-muted-foreground">No security events recorded yet.</p>
                            <p className="text-xs text-muted-foreground/70 mt-1">
                                Fix settings from the Issues page to see changes here.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
