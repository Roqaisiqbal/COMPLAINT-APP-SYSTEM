import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDQObbzw1L7gGyD9nLBi4oRvQslFWy8h4U",
  authDomain: "complaint-app-c5045.firebaseapp.com",
  projectId: "complaint-app-c5045",
  storageBucket: "complaint-app-c5045.firebasestorage.app",
  messagingSenderId: "837035333028",
  appId: "1:837035333028:web:e304b9b7524a70da6c1d31"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };