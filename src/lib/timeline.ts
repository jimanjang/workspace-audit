"use server";

export interface TimelineEvent {
    id: string;
    timestamp: string;
    type: "fix_setting" | "accept_risk" | "scan";
    policyTitle: string;
    settingType: string;
    previousValue: string;
    newValue: string;
    appliedTo: string[];
    status: "success" | "failed";
    actor: string;
}

// In-memory storage for timeline events (will reset on server restart)
// In production, this should be replaced with a database
let timelineEvents: TimelineEvent[] = [];

export async function addTimelineEvent(
    event: Omit<TimelineEvent, 'id' | 'timestamp'>
): Promise<TimelineEvent> {
    const newEvent: TimelineEvent = {
        ...event,
        id: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString()
    };

    timelineEvents.unshift(newEvent); // Add to beginning for chronological order

    // Keep only the last 100 events in memory
    if (timelineEvents.length > 100) {
        timelineEvents = timelineEvents.slice(0, 100);
    }

    return newEvent;
}

export async function getTimelineEvents(): Promise<TimelineEvent[]> {
    return timelineEvents;
}

export async function clearTimelineEvents(): Promise<void> {
    timelineEvents = [];
}
