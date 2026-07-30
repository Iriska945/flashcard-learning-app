import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAUWzPqS6pE-gsKiT9RkIxxTB-faIE2iw8",
  authDomain: "edutech-e17b2.firebaseapp.com",
  projectId: "edutech-e17b2",
  storageBucket: "edutech-e17b2.firebasestorage.app",
  messagingSenderId: "467020784418",
  appId: "1:467020784418:web:c7a63a969af51de530bb7b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

async function createAdmin() {
  try {
    console.log("Creating user admin@admin.com...");
    // Using admin1236 to ensure it's >= 6 chars. 
    // Wait, let's use admin123 just to be safe.
    const userCredential = await createUserWithEmailAndPassword(auth, "admin@admin.com", "admin123");
    const user = userCredential.user;
    
    console.log("User created! UID:", user.uid);
    
    const DEFAULT_AVATAR = "https://api.dicebear.com/7.x/avataaars/svg?seed=Base";
    
    console.log("Initializing Firestore profile...");
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      email: user.email,
      displayName: "Admin",
      totalXP: 0,
      coins: 9999, // Give admin some coins
      unlockedAvatars: [DEFAULT_AVATAR],
      currentAvatar: DEFAULT_AVATAR
    });
    
    console.log("Admin account successfully created!");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

createAdmin();
