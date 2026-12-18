// Data layer: MongoDB Atlas when MONGODB_URI is set,
// otherwise a simple in-memory store (good for local testing only).
import { MongoClient, ObjectId } from "mongodb";

const uri = process.env.MONGODB_URI;

let clientPromise = null;
if (uri) {
  // Reuse the connection across hot reloads / serverless invocations
  if (!globalThis._mongoClientPromise) {
    globalThis._mongoClientPromise = new MongoClient(uri).connect();
  }
  clientPromise = globalThis._mongoClientPromise;
}

async function collection() {
  const client = await clientPromise;
  return client.db("hiretrack").collection("applications");
}

// ---------- in-memory fallback ----------
if (!globalThis._memStore) {
  const now = new Date().toISOString();
  globalThis._memStore = [
    {
      id: "demo1",
      company: "Infosys",
      role: "System Engineer",
      location: "Mysuru",
      jobType: "Full-time",
      status: "Applied",
      deadline: "",
      url: "https://www.infosys.com/careers",
      skills: ["Java", "SQL", "Problem Solving"],
      description: "Entry-level system engineer role for 2027 graduates.",
      notes: "Prepare aptitude and coding rounds.",
      createdAt: now,
      updatedAt: now,
    },
  ];
}
const mem = globalThis._memStore;

function toClient(doc) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return { id: _id.toString(), ...rest };
}

export function usingMongo() {
  return Boolean(uri);
}

export async function listApplications() {
  if (!uri) return [...mem].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const col = await collection();
  const docs = await col.find({}).sort({ createdAt: -1 }).toArray();
  return docs.map(toClient);
}

export async function getApplication(id) {
  if (!uri) return mem.find((a) => a.id === id) || null;
  if (!ObjectId.isValid(id)) return null;
  const col = await collection();
  return toClient(await col.findOne({ _id: new ObjectId(id) }));
}

export async function createApplication(data) {
  const now = new Date().toISOString();
  const record = { ...data, createdAt: now, updatedAt: now };
  if (!uri) {
    const item = { id: Date.now().toString(36), ...record };
    mem.push(item);
    return item;
  }
  const col = await collection();
  const res = await col.insertOne(record);
  return { id: res.insertedId.toString(), ...record };
}

export async function updateApplication(id, data) {
  const updatedAt = new Date().toISOString();
  if (!uri) {
    const i = mem.findIndex((a) => a.id === id);
    if (i === -1) return null;
    mem[i] = { ...mem[i], ...data, id, updatedAt };
    return mem[i];
  }
  if (!ObjectId.isValid(id)) return null;
  const col = await collection();
  const res = await col.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { ...data, updatedAt } },
    { returnDocument: "after" }
  );
  return toClient(res);
}

export async function deleteApplication(id) {
  if (!uri) {
    const i = mem.findIndex((a) => a.id === id);
    if (i === -1) return false;
    mem.splice(i, 1);
    return true;
  }
  if (!ObjectId.isValid(id)) return false;
  const col = await collection();
  const res = await col.deleteOne({ _id: new ObjectId(id) });
  return res.deletedCount === 1;
}
