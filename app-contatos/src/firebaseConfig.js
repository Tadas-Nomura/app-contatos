// firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDOZNg2JAxZyMHoJ7OKRdBwFhei94Ek3Is",
  authDomain: "app-contato-ba72a.firebaseapp.com",
  projectId: "app-contato-ba72a",
  storageBucket: "app-contato-ba72a.firebasestorage.app",
  messagingSenderId: "936376368295",
  appId: "1:936376368295:web:5c5082a0d7cbada5406f82"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);