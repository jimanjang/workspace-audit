import { google } from "googleapis";
import { POLICY_DEFINITIONS, getPolicyDefinition } from "./policy-definitions";

export interface DashboardItem {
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
}

// In-memory cache for OU names to minimize API calls
const ouCache = new Map<string, string>();

// Hardcoded mapping for known OUs as a fallback (from user provided table)
const HARDCODED_OU_MAP: Record<string, string> = {
    "03ph8a2z4d2iav6": "적용",
    "03ph8a2z1q087wo": "Root",
    "03ph8a2z0uei1lb": "test",
    "03ph8a2z0yuih29": "외부공유차단",
    "03ph8a2z1c9qfgm": "Teams Chat to Google Chat Migration",
    "03ph8a2z40yppvx": "collave차단",
    "03ph8a2z36mbr28": "Max_TEST_CAA",
    "03ph8a2z2flagob": "Chrome Test- Elodie",
    "03ph8a2z3hi6tdd": "관리 브라우저 정책 테스트",
    "03ph8a2z3sbkbsj": "Scan",
    "03ph8a2z11jdc79": "TEST_관리브라우저",
    "03ph8a2z1guz8ud": "관리 브라우저 테스트",
    "03ph8a2z4kst3lr": "345",
    "03ph8a2z2akn64r": "신규입사자",
    "03ph8a2z3imyoko": "1. Collavate",
    "03ph8a2z2iub026": "Jay",
    "03ph8a2z10nbicz": "iOS test",
    "03ph8a2z0l0a8b4": "policy-test",
    "03ph8a2z3zwg13x": "회사 소유 기기",
    "03ph8a2z0wqt4z7": "laika-test",
    "03ph8a2z3h0im2g": "Termination",
    "03ph8a2z386jhq3": "GCPW 전용 조직",
    "03ph8a2z26oae5h": "2. 이슈 테스트 조직",
    "03ph8a2z1kj7tai": "4.SalesTEAM TEST",
    "03ph8a2z36yieno": "상속",
    "03ph8a2z31as5sp": "MS-OIDC",
    "03ph8a2z2v0d1qa": "CAA TEST",
    "03ph8a2z1v10lqn": "TEST_Max",
    "03ph8a2z315d2cy": "test_gmail",
    "03ph8a2z3728e12": "퇴사자",
    "03ph8a2z4cxwoe2": "Jay-CAA",
    "03ph8a2z479w5k6": "하위조직",
    "03ph8a2z1iyphpz": "비관리 계정 이전 후 규칙 테스트",
    "03ph8a2z0rt0u3a": "외부공유허용",
    "03ph8a2z41uss8s": "iOS_test",
    "03ph8a2z176pc36": "CAA_TEST_Max",
    "03ph8a2z1jera1d": "kim2",
    "03ph8a2z13t7dzx": "라우팅 테스트"
};


async function resolveOUNames(orgUnitPaths: string[], accessToken: string): Promise<string[]> {
    if (!orgUnitPaths || orgUnitPaths.length === 0) return ["Root"];

    const admin = google.admin({ version: "directory_v1" });
    const oauth2Client = new google.auth.OAuth2();
    oauth2Client.setCredentials({ access_token: accessToken });

    const resolvedNames = await Promise.all(orgUnitPaths.map(async (path) => {
        if (ouCache.has(path)) return ouCache.get(path)!;

        // Extract ID (e.g., "03ph8a2z1q087wo" from "orgUnits/03ph8a2z1q087wo")
        const ouId = path.split("/").pop();
        if (!ouId || path === "Root") return path;

        // Prioritize hardcoded map (fallback)
        if (HARDCODED_OU_MAP[ouId]) {
            const name = HARDCODED_OU_MAP[ouId];
            ouCache.set(path, name);
            return name;
        }

        try {
            const res = await admin.orgunits.get({
                auth: oauth2Client,
                customerId: process.env.GOOGLE_CUSTOMER_ID || "my_customer",
                orgUnitPath: ouId,
            });

            const name = res.data.name || path;
            ouCache.set(path, name);
            return name;
        } catch (error: any) {
            if (error.response?.status !== 401 && error.response?.status !== 403) {
                console.error(`Error resolving OU name for ${ouId}:`, error.message);
            }
            return path;
        }
    }));

    return resolvedNames;
}

