'use strict';
(()=>{
 const id=window.PORTFOLIO_ANALYTICS?.measurementId;
 if(typeof id!=='string'||!/^G-[A-Z0-9]+$/.test(id))return;
 window.dataLayer=window.dataLayer||[];
 function gtag(){window.dataLayer.push(arguments);}
 window.gtag=gtag;
 gtag('js',new Date());
 let referrer='';try{referrer=new URL(document.referrer).origin;}catch{}
 gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:referrer});
 const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.append(script);
})();
