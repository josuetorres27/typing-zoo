// Typing Zoo - Firebase web configuration.
//
// Accounts are optional: while FIREBASE_CONFIG is null the game runs in guest
// mode only, where progress is saved just on the player's device.
//
// Setup for the typing-zoo-e6e40 project:
//   1. Web app "Typing Zoo" registered; its config is below (done).
//   2. Authentication > Sign-in method > enable Google.
//   3. Firestore Database > Create database, then publish the rules in
//      /firestore.rules with `npx firebase-tools deploy --only firestore:rules`.
//   4. Authentication > Settings > Authorized domains: localhost and the
//      *.web.app and *.firebaseapp.com domains are allowed by default; add
//      typing.josuetorressibaja.com.
//
// These values are not secrets (every web app ships them to the browser);
// what protects player data are the Firestore rules.

export interface FirebaseWebConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId: string;
}

export const FIREBASE_CONFIG: FirebaseWebConfig | null = {
  apiKey: 'AIzaSyBTOtsL0fhHfkpwHQnA3aTFMXRlH7YFrCU',
  authDomain: 'typing-zoo-e6e40.firebaseapp.com',
  projectId: 'typing-zoo-e6e40',
  storageBucket: 'typing-zoo-e6e40.firebasestorage.app',
  messagingSenderId: '953117729319',
  appId: '1:953117729319:web:2b0c5007c7af9b4f432402',
};
