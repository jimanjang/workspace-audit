"use server";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { fetchPoliciesByService, DashboardItem } from "@/lib/policies-api";

export async function getPolicies(serviceName: string): Promise<DashboardItem[]> {
    const session: any = await getServerSession(authOptions);

    if (!session?.accessToken) {
        throw new Error("No access token found in session. Please sign in.");
    }

    return await fetchPoliciesByService(serviceName, session.accessToken);
}

