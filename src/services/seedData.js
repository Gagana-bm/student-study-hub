import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';

const dummyResources = [
  {
    title: "Data Structures & Algorithms Notes",
    subject: "Computer Science",
    description: "Complete handwritten notes for DSA including Arrays, Linked Lists, Trees, and Graphs.",
    type: "PDF",
    semester: "Sem 3",
    department: "Computer Science",
    fileURL: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    tags: ["dsa", "algorithms", "notes"],
    downloads: 120,
    uploadedBy: {
      name: "Admin",
      uid: "admin-uid",
      photoURL: "https://ui-avatars.com/api/?name=Admin"
    }
  },
  {
    title: "Thermodynamics Lecture Slides",
    subject: "Mechanical Engineering",
    description: "Lecture slides covering the first and second laws of thermodynamics.",
    type: "Notes",
    semester: "Sem 4",
    department: "Mechanical",
    fileURL: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    tags: ["thermal", "physics", "mechanical"],
    downloads: 45,
    uploadedBy: {
      name: "John Doe",
      uid: "user-uid",
      photoURL: "https://ui-avatars.com/api/?name=John+Doe"
    }
  }
];

export const seedDummyData = async () => {
  try {
    const resourcesCol = collection(db, 'resources');
    for (const res of dummyResources) {
      await addDoc(resourcesCol, {
        ...res,
        uploadedAt: serverTimestamp()
      });
    }
    console.log("Dummy data seeded successfully!");
  } catch (error) {
    console.error("Error seeding data:", error);
  }
};
