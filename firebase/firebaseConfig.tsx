import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"
// import { firebaseConfigBuild, firebaseConfigDevelopment } from "../helpers/apiKeys.js"

let firebaseConfig

// if(process.env.NODE_ENV === "production") {
//   firebaseConfig = firebaseConfigBuild
// } else {
//   firebaseConfig = firebaseConfigDevelopment
// }

if(process.env.NODE_ENV === "production") {
  firebaseConfig = {
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
  }
}

// if(process.env.NODE_ENV === "development") {
//   firebaseConfig = {
//     apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
//     authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
//     projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
//     storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
//     messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
//     appId: import.meta.env.VITE_FIREBASE_APP_ID,
//   }
// }

const app = initializeApp(firebaseConfig)

const fbAuth = getAuth(app)
const db = getFirestore(app)

export { fbAuth, db }
