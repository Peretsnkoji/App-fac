const DB_NAME = "pos_v7_db";
const DB_VERSION = 1;
let dbInstance = null;

export function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains("offline_sales")) {
        db.createObjectStore("offline_sales", { keyPath: "id", autoIncrement: true });
      }
    };

    request.onsuccess = (event) => {
      dbInstance = event.target.result;
      resolve(dbInstance);
    };

    request.onerror = (event) => reject(event.target.error);
  });
}

export async function saveOfflineSale(sale) {
  if (!dbInstance) await openDB();

  return new Promise((resolve, reject) => {
    const tx = dbInstance.transaction(["offline_sales"], "readwrite");
    const store = tx.objectStore("offline_sales");
    const request = store.add(sale);

    request.onsuccess = () => resolve(true);
    request.onerror = (e) => reject(e.target.error);
  });
}

export async function getOfflineSales() {
  if (!dbInstance) await openDB();

  return new Promise((resolve, reject) => {
    const tx = dbInstance.transaction(["offline_sales"], "readonly");
    const store = tx.objectStore("offline_sales");
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = (e) => reject(e.target.error);
  });
}

export async function clearOfflineSales() {
  if (!dbInstance) await openDB();

  return new Promise((resolve, reject) => {
    const tx = dbInstance.transaction(["offline_sales"], "readwrite");
    const store = tx.objectStore("offline_sales");
    const request = store.clear();

    request.onsuccess = () => resolve(true);
    request.onerror = (e) => reject(e.target.error);
  });
}