import { initializeApp, getApps } from "firebase/app";
import {
  getFirestore,
  collection as firestoreCollection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  increment,
  writeBatch,
  getCountFromServer,
  Timestamp,
  type DocumentSnapshot,
  type QuerySnapshot,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAv2aq52fIpQeaLpKupWH6fck1egj7pZiw",
  authDomain: "ad-knowledge-center.firebaseapp.com",
  projectId: "ad-knowledge-center",
  storageBucket: "ad-knowledge-center.firebasestorage.app",
  messagingSenderId: "581507572050",
  appId: "1:581507572050:web:dd8da3d8fb1f8984011a8b",
  measurementId: "G-7CGQKEJN1D",
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const db = getFirestore(app);

const PREFIX = "master_agent_project_asset5_cinq_royal_";

export const COLLECTIONS = {
  users: `${PREFIX}users`,
  accounts: `${PREFIX}accounts`,
  sessions: `${PREFIX}sessions`,
  verificationTokens: `${PREFIX}verification_tokens`,
  adminUsers: `${PREFIX}admin_users`,
  passportKeys: `${PREFIX}passport_keys`,
  units: `${PREFIX}units`,
  sellingPoints: `${PREFIX}selling_points`,
  viewingRequests: `${PREFIX}viewing_requests`,
  events: `${PREFIX}events`,
  eventTimeSlots: `${PREFIX}event_time_slots`,
  eventRegistrations: `${PREFIX}event_registrations`,
  customizationSelections: `${PREFIX}customization_selections`,
  agentProfiles: `${PREFIX}agent_profiles`,
  referrals: `${PREFIX}referrals`,
  commissions: `${PREFIX}commissions`,
  auditLogs: `${PREFIX}audit_logs`,
  contentBlocks: `${PREFIX}content_blocks`,
  intelligenceReports: `${PREFIX}intelligence_reports`,
  videoWatchLogs: `${PREFIX}video_watch_logs`,
  notifications: `${PREFIX}notifications`,
} as const;

export type CollectionName = keyof typeof COLLECTIONS;

/** Get a CollectionReference */
export function col(name: CollectionName) {
  return firestoreCollection(db, COLLECTIONS[name]);
}

/** Get a DocumentReference by collection name and doc ID */
export function docRef(name: CollectionName, id: string) {
  return doc(db, COLLECTIONS[name], id);
}

/** Generate a new DocumentReference with auto-ID */
export function newDocRef(name: CollectionName) {
  return doc(firestoreCollection(db, COLLECTIONS[name]));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type FireDoc = { id: string; [key: string]: any };

/** Convert a Firestore document snapshot to a plain object with `id` field. */
export function docToObj(snap: DocumentSnapshot): FireDoc {
  if (!snap.exists()) return undefined as never;
  const data = snap.data()!;
  const result: FireDoc = { id: snap.id };
  for (const [key, value] of Object.entries(data)) {
    result[key] = value instanceof Timestamp ? value.toDate().toISOString() : value;
  }
  return result;
}

/** Convert a query snapshot to an array of plain objects. */
export function queryToArray(snap: QuerySnapshot): FireDoc[] {
  return snap.docs.map((d) => docToObj(d));
}

export {
  query,
  where,
  orderBy,
  limit,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  serverTimestamp,
  increment,
  writeBatch,
  getCountFromServer,
  Timestamp,
};
