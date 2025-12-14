import { openDB } from "./index.js";

export const db = await openDB("flashcardDB", 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains("subjects")) {
      db.createObjectStore("subjects", { keyPath: "id" });
    }
    if (!db.objectStoreNames.contains("sets")) {
      db.createObjectStore("sets", { keyPath: "id" });
    }
    if (!db.objectStoreNames.contains("cards")) {
      db.createObjectStore("cards", { keyPath: "id" });
    }
  }
});
