"use server";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { google } from "googleapis";

export async function debugSearchPolicies(keyword: string) {
    const session: any = await getServerSession(authOptions);

    if (!session?.accessToken) {
        throw new Error("No access token found");
    }

    const oauth2Client = new google.auth.OAuth2();
    oauth2Client.setCredentials({ access_token: session.accessToken });

    const cloudidentity = google.cloudidentity({ version: "v1beta1", auth: oauth2Client });

    const customerId = process.env.GOOGLE_CUSTOMER_ID || "customers/my_customer";
    const customerPath = customerId.startsWith('customers/') ? customerId : `customers/${customerId}`;

    // Try a broad list if keyword is empty, or filter if supported
    // The filter syntax logic: setting.type.matches('settings/.*keyword.*')
    const filter = `customer == "${customerPath}"`; // List all first, client side filter if needed? 
    // The lists method is paginated.
    // Let's try to match simplisticly first.

    // Actually, usually we can't wildcard match anywhere.
    // Let's just try to list ALL policies (up to a limit) and map the types.

    try {
        const res: any = await cloudidentity.policies.list({
            parent: customerPath, // It uses parent in some versions or filter
            filter: filter,
            pageSize: 100
        });

        const policies = res.data.policies || [];
        const types = new Set<string>();

        policies.forEach((p: any) => {
            if (p.setting?.type) {
                types.add(p.setting.type);
            }
        });

        return Array.from(types).filter(t => t.includes(keyword));
    } catch (error: any) {
        console.error("Debug fetch error:", error);
        return [`Error: ${error.message}`];
    }
}
