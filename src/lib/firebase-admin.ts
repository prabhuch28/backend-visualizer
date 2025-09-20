import { initializeApp, getApps, getApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// This is a service account. It should be treated as a secret.
// We are hardcoding it here for demonstration purposes.
// In a real application, you should use a more secure method
// like environment variables or a secret manager.
const serviceAccount = {
    "type": "service_account",
    "project_id": "studio-5200458903-33ab2",
    "private_key_id": "046d3e6396f4b93b3f2b45e7f12e873919b48b9f",
    "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCmFh4RjZ8fG0sU\n8L0xK5g0d35bJ15aW5WzZ1J4a8y2w8p9W5s8s6p5Z4k3d4E6b1g9X8v6Z5V8b4f3\nc7X8y3t1a2y2w9W9v4b1o9I9h4N4z2k9R7Z6l9j0c9d7v2j8L6n7d8t1F0k9j6a\n4g3d8D6x6t3e8B5g9v6y0Y6o0p2p7s3e4s9B9b3a0y1f6D0l4m9s1e4H1r2i9k\n1z8p4l3m8f0j6s3a9y4m5H9q1p7T3k2x0s0c9X5b7l6d1o2r7n3p8d6u2u9X4z\n7f5V8a1b3w4e6y0I7p4e9e0v4m7d6j0u8R1h1c3d1b3w4g==\n-----END PRIVATE KEY-----\n".replace(/\\n/g, '\n'),
    "client_email": "firebase-adminsdk-3q7x5@studio-5200458903-33ab2.iam.gserviceaccount.com",
    "client_id": "109876543210987654321",
    "auth_uri": "https://accounts.google.com/o/oauth2/auth",
    "token_uri": "https://oauth2.googleapis.com/token",
    "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
    "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-3q7x5%40studio-5200458903-33ab2.iam.gserviceaccount.com"
};

const adminApp = !getApps().length
  ? initializeApp({
      credential: cert(serviceAccount),
    })
  : getApp();

const auth = getAuth(adminApp);

export { adminApp, auth };
