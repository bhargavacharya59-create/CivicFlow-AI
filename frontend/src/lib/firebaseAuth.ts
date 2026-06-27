import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';

export interface CitizenProfile {
  uid:       string;
  name:      string;
  email:     string;
  phone:     string;
  role:      'citizen';
  city:      string;
  createdAt: string;
}

// ── Register ─────────────────────────────────────────────────────────────
export async function registerCitizen(
  name:     string,
  email:    string,
  password: string,
  phone:    string,
  city  =   'Mumbai',
): Promise<CitizenProfile> {
  // Step 1: Create Firebase Auth account
  const cred = await createUserWithEmailAndPassword(auth, email, password);

  // Step 2: Set display name
  await updateProfile(cred.user, { displayName: name });

  const now     = new Date().toISOString();
  const profile: CitizenProfile = {
    uid: cred.user.uid, name, email, phone,
    role: 'citizen', city, createdAt: now,
  };

  // Step 3: Write to Firestore — do this separately, don't block login if it fails
  try {
    await setDoc(doc(db, 'users', cred.user.uid), {
      uid: cred.user.uid, name, email, phone,
      role: 'citizen', city,
      createdAt: serverTimestamp(),
    });
  } catch (firestoreErr) {
    // Firestore write failed (likely security rules) but Auth account was created
    // Log it but don't block the user — they can still use the app
    console.warn('Firestore profile write failed:', firestoreErr);
  }

  return profile;
}

// ── Login ─────────────────────────────────────────────────────────────────
export async function loginCitizen(
  email:    string,
  password: string,
): Promise<CitizenProfile> {
  // Only Firebase Auth — no extra checks
  const cred = await signInWithEmailAndPassword(auth, email, password);

  const now = new Date().toISOString();

  // Try to get Firestore profile (optional — don't fail if missing)
  try {
    const snap = await getDoc(doc(db, 'users', cred.user.uid));
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid:       cred.user.uid,
        name:      data.name      ?? cred.user.displayName ?? 'Citizen',
        email:     cred.user.email!,
        phone:     data.phone     ?? '',
        role:      'citizen',
        city:      data.city      ?? 'Mumbai',
        createdAt: typeof data.createdAt?.toDate === 'function'
          ? data.createdAt.toDate().toISOString()
          : now,
      };
    }
  } catch {
    // Firestore read failed — return basic profile from Auth
  }

  return {
    uid:       cred.user.uid,
    name:      cred.user.displayName ?? 'Citizen',
    email:     cred.user.email!,
    phone:     '',
    role:      'citizen',
    city:      'Mumbai',
    createdAt: now,
  };
}

// ── Google sign-in ────────────────────────────────────────────────────────
export async function signInWithGoogle(): Promise<CitizenProfile> {
  const provider = new GoogleAuthProvider();
  const cred     = await signInWithPopup(auth, provider);
  const now      = new Date().toISOString();

  const profile: CitizenProfile = {
    uid:       cred.user.uid,
    name:      cred.user.displayName ?? 'Citizen',
    email:     cred.user.email!,
    phone:     '',
    role:      'citizen',
    city:      'Mumbai',
    createdAt: now,
  };

  try {
    const snap = await getDoc(doc(db, 'users', cred.user.uid));
    if (!snap.exists()) {
      await setDoc(doc(db, 'users', cred.user.uid), {
        ...profile, createdAt: serverTimestamp(),
      });
    } else {
      const data = snap.data();
      return {
        ...profile,
        name:  data.name  ?? profile.name,
        phone: data.phone ?? '',
        city:  data.city  ?? 'Mumbai',
      };
    }
  } catch {
    console.warn('Firestore upsert failed for Google user');
  }

  return profile;
}

// ── Logout ────────────────────────────────────────────────────────────────
export async function logout(): Promise<void> {
  await signOut(auth);
}
