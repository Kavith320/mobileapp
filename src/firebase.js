import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyAGqMVVfKgwqvS0anijjT4Jd9duV1bOwQI",
  authDomain: "ea3141-cb44f.firebaseapp.com",
  projectId: "ea3141-cb44f",
  storageBucket: "ea3141-cb44f.firebasestorage.app",
  messagingSenderId: "70922975719",
  appId: "1:70922975719:web:645f4a718a0842d112a542",
  measurementId: "G-YNVZL010E8",
  databaseURL: "https://ea3141-cb44f-default-rtdb.firebaseio.com"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const database = getDatabase(app);
