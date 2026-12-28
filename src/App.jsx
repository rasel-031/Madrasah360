import { useEffect } from 'react';

/*
  পেজের কাঠামো (হেডার, সাইডবার, কনটেন্ট) React দিয়ে আঁকা হয়।
  ভেতরের ট্যাব/টেবিল/ফর্ম src/legacy/engine.js-এর অ্যাপ ইঞ্জিন আঁকে — সে #nav আর #app-এ নিজে লেখে,
  তাই এই কম্পোনেন্টে কোনো state নেই (রি-রেন্ডার হলে ইঞ্জিনের আঁকা অংশ মুছে যেত)।
*/
export default function App() {
  useEffect(() => {
    import('./legacy/engine.js'); // DOM তৈরি হওয়ার পর একবারই লোড হয়
    document.title = 'মাদ্রাসা ব্যবস্থাপনা';
  }, []);

  return (
    <div className="wrap">
      <div id="hdr" className="noprint" style={{ display: 'none' }}>
        <h1>
          <img className="lg" alt="" style={{ width: 34, height: 34, verticalAlign: 'middle', marginRight: 8 }} />
          দাসপাড়া আলিম মাদ্রাসা{' '}
          <span className="yrow">
            <span id="yr" className="yr"></span>
            <button className="ab" id="thm" type="button">🌙 ডার্ক মোড</button>
          </span>
          <span id="today" className="today"></span>
        </h1>
        <div style={{ display: 'flex', gap: 6, flex: '0 0 auto' }}>
          <button className="ab" id="adm" data-a="admin" style={{ display: 'none' }}>⚙️ সেটিংস</button>
          <button className="ab" id="pfb" data-a="profile">👤 আমার প্রোফাইল</button>
          <button className="lo" data-a="logout">🚪 লগআউট</button>
        </div>
      </div>
      <div id="breadcrumb" className="noprint" aria-label="বর্তমান পেজ"></div>
      <div id="layout">
        <nav className="noprint" id="nav"></nav>
        <div id="app"><div className="ldg">ডাটা লোড হচ্ছে…</div></div>
      </div>
    </div>
  );
}
