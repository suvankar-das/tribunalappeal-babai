# ট্রাইব্যুনাল অ্যাপিল ফর্ম (Tribunal Appeal Form)

React frontend + Express/Node backend + **MongoDB** database। আগে ডেটা ব্রাউজারের
`localStorage`-এ থাকত, এখন সব ডেটা সরাসরি local MongoDB-এ সংরক্ষিত হয়।

## 📁 Project Structure

```
tribunal-appeal-form/
├── client/              # React frontend
│   ├── src/
│   │   ├── api.js                       # backend API caller (fetch)
│   │   └── components/TribunalAppealForm.jsx
│   └── package.json
├── server/              # Express backend
│   ├── src/
│   │   ├── server.js                    # Express app entry point
│   │   ├── db.js                        # MongoDB connection (mongoose)
│   │   ├── models/Appeal.js             # Mongoose schema
│   │   └── routes/appeals.js            # CRUD REST API
│   ├── .env.example
│   └── package.json
└── package.json         # root scripts (run client+server together)
```

## 🚀 Setup

### 1. MongoDB চালু করো
লোকাল মেশিনে MongoDB install থাকতে হবে এবং চালু থাকতে হবে (default port `27017`)।

- Windows-এ MongoDB Community Server install করলে এটা সাধারণত **Windows Service**
  হিসেবে already চালু থাকে। চেক করতে: Services (`services.msc`) খুলে
  "MongoDB Server" running কিনা দেখো।
- চালু না থাকলে: `net start MongoDB` (Admin cmd/PowerShell-এ)

কোনো আলাদা database/table তৈরি করার দরকার নেই — Mongoose প্রথম রেকর্ড সেইভ হওয়ার
সময় নিজে থেকেই `tribunalAppealDB` database আর collection বানিয়ে নেবে।

### 2. Backend (.env) কনফিগার করো

```bash
cd server
cp .env.example .env
```

ডিফল্ট `.env`-এ `MONGODB_URI=mongodb://localhost:27017/tribunalAppealDB` —
লোকাল MongoDB-র জন্য এটা সাধারণত পরিবর্তন না করলেই চলবে।

### 3. সব dependency ইনস্টল করুন

```bash
# root থেকে:
npm install
npm run install:all
```

### 4. চালু করুন (client + server একসাথে)

```bash
npm run dev
```

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

আলাদাভাবে চালাতে চাইলে:
```bash
npm run server   # শুধু Express backend
npm run client   # শুধু React frontend
```

## 🔌 API Endpoints

| Method | Endpoint            | কাজ                          |
|--------|---------------------|------------------------------|
| GET    | `/api/appeals`      | সব রেকর্ড লোড করে            |
| POST   | `/api/appeals`      | নতুন রেকর্ড তৈরি করে         |
| PUT    | `/api/appeals/:id`  | রেকর্ড আপডেট করে             |
| DELETE | `/api/appeals/:id`  | রেকর্ড ডিলিট করে             |

## 🗄️ Database Schema (MongoDB collection: `appeals`)

```js
{
  name: String,
  appealId: String,
  dateOfAppeal: Date,
  mobileNo: String,
  voterId: String,
  documents: [String],   // multi-select list, stored directly as an array
  createdAt: Date,
  updatedAt: Date
}
```

## ✨ Features

- ✅ Form data management — Name, Appeal ID, Mobile No, Voter ID
- ✅ Multi-select documents (16 types)
- ✅ **MongoDB persistence** (no more localStorage)
- ✅ Full CRUD via REST API
- ✅ Excel export (client-side, unchanged)
- ✅ সম্পূর্ণ বাংলা ইন্টারফেস

## 🔧 Production Build

```bash
cd client
npm run build
```

production-এ deploy করার সময় `.env`-এ আসল MongoDB connection string
(local হলেও, বা MongoDB Atlas হলেও) দিয়ে `npm start` (server folder থেকে) চালাতে
হবে। CORS origin প্রয়োজনে `server/src/server.js`-এ নির্দিষ্ট ডোমেইনে সীমিত করে দিও।
# TribunalAppeal