export async function fetchPoliciesByService(serviceName: string, accessToken: string): Promise<DashboardItem[]> {
    try {
        const oauth2Client = new google.auth.OAuth2();
        oauth2Client.setCredentials({ access_token: accessToken });

        const cloudidentity = google.cloudidentity({ version: "v1beta1", auth: oauth2Client });

        const customerId = process.env.GOOGLE_CUSTOMER_ID || "customers/my_customer";
        const customerPath = customerId.startsWith('customers/') ? customerId : `customers/${customerId}`;

        const filter = `customer == "${customerPath}" && setting.type.matches('settings/${serviceName}.*')`;

        const res: any = await cloudidentity.policies.list({
            filter: filter,
        });

        const policies = res.data.policies || [];

        // Map API data to intermediate structure
        const mappedItems = await Promise.all(policies.map(async (item: any) => {
            const settingType = item.setting?.type || "";
            const definition = getPolicyDefinition(settingType);

            const rawName = settingType.split(".").pop() || item.name.split("/").pop();
            const status = determineStatus(item, definition);

            let techValue = "Unknown";
            if (item.setting?.value) {
                const values = Object.values(item.setting.value);
                if (values.length > 0) {
                    techValue = String(values[0]);
                }
            }

            const currentDisplay = definition?.values[techValue] || techValue;

            const rawOrgUnits = [item.policyQuery?.orgUnit].filter(Boolean) as string[];
            const resolvedOrgUnits = await resolveOUNames(rawOrgUnits, accessToken);

            return {
                settingType,
                techValue,
                title: definition?.title || rawName.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()),
                status,
                current: currentDisplay,
                recommended: definition?.recommendedLabel || "관리 콘솔에서 확인 권장",
                description: definition?.description || `Policy defined for ${item.customer}`,
                appliedTo: resolvedOrgUnits,
                targetsCount: resolvedOrgUnits.length,
                learnMoreUrl: definition?.learnMoreUrl,
            };
        }));

        // Group items by settingType and techValue to avoid redundant cards
        const groups = new Map<string, DashboardItem>();

        for (const item of mappedItems) {
            const groupKey = `${item.settingType}:${item.techValue}`;
            if (groups.has(groupKey)) {
                const existing = groups.get(groupKey)!;
                // Merge applied OUs and remove duplicates
                const uniqueOUs = Array.from(new Set([...existing.appliedTo, ...item.appliedTo]));
                existing.appliedTo = uniqueOUs;
                existing.targetsCount = uniqueOUs.length;
            } else {
                groups.set(groupKey, {
                    id: groupKey,
                    title: item.title,
                    subtitle: item.settingType,
                    status: item.status,
                    current: item.current,
                    recommended: item.recommended,
                    description: item.description,
                    appliedTo: item.appliedTo,
                    targetsCount: item.targetsCount,
                    learnMoreUrl: item.learnMoreUrl,
                });
            }
        }

        return Array.from(groups.values());

    } catch (error) {
        console.error("Error fetching policies:", error);
        return [];
    }
}

function determineStatus(item: any, definition?: any): "Compliant" | "Accepted" | "High" {
    if (!item.setting?.value) return "Accepted";

    const values = Object.values(item.setting.value).map(v => String(v));
    const currentValue = values[0];

    if (definition?.recommendedValue) {
        if (currentValue === definition.recommendedValue) {
            return "Compliant";
        }
        return "High";
    }

    const upperValues = values.map(v => v.toUpperCase());
    if (upperValues.some(v => v === "DISALLOWED" || v === "OFF" || v === "PRIVATE" || v === "FALSE")) {
        return "Compliant";
    }

    if (upperValues.some(v => v === "ALLOWED" || v === "ON" || v === "PUBLIC" || v === "TRUE")) {
        return "High";
    }

    return "Accepted";
}
