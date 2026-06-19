import { FirebaseOptions } from "firebase/app";

const firebaseConfig: FirebaseOptions | undefined = process.env
  .NEXT_PUBLIC_FIREBASE_PROJECT_ID
  ? {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
      measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
    }
  : undefined;

let appInstance: any = null;

export const logAnalyticsEvent = async (
  eventName: string,
  eventParams?: Record<string, unknown>
) => {
  if (typeof window === "undefined" || window.location.hostname === "localhost")
    return;

  if (!firebaseConfig) return;

  try {
    const { isSupported, getAnalytics, logEvent } = await import("firebase/analytics");
    const supported = await isSupported();
    if (!supported) return;

    if (!appInstance) {
      const { initializeApp } = await import("firebase/app");
      appInstance = initializeApp(firebaseConfig);
    }

    const analytics = getAnalytics(appInstance);
    logEvent(analytics, eventName, eventParams);
  } catch (error) {
    console.error("Firebase analytics error:", error);
  }
};
