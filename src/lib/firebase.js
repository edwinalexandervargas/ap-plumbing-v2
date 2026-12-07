// Firebase is loaded on demand, not with the page. It's most of the site's JavaScript,
// and nothing in the first screen needs it, so the page paints first and Firebase follows.
let appPromise;
const getApp = () =>
  (appPromise ??= import("firebase/app").then(({ initializeApp }) =>
    initializeApp({
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    })
  ));

let firestorePromise;
// Resolves to the Firestore module plus the db, so callers don't import Firestore statically.
export const loadFirestore = () =>
  (firestorePromise ??= Promise.all([getApp(), import("firebase/firestore")]).then(
    ([app, fs]) => ({ ...fs, db: fs.getFirestore(app) })
  ));

let authPromise;
// Same for Auth. Only the admin login needs it.
export const loadAuth = () =>
  (authPromise ??= Promise.all([getApp(), import("firebase/auth")]).then(
    ([app, fa]) => ({ ...fa, auth: fa.getAuth(app) })
  ));
