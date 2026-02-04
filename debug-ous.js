const { google } = require('googleapis');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '.env.local') });

async function testOUResolution() {
    const accessToken = process.argv[2];
    const targetOuId = process.argv[3] || "03ph8a2z1q087wo";
    const customerId = process.env.GOOGLE_CUSTOMER_ID || "my_customer";

    if (!accessToken) {
        console.error("Please provide an access token.");
        return;
    }

    const oauth2Client = new google.auth.OAuth2();
    oauth2Client.setCredentials({ access_token: accessToken });

    const admin = google.admin({ version: 'directory_v1', auth: oauth2Client });

    console.log(`Testing token validity with Cloud Identity first...`);
    try {
        const cloudidentity = google.cloudidentity({ version: 'v1beta1', auth: oauth2Client });
        const resCi = await cloudidentity.policies.list({
            filter: `customer == "customers/${customerId}"`,
            pageSize: 1
        });
        console.log("Cloud Identity Success! Token is valid.");
    } catch (err) {
        console.error("Cloud Identity check failed. Token might be invalid or expired.");
        console.error(err.response ? err.response.data : err.message);
    }

    console.log(`\nTesting OU Resolution for ID: ${targetOuId} on Customer: ${customerId}`);

    try {
        console.log("\n--- Testing orgunits.get ---");
        const res = await admin.orgunits.get({
            customerId: 'my_customer',
            orgUnitPath: targetOuId,
        });
        console.log("Success! Name:", res.data.name);
    } catch (err) {
        console.error("orgunits.get failed:");
        console.error(err.response ? err.response.data : err.message);
    }

    try {
        console.log("\n--- Testing orgunits.list (top level) ---");
        const resList = await admin.orgunits.list({
            customerId: 'my_customer',
            type: 'all'
        });
        const ous = resList.data.organizationUnits || [];
        console.log(`Found ${ous.length} OUs.`);
    } catch (err) {
        console.error("orgunits.list failed:");
        console.error(err.response ? err.response.data : err.message);
    }
}

testOUResolution();
