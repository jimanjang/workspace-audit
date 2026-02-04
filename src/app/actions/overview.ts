"use server";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { fetchPoliciesByService, DashboardItem } from "@/lib/policies-api";
import { POLICY_DEFINITIONS } from "@/lib/policy-definitions";

export interface OverviewData {
    healthScore: number;
    secureSettingsCount: number;
    totalSettingsCount: number;
    riskCount: number;
    criticalPassed: number;
    criticalTotal: number;
    services: {
        name: string;
        items: DashboardItem[];
    }[];
}

const SERVICES = [
    { id: "drive_and_docs", name: "Drive and Docs" },
    { id: "gmail", name: "Gmail" },
    { id: "calendar", name: "Calendar" },
    { id: "chat", name: "Chat" },
    { id: "security", name: "Identity & Authentication" },
    { id: "api", name: "API Controls" }
];

export async function getAllIssues(): Promise<DashboardItem[]> {
    const data = await getOverviewData();
    if (!data) return [];

    return data.services.flatMap(s => s.items).filter(item => item.status !== "Compliant");
}

export async function getOverviewData(): Promise<OverviewData | null> {
    const session: any = await getServerSession(authOptions);

    if (!session?.accessToken) {
        return null;
    }

    // specific ID map to critical definition
    const criticalDefinitionIds = new Set(
        Object.values(POLICY_DEFINITIONS)
            .filter(def => def.critical)
            .map(def => def.id)
    );

    const serviceResults = await Promise.all(
        SERVICES.map(async (service) => {
            try {
                const items = await fetchPoliciesByService(service.id, session.accessToken);
                return { name: service.name, items };
            } catch (error) {
                console.error(`Error fetching ${service.name}:`, error);
                return { name: service.name, items: [] };
            }
        })
    );

    let secureSettingsCount = 0;
    let totalSettingsCount = 0;
    let riskCount = 0;
    let criticalPassed = 0;
    let criticalTotal = 0; // We count criticals that we actually find in the API response

    // We can also have a fixed total of criticals based on definitions if preferred,
    // but calculating based on fetched items ensures we only count configured policies.
    // Ideally criticalTotal should be constant based on Definitions, but for now let's derive it.

    // Actually, for "5/10 Passed" style, we should probably check against the KNOWN critical definitions.
    // However, fetchPoliciesByService returns grouped DashboardItems.
    // Let's iterate through all items found.

    const allItems = serviceResults.flatMap(s => s.items);

    for (const item of allItems) {
        totalSettingsCount++;

        // Status logic
        if (item.status === "Compliant") {
            secureSettingsCount++;
        } else {
            riskCount++;
        }

        // Critical Check
        // item.id is built as `settingType:techValue` in policies-api.ts, wait no.
        // in policies-api.ts: id: groupKey (settingType:techValue)
        // item.subtitle is the settingType.

        // We need to match item.subtitle (settingType) to POLICY_DEFINITIONS keys.
        // settingType in API usually looks like "settings/drive_and_docs.external_sharing"
        // definition ID is "drive_and_docs.external_sharing"

        const defId = item.subtitle.replace("settings/", "");

        if (criticalDefinitionIds.has(defId)) {
            criticalTotal++;
            if (item.status === "Compliant") {
                criticalPassed++;
            }
        }
    }

    // Health Score Calculation
    const healthScore = totalSettingsCount > 0
        ? Math.round((secureSettingsCount / totalSettingsCount) * 100)
        : 0;

    // Adjust criticalTotal to be at least the number of critical definitions found in config?
    // The user image shows "5 / 10 passed". 
    // If the API doesn't return a policy (e.g. not configured), should it count as failed?
    // For now, let's stick to what we fetched.

    return {
        healthScore,
        secureSettingsCount,
        totalSettingsCount,
        riskCount,
        criticalPassed,
        criticalTotal,
        services: serviceResults
    };
}
