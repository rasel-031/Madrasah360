দাসপাড়া আলিম মাদ্রাসা — মাদ্রাসা ব্যবস্থাপনা (React + Vite + Firebase)
Project ID: madrasah360-3e2ca

এটা কী
  আগের Firebase অ্যাপটাই React প্রজেক্ট আকারে। node_modules দেওয়া নেই — নিচের "npm install" দিলে নিজে নেমে আসবে।
  কাজ, ডিজাইন, ডাটাবেস (Firestore), অ্যাডমিন লগইন — সব আগের মতোই।

ফোল্ডারে যা আছে
  index.html                  Vite-র এন্ট্রি পেজ
  package.json                লাইব্রেরি ও কমান্ড (react, firebase, vite)
  vite.config.js              Vite সেটিং
  firebase.json               হোস্টিং (dist ফোল্ডার) + ফায়ারস্টোর রুলস; ডিপ্লয়ের আগে নিজে build করে
  firestore.rules             কে কী পড়তে/লিখতে পারবে
  .firebaserc                 প্রজেক্ট আইডি
  public/                     favicon.png, logo.png (যেমন আছে তেমনই সার্ভ হয়)
  src/main.jsx                শুরুর ফাইল
  src/App.jsx                 পেজের কাঠামো (হেডার + সাইডবার + কনটেন্ট) — React কম্পোনেন্ট
  src/styles.css              সব CSS
  src/firebase/config.js      Firebase config (apiKey, projectId …) — প্রজেক্ট বদলালে শুধু এটা বদলান
  src/firebase/bridge.js      Firebase Auth + Firestore সংযোগ
  src/legacy/engine.js        অ্যাপের মূল লজিক (ট্যাব, ফর্ম, টেবিল, PDF, Excel …)
  src/assets/logo.js          লোগো (base64) — স্ক্রিন ও PDF-এ ব্যবহার হয়

নিজের কম্পিউটারে চালানো / ডিপ্লয়
  একবারই:  Node.js (nodejs.org, ১৮ বা তার উপরের ভার্সন) ইনস্টল করুন, তারপর  npm i -g firebase-tools  আর  firebase login
  ১. প্রজেক্ট ফোল্ডারের ভেতরে টার্মিনাল খুলে:   npm install
  ২. টেস্ট করতে:                              npm run dev      (লিংক আসবে, যেমন http://localhost:5173)
  ৩. ডিপ্লয় করতে:                             npm run deploy   (build করে firebase deploy চালায়)
       অথবা শুধু  firebase deploy  দিলেও চলবে (firebase.json-এ predeploy হিসেবে build দেওয়া আছে)
  শেষে লিংক:  https://madrasah360-3e2ca.web.app

Firebase Console-এর এককালীন সেটিং (আগের মতোই, আগে করা থাকলে আবার লাগবে না)
  1. Authentication → Sign-in method → Email/Password → Enable
  2. Authentication → Users → Add user: অ্যাডমিনের ইমেইল ও পাসওয়ার্ড
  3. Authentication → Settings → User actions → "Enable create (sign-up)" বন্ধ রাখুন
  4. Firestore Database → Create database → Production mode
  (প্রথম ডিপ্লয়ে firestore.rules নিজে চলে যায়)

কোড কীভাবে সাজানো (ডেভেলপারের জন্য)
  • পেজের বাইরের কাঠামো React (App.jsx)। ভেতরের সব স্ক্রিন সরাসরি DOM-এ আঁকে src/legacy/engine.js —
    এটা আগের একটাই বড় স্ক্রিপ্ট, কোনো লজিক বদলানো হয়নি, তাই আচরণ হুবহু আগের মতো।
  • App.jsx-এ ইচ্ছে করে কোনো state নেই এবং StrictMode বন্ধ: রি-রেন্ডার হলে ইঞ্জিনের আঁকা অংশ মুছে যেত।
  • পরে স্ক্রিন একটা একটা করে React কম্পোনেন্টে আনা যাবে (প্রথমে ছোটগুলো: নোটিস, রুটিন, প্রোফাইল)।

নিরাপত্তা (আগের মতোই)
  • শিক্ষকরা Firebase Auth ছাড়া ঢোকে, তাই Firestore রুলস শিক্ষক আর সাধারণ ভিজিটর আলাদা করতে পারে না।
    যে কেউ ডাটা পড়তে ও নম্বর (marks) লিখতে পারে; বাকিগুলো লিখতে পারে শুধু অ্যাডমিন।
  • ইউজারদের পাসওয়ার্ডের hash ডাটাবেসে থাকে ও পড়া যায়। সম্পূর্ণ নিরাপদ করতে শিক্ষকদেরও Firebase Auth-এ আনতে হবে।
