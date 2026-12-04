/* case pages: site header when a case is opened on its own; inside the reader iframe it does nothing
   (reader.html supplies the header and tabs). One tag per case: <script src="../../case-chrome.js"></script> */
(()=>{
 if(window.top!==window)return;
 const base='../../';
 const css=document.createElement('link');css.rel='stylesheet';css.href=base+'chrome.css';
 document.head.insertBefore(css,document.head.firstChild);
 const fit=document.createElement('link');fit.rel='stylesheet';fit.href=base+'case-fit.css';document.head.appendChild(fit);
 const st=document.createElement('style');st.textContent='body{padding-top:60px}.page{padding-top:40px!important}';document.head.appendChild(st);
 const s=document.createElement('script');s.src=base+'chrome.js?v=en2';
 s.onload=()=>{document.body.insertAdjacentHTML('afterbegin',bar('cases','',base));applyLang();
  window.CAT_BASE=base+'assets/cats/';Guide.mount();
  const marks=[.3,.75];addEventListener('scroll',()=>{const k=scrollY/(document.documentElement.scrollHeight-innerHeight);marks.forEach((m,i)=>{if(k>m)talk('cs'+i)})},{passive:true});};
 document.head.appendChild(s);
})();
