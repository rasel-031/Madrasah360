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
      <div id="layout">
        <nav className="noprint" id="nav"></nav>
        <div className="main-col">
          <div className="bc-row">
            <button type="button" className="nav-burger noprint" id="navBurger" aria-label="মেনু" aria-controls="nav" aria-expanded="false"><span></span><span></span><span></span></button>
            <div id="breadcrumb" className="noprint" aria-label="বর্তমান পেজ"></div>
          </div>
          <div id="app">
          <div className="ldg skl" role="status" aria-busy="true" aria-label="ডাটা লোড হচ্ছে">
            <div className="skl2">
              <div className="skl2-crumb"><span className="sk skl2-cb"></span></div>
              <div className="skl2-panel"><div className="skl2-head"><span className="sk skl2-ic"></span><div className="skl2-tx"><span className="sk skl2-t"></span><span className="sk skl2-s"></span></div><span className="sk skl2-btn"></span></div></div>
              <div className="skl2-panel"><div className="skl2-filters"><div className="skl2-f"><span className="sk skl2-lb"></span><span className="sk skl2-in"></span></div><div className="skl2-f"><span className="sk skl2-lb"></span><span className="sk skl2-in"></span></div><div className="skl2-f"><span className="sk skl2-lb"></span><span className="sk skl2-in"></span></div><div className="skl2-f"><span className="sk skl2-lb"></span><span className="sk skl2-in"></span></div></div></div>
              <div className="skl2-stats"><div className="skl2-stat"><span className="sk skl2-ic"></span><div className="skl2-tx"><span className="sk skl2-s"></span><span className="sk skl2-l"></span></div></div><div className="skl2-stat"><span className="sk skl2-ic"></span><div className="skl2-tx"><span className="sk skl2-s"></span><span className="sk skl2-l"></span></div></div><div className="skl2-stat"><span className="sk skl2-ic"></span><div className="skl2-tx"><span className="sk skl2-s"></span><span className="sk skl2-l"></span></div></div><div className="skl2-stat"><span className="sk skl2-ic"></span><div className="skl2-tx"><span className="sk skl2-s"></span><span className="sk skl2-l"></span></div></div></div>
              <div className="skl2-panel"><div className="skl2-table"><div className="skl2-tr"><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span></div><div className="skl2-tr"><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span></div><div className="skl2-tr"><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span></div><div className="skl2-tr"><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span></div><div className="skl2-tr"><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span></div><div className="skl2-tr"><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span><span className="sk"></span></div></div></div>
            </div>
          </div>
          </div>
        </div>
      </div>
      <div className="nav-bd noprint" id="navBd"></div>
    </div>
  );
}
