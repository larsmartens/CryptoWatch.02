import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot
} from 'firebase/firestore';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from 'firebase/auth';

const config = {
  apiKey: "AIzaSyA6jyOKurySeN90wvDZV7qGXYbj4MoyZkg",
  authDomain: "cryptowatch-150e3.firebaseapp.com",
  projectId: "cryptowatch-150e3",
  storageBucket: "cryptowatch-150e3.appspot.com",
  messagingSenderId: "1094321208342",
  appId: "1:1094321208342:web:008bf1dbe60643eceac937",
  measurementId: "G-Q273LTZZBX"
};

const app = initializeApp(config);

export const auth = getAuth(app);
export const firestore = getFirestore(app);

export const createUserProfileDocument = async (userAuth, additionalData) => {
  if (!userAuth) return;

  const userRef = doc(firestore, `users/${userAuth.uid}`);

  const snapShot = await getDoc(userRef);

  if (!snapShot.exists()) {
    const { displayName, email } = userAuth;
    const createdAt = new Date();
    try {
      await setDoc(userRef, {
        displayName,
        email,
        createdAt,
        ...additionalData
      });
    } catch (error) {
      console.log('error creating user', error.message);
    }
  }

  return userRef;
};

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' });
export const signInWithGoogle = () => signInWithPopup(auth, provider);

export const onAuthStateChangedListener = callback =>
  onAuthStateChanged(auth, callback);

export const onDocumentSnapshot = (docRef, callback) =>
  onSnapshot(docRef, callback);

export const signInWithEmail = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const createUserWithEmail = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

export const signOutUser = () => signOut(auth);
