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

export interface ValueExplanation {
    value: string;
    label: string;
    description?: string;
}

export interface PolicyDefinition {
    id: string;
    title: string;
    description: string;
    recommendedValue: string;
    recommendedLabel: string;
    learnMoreUrl?: string;
    adminConsoleUrl?: string; // URL to Admin Console for manual fix
    critical?: boolean; // New field to identify core security policies
    values: Record<string, string>; // Mapping of technical value to human-readable label
}

export const POLICY_DEFINITIONS: Record<string, PolicyDefinition> = {
    // Drive and Docs
    "drive_and_docs.external_sharing": {
        id: "drive_and_docs.external_sharing",
        title: "외부 공유 설정",
        description: "조직 외부 사용자와의 파일 및 폴더 공유 범위를 제한하여 데이터 유출을 방지합니다.",
        recommendedValue: "DISALLOWED",
        recommendedLabel: "공유 허용 안함",
        learnMoreUrl: "https://support.google.com/a/answer/60781",
        adminConsoleUrl: "https://admin.google.com/ac/appsettings/55656082996/sharing",
        critical: true,
        values: {
            "DISALLOWED": "공유 허용 안함",
            "ALLOWLISTED_DOMAINS": "허용된 도메인만 허용",
            "ALLOWED": "모든 외부 사용자에게 허용"
        }
    },
    "drive_and_docs.general_access_default": {
        id: "drive_and_docs.general_access_default",
        title: "기본 파일 접근 권한",
        description: "새로 생성되는 파일의 기본 공유 수준을 설정합니다. '소유자만'으로 설정하는 것이 보안상 가장 안전합니다.",
        recommendedValue: "PRIVATE_TO_OWNER",
        recommendedLabel: "소유자만 접근 가능",
        learnMoreUrl: "https://support.google.com/a/answer/60781",
        values: {
            "PRIVATE_TO_OWNER": "소유자만 접근 가능",
            "PRIMARY_AUDIENCE_WITH_LINK": "링크가 있는 조직 내 사용자",
            "PRIMARY_AUDIENCE_WITH_LINK_OR_SEARCH": "조직 내 모든 사용자 (검색 가능)"
        }
    },
    "drive_and_docs.shared_drive_creation": {
        id: "drive_and_docs.shared_drive_creation",
        title: "공유 드라이브 생성 제한",
        description: "사용자가 새로운 공유 드라이브를 생성할 수 있는지 여부를 제어합니다.",
        recommendedValue: "CREATOR_ORG_UNIT",
        recommendedLabel: "조직 단위별 설정 따름",
        learnMoreUrl: "https://support.google.com/a/answer/7337469",
        adminConsoleUrl: "https://admin.google.com/ac/appsettings/55656082996/shareddrivesettings",
        values: {
            "CREATOR_ORG_UNIT": "조직 단위별 설정 따름",
            "CUSTOM_ORG_UNIT": "특정 조직 단위로 제한"
        }
    },
    "drive_and_docs.file_security_update": {
        id: "drive_and_docs.file_security_update",
        title: "파일 보안 업데이트 적용",
        description: "보안 취약점이 발견된 기존 파일에 대해 보안 링크 업데이트를 강제 적용할지 결정합니다.",
        recommendedValue: "APPLY_TO_IMPACTED_FILES",
        recommendedLabel: "보안 업데이트 적용",
        learnMoreUrl: "https://support.google.com/a/answer/10685032",
        values: {
            "APPLY_TO_IMPACTED_FILES": "보안 업데이트 적용",
            "REMOVE_FROM_IMPACTED_FILES": "보안 업데이트 제거"
        }
    },
    "drive_and_docs.drive_sdk": {
        id: "drive_and_docs.drive_sdk",
        title: "Drive SDK 액세스",
        description: "서드 파티 앱이 Drive API를 사용하여 파일에 접근하는 것을 허용할지 여부입니다.",
        recommendedValue: "FALSE",
        recommendedLabel: "사용 안함",
        learnMoreUrl: "https://support.google.com/a/answer/6105699",
        critical: true,
        values: {
            "TRUE": "사용함",
            "FALSE": "사용 안함"
        }
    },

    // Gmail
    "gmail.confidential_mode": {
        id: "gmail.confidential_mode",
        title: "비밀 모드 사용",
        description: "수신자가 메일을 전달, 복사, 인쇄, 다운로드하지 못하게 하고 만료일을 설정할 수 있는 비밀 모드 활성화 여부입니다.",
        recommendedValue: "TRUE",
        recommendedLabel: "공유 허용 (보안 강화)",
        learnMoreUrl: "https://support.google.com/a/answer/7684332",
        adminConsoleUrl: "https://admin.google.com/ac/appsettings/55656082996/confidentialmode",
        values: {
            "TRUE": "사용함",
            "FALSE": "사용 안함"
        }
    },
    "gmail.enhanced_pre_delivery_message_scanning": {
        id: "gmail.enhanced_pre_delivery_message_scanning",
        title: "메일 배달 전 고급 스캔",
        description: "메일이 도착하기 전에 정밀하게 스캔하여 피싱 및 악성 코드를 차단합니다.",
        recommendedValue: "TRUE",
        recommendedLabel: "사용 (강력 권장)",
        learnMoreUrl: "https://support.google.com/a/answer/7380041",
        adminConsoleUrl: "https://admin.google.com/ac/appsettings/55656082996/safety",
        critical: true,
        values: {
            "TRUE": "사용함",
            "FALSE": "사용 안함"
        }
    },
    "gmail.imap_access": {
        id: "gmail.imap_access",
        title: "IMAP 액세스 제한",
        description: "보안이 취약할 수 있는 외부 메일 클라이언트의 IMAP 접근을 제어합니다.",
        recommendedValue: "FALSE",
        recommendedLabel: "차단",
        learnMoreUrl: "https://support.google.com/a/answer/105694",
        values: {
            "TRUE": "허용",
            "FALSE": "차단"
        }
    },

    // Chat
    "chat.chat_history": {
        id: "chat.chat_history",
        title: "채팅 기록 보관",
        description: "채팅 메시지 기록을 강제로 보관할지 또는 사용자가 선택하게 할지 결정합니다.",
        recommendedValue: "HISTORY_ALWAYS_ON",
        recommendedLabel: "항상 보관",
        learnMoreUrl: "https://support.google.com/a/answer/7664184",
        values: {
            "DEFAULT_HISTORY_ON": "기본 보관",
            "HISTORY_ALWAYS_ON": "항상 보관",
            "HISTORY_ALWAYS_OFF": "보관 안함"
        }
    },

    // Calendar
    "calendar.external_invitations": {
        id: "calendar.external_invitations",
        title: "외부 일정 초대 제한",
        description: "조직 외부에서 발송된 일정 초대에 대한 응답 및 표시 방식을 제어합니다.",
        recommendedValue: "FALSE",
        recommendedLabel: "검토 후 수락",
        learnMoreUrl: "https://support.google.com/a/answer/60761",
        values: {
            "TRUE": "모두 허용",
            "FALSE": "제한적 허용"
        }
    },

    // Identity & Authentication
    // 2-Step Verification
    "security.two_step_verification_enforcement": {
        id: "security.two_step_verification_enforcement",
        title: "2단계 인증 시행",
        description: "사용자 로그인 시 2단계 인증을 강제로 시행할지 여부를 설정합니다.",
        recommendedValue: "TRUE",
        recommendedLabel: "Enforce Immediately",
        learnMoreUrl: "https://support.google.com/a/answer/9176657",
        adminConsoleUrl: "https://admin.google.com/ac/security/2sv",
        critical: true,
        values: {
            "TRUE": "Enforced",
            "FALSE": "Not Enforced"
        }
    },
    // ... (other security definitions)
    "security.two_step_verification_methods": {
        id: "security.two_step_verification_methods",
        title: "2단계 인증 수단 허용",
        description: "허용할 2단계 인증 수단을 지정합니다. 보안 키나 모바일 프롬프트가 문자 메시지보다 안전합니다.",
        recommendedValue: "ANY", // Simplified
        recommendedLabel: "Any except verification codes via text",
        learnMoreUrl: "https://support.google.com/a/answer/9176657",
        critical: true,
        values: {
            "ANY": "Any method",
            "SECURITY_KEY": "Security keys only"
        }
    },
    // Password Management
    "security.password_strength": {
        id: "security.password_strength",
        title: "비밀번호 강도 및 길이",
        description: "최소 비밀번호 길이를 설정하여 계정 보안을 강화합니다.",
        recommendedValue: "STRONG",
        recommendedLabel: "STRONG",
        learnMoreUrl: "https://support.google.com/a/answer/139399",
        values: {
            "STRONG": "STRONG",
            "WEAK": "WEAK"
        }
    },

    // API Controls
    "api.unconfigured_third_party_apps": {
        id: "api.unconfigured_third_party_apps",
        title: "Unconfigured third-party apps",
        description: "관리자가 신뢰할 수 있다고 표시하지 않은 서드 파티 앱의 데이터 접근을 차단합니다.",
        recommendedValue: "FALSE",
        recommendedLabel: "Don't allow users to access any third-party apps",
        learnMoreUrl: "https://support.google.com/a/answer/7281227",
        adminConsoleUrl: "https://admin.google.com/ac/owl/list?tab=configuredApps",
        critical: true,
        values: {
            "TRUE": "Allow users to access third-party apps that only ask for basic info",
            "FALSE": "Don't allow users to access any third-party apps"
        }
    }
};

export function getPolicyDefinition(settingType: string): PolicyDefinition | undefined {
    // settingType can be like "settings/drive_and_docs.external_sharing"
    const id = settingType.replace("settings/", "");
    return POLICY_DEFINITIONS[id];
}
