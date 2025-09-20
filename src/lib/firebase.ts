import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    projectId: "studio-5200458903-33ab2",
    appId: "1:136061697381:web:7fd588a086410e4688358c",
    apiKey: "AIzaSyDjfpDC4MVrpV4St1VMFaZ8f90EaPY0Heo",
    authDomain: "studio-5200458903-33ab2.firebaseapp.com",
    measurementId: "",
    messagingSenderId: "136061697381",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
