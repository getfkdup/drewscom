document.addEventListener('DOMContentLoaded',()=>{
  const y=document.querySelector('#year'); if(y) y.textContent=new Date().getFullYear();
  const f=document.querySelector('#contact-form');
  f?.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(f);
    const n=d.get('name')?.toString().trim();
    const em=d.get('email')?.toString().trim();
    const ph=d.get('phone')?.toString().trim();
    const m=d.get('message')?.toString().trim();
    if(!n||!em||!m){alert('Please fill name, email, and message.'); return;}
    const s=encodeURIComponent('New Inquiry - Drewscom');
    const b=encodeURIComponent(`Name: ${n}\nEmail: ${em}\nPhone: ${ph}\n\n${m}`);
    window.location.href=`mailto:awmontgomery@gmail.com?subject=${s}&body=${b}`;
  });
});