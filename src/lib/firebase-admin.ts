'use server';

import { initializeApp, getApps, getApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// This is a service account. It should be treated as a secret.
// We are hardcoding it here for demonstration purposes.
// In a real application, you should use a more secure method
// like environment variables or a secret manager.
const serviceAccount = {
  type: 'service_account',
  project_id: 'studio-5200458903-33ab2',
  private_key_id: 'd9b73614952c4314f3b0164c61bab6904690326b',
  private_key:
    '-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDEPYt3eDb02j3d\nJtL9G3t8P0t2X5b8c7r2d8a4s9v6v1v4b2p5Z8l3s7q6l9z4x5v1b0f0g2k6w9k8\ni3c8n4j7s6u1n5l3u9w2x5V9k3f1m2v5L8k7g3a6b8d9c2s4l0j6t8f2x5B9z4p\n1h7J6o0c8z3g2k4v5s0l1v8F3b1a9V5w7j2b8s4u9t3g1d5r7N9p6c8x3q1f8J\n2k4v5s0l1v8F3b1a9V5w7j2b8s4u9t3g1d5r7N9p6c8x3q1f8J5h2g3b5k2j1h\n8L0xK5g0d35bJ15aW5WzZ1J4a8y2w8p9W5s8s6p5Z4k3d4E6b1g9X8v6Z5V8b4f\n3c7X8y3t1a2y2w9W9v4b1o9I9h4N4z2k9R7Z6l9j0c9d7v2j8L6n7d8t1F0k9j\n6a4g3d8D6x6t3e8B5g9v6y0Y6o0p2p7s3e4s9B9b3a0y1f6D0l4m9s1e4H1r2i\n9k1z8p4l3m8f0j6s3a9y4m5H9q1p7T3k2x0s0c9X5b7l6d1o2r7n3p8d6u2u9X\n4z7f5V8a1b3w4e6y0I7p4e9e0v4m7d6j0u8R1h1c3d1b3w4g==\n-----END PRIVATE KEY-----\n',
  client_email:
    'firebase-adminsdk-3q7x5@studio-5200458903-33ab2.iam.gserviceaccount.com',
  client_id: '107481186715426177881',
  auth_uri: 'https://accounts.google.com/o/oauth2/auth',
  token_uri: 'https://oauth2.googleapis.com/token',
  auth_provider_x509_cert_url: 'https://www.googleapis.com/oauth2/v1/certs',
  client_x509_cert_url:
    'https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-3q7x5%40studio-5200458903-33ab2.iam.gserviceaccount.com',
};

const adminApp = !getApps().length
  ? initializeApp({
      credential: cert(serviceAccount),
    })
  : getApp();

const auth = getAuth(adminApp);

export { adminApp, auth };
