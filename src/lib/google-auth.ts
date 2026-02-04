import { google } from "googleapis";

export async function getGoogleAuthClient() {
    const serviceAccountKey = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
    const adminEmail = process.env.GOOGLE_ADMIN_EMAIL;

    if (!serviceAccountKey) {
        throw new Error("GOOGLE_SERVICE_ACCOUNT_KEY environment variable is not defined");
    }

    if (!adminEmail) {
        throw new Error("GOOGLE_ADMIN_EMAIL environment variable is not defined");
    }

    try {
        const credentials = JSON.parse(serviceAccountKey);
        const auth = google.auth.fromJSON(credentials);

        // @ts-ignore - JWT and OAuth2 clients from fromJSON support these properties
        auth.scopes = ["https://www.googleapis.com/auth/cloud-identity.policies.readonly"];
        // @ts-ignore
        auth.subject = adminEmail;

        return auth;
    } catch (error) {
        console.error("Error creating auth client:", error);
        throw error;
    }
}
