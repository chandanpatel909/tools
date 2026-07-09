import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCfYNp7v9YLS-4nl3HzdLZTRa0LmsBron4",
  authDomain: "business-tool-17a75.firebaseapp.com",
  projectId: "business-tool-17a75"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

createUserWithEmailAndPassword(auth, "admin@calcuto.pro", "calcuto2024")
  .then((userCredential) => {
    console.log("Admin user created successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.log("Error creating user:", error.message);
    process.exit(0);
  });
