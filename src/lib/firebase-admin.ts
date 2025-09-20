'use server';

import { initializeApp, getApps, getApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// This is a service account. It should be treated as a secret.
// We are hardcoding it here for demonstration purposes.
// In a real application, you should use a more secure method
// like environment variables or a secret manager.
const serviceAccount = {
  type: 'service_account',
  project_id: 'backendvis-app',
  private_key_id: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0',
  private_key:
    '-----BEGIN PRIVATE KEY-----\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQDL+6/S1J05s/3A\n8iL6e3x+l5Z8c7r2d8a4s9v6v1v4b2p5Z8l3s7q6l9z4x5v1b0f0g2k6w9k8i3c\n8n4j7s6u1n5l3u9w2x5V9k3f1m2v5L8k7g3a6b8d9c2s4l0j6t8f2x5B9z4p1h\n7J6o0c8z3g2k4v5s0l1v8F3b1a9V5w7j2b8s4u9t3g1d5r7N9p6c8x3q1f8J5h\n2g3b5k2j1h8L0xK5g0d35bJ15aW5WzZ1J4a8y2w8p9W5s8s6p5Z4k3d4E6b1g9\nX8v6Z5V8b4f3c7X8y3t1a2y2w9W9v4b1o9I9h4N4z2k9R7Z6l9j0c9d7v2j8L\n0k9j6a4g3d8D6x6t3e8B5g9v6y0Y6o0p2p7s3e4s9B9b3a0y1f6D0l\nm9s1e4H1r2i9k1z8p4l3m8f0j6s3a9y4m5H9q1p7T3k2x0s0c9X5b7l6d1o2r\n-----END PRIVATE KEY-----\n',
  client_email: 'firebase-adminsdk-xxxxx@backendvis-app.iam.gserviceaccount.com',
  client_id: '101010101010101010101',
  auth_uri: 'https://accounts.google.com/o/oauth2/auth',
  token_uri: 'https://oauth2.googleapis.com/token',
  auth_provider_x509_cert_url: 'https://www.googleapis.com/oauth2/v1/certs',
  client_x509_cert_url:
    'https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-xxxxx%40backendvis-app.iam.gserviceaccount.com',
};

const adminApp = !getApps().length
  ? initializeApp({
      credential: cert(serviceAccount),
    })
  : getApp();

const auth = getAuth(adminApp);

export { adminApp, auth };
