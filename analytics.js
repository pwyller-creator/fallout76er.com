// Google Analytics 4 with Consent Mode: storage stays denied until the visitor
// accepts. Shared by every page; bump ?v= on each <script> tag after an edit.
(function () {
  var ID = 'G-MH0CB49417';
  var KEY = 'f76-consent';
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  if (read() === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', ID);

  // Load the Google tag on the live site only, so local testing isn't counted.
  if (/^(www\.)?fallout76er\.com$/.test(location.hostname)) {
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(tag);
  }

  if (read()) return;
  var bar = document.createElement('div');
  bar.id = 'cookie-consent';
  bar.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:9999;padding:14px 16px;background:#1a1408;color:#e8d9b0;border-top:2px solid #af7d19;font-family:'Courier Prime',monospace;font-size:13px;line-height:1.5;text-align:left;";
  bar.innerHTML =
    '<div style="max-width:880px;margin:0 auto;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">' +
      '<p style="margin:0;padding:0;flex:1 1 360px;color:inherit;font:inherit;">This site uses Google Analytics to count visits. Accept and it counts you; decline and it counts nothing personal.</p>' +
      '<div style="display:flex;gap:8px;">' +
        '<button id="cc-decline" type="button" style="background:transparent;color:#e8d9b0;border:1px solid #af7d19;padding:6px 14px;cursor:pointer;font:inherit;">Decline</button>' +
        '<button id="cc-accept" type="button" style="background:#af7d19;color:#1a1408;border:1px solid #af7d19;padding:6px 14px;cursor:pointer;font:inherit;">Accept</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(bar);

  document.getElementById('cc-accept').onclick = function () {
    save('granted');
    gtag('consent', 'update', { analytics_storage: 'granted' });
    bar.remove();
  };
  document.getElementById('cc-decline').onclick = function () {
    save('denied');
    bar.remove();
  };
})();
