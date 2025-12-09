import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';

// Your web app's Firebase configuration
// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAUG0UDsZhvz5iZpX1DJCa6_COf6Oia_j0",
  authDomain: "firstreactproject-4be3f.firebaseapp.com",
  projectId: "firstreactproject-4be3f",
  storageBucket: "firstreactproject-4be3f.firebasestorage.app",
  messagingSenderId: "784293472358",
  appId: "1:784293472358:web:c32e0c09d6857f300fa5a7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
const auth = getAuth(app);

// Auth Providers
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

export { auth, googleProvider, githubProvider };