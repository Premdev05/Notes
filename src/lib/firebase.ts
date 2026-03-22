
import { initializeApp } from "firebase/app";
import{ getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDq977jWu1v5--8Hwb0lWJASXuYf-hH29A",
  authDomain: "notenest-5f592.firebaseapp.com",
  projectId: "notenest-5f592",
  storageBucket: "notenest-5f592.firebasestorage.app",
  messagingSenderId: "695471221990",
  appId: "1:695471221990:web:a5671a52bbad620f979f27"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};