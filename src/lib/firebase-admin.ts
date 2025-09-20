'use server';

import { initializeApp, getApps, getApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// Construct the service account object from environment variables
const serviceAccount = {
  type: process.env.FIREBASE_ADMIN_TYPE,
  project_id: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  private_key_id: process.env.FIREBASE_ADMIN_PRIVATE_KEY_ID,
  // The private key must have its newline characters correctly escaped for environment variables.
  private_key: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  client_email: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
  client_id: process.env.FIREBASE_ADMIN_CLIENT_ID,
  auth_uri: process.env.FIREBASE_ADMIN_AUTH_URI,
  token_uri: process.env.FIREBASE_ADMIN_TOKEN_URI,
  auth_provider_x509_cert_url: process.env.FIREBASE_ADMIN_AUTH_PROVIDER_X509_CERT_URL,
  client_x509_cert_url: process.env.FIREBASE_ADMIN_CLIENT_X509_CERT_URL,
};

// Check if all required service account fields are present
const areServiceAccountDetailsProvided =
  serviceAccount.project_id &&
  serviceAccount.private_key &&
  serviceAccount.client_email;


let adminApp;

if (areServiceAccountDetailsProvided) {
  try {
    adminApp = !getApps().length
      ? initializeApp({
          credential: cert(serviceAccount),
        })
      : getApp();
  } catch (error: any) {
    console.error('Firebase Admin Initialization Error:', error.message);
    // We'll proceed without admin features if initialization fails.
    // Functions using `auth` will need to handle it being undefined.
  }
} else {
    console.warn("Firebase Admin SDK service account details are not fully provided in environment variables. Admin features will be disabled.");
}

const auth = adminApp ? getAuth(adminApp) : null;

export { adminApp, auth };
