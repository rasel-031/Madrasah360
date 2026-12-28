import { createRoot } from 'react-dom/client';
import './styles.css';
import './firebase/bridge.js'; // window.claude (db/downloads) ও Firebase লগইন চালু করে
import App from './App.jsx';

// নোট: StrictMode ইচ্ছে করেই ব্যবহার করা হয়নি — অ্যাপের ইঞ্জিন একবারই চালু হওয়া দরকার।
createRoot(document.getElementById('root')).render(<App />);
