import { applyGameState, gameState } from "./gameState.js";

const databaseName = " firefly";
const storeName = "saves";
const saveKey = "autosave";

let mailClientRef = null;
let messagesAppRef = null;

export function registerSaveableClients({ mailClient, messagesApp }) {
  mailClientRef = mailClient;
  messagesAppRef = messagesApp;
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(storeName)) {
        database.createObjectStore(storeName);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function runTransaction(mode, action) {
  return openDatabase().then((database) => {
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, mode);
      const store = transaction.objectStore(storeName);
      const request = action(store);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      transaction.oncomplete = () => database.close();
      transaction.onerror = () => {
        database.close();
        reject(transaction.error);
      };
    });
  });
}

export function saveGame() {
  const snapshot = JSON.parse(JSON.stringify(gameState));

  if (mailClientRef) {
    snapshot.emailState = mailClientRef.exportState();
  }
  if (messagesAppRef) {
    snapshot.messageState = messagesAppRef.exportState();
  }

  return runTransaction("readwrite", (store) => store.put(snapshot, saveKey));
}

export async function loadGame() {
  const savedState = await runTransaction("readonly", (store) => store.get(saveKey));

  if (!savedState) {
    return null;
  }

  const emailState = savedState.emailState || null;
  const messageState = savedState.messageState || null;

  delete savedState.emailState;
  delete savedState.messageState;

  applyGameState(savedState);

  if (mailClientRef && emailState) {
    mailClientRef.importState(emailState);
  }
  if (messagesAppRef && messageState) {
    messagesAppRef.importState(messageState);
  }

  return gameState;
}

export function deleteSave() {
  return runTransaction("readwrite", (store) => store.delete(saveKey));
}

export async function saveExists() {
  try {
    const database = await openDatabase();
    const transaction = database.transaction(storeName, "readonly");
    const store = transaction.objectStore(storeName);
    const request = store.get(saveKey);

    return new Promise((resolve) => {
      request.onsuccess = () => resolve(!!request.result);
      request.onerror = () => resolve(false);
      transaction.oncomplete = () => database.close();
    });
  } catch (e) {
    return false;
  }
}