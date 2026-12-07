'use strict';
// One shared counter for portfolio and game pages. Counts badge loads, not unique people.
(()=>{
 document.querySelectorAll('[data-visit-counter]').forEach(host=>{
  const image=document.createElement('img');
  image.alt='Public site page-view count';image.height=20;image.referrerPolicy='no-referrer';
  image.src='https://hits.sh/alissaphillips17.github.io/analyst-portfolio.svg?label=site%20views&color=53694b&labelColor=687069';
  const note=document.createElement('span');note.textContent='Recorded page views · since Dec 6, 2026';
  image.addEventListener('error',()=>{image.hidden=true;note.textContent='View counter temporarily unavailable';});
  host.append(image,note);
 });
})();
