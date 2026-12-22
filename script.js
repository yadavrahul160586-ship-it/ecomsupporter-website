const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}


const enquiryForm=document.getElementById('enquiryForm');
if(enquiryForm){
  enquiryForm.addEventListener('submit',function(e){
    e.preventDefault();
    if(!enquiryForm.checkValidity()){enquiryForm.reportValidity();return;}
    const data=new FormData(enquiryForm);
    const message=`Hello Ecom Supporter, I would like to make an enquiry.\n\n*Customer Details*\nName: ${data.get('name')}\nMobile: ${data.get('phone')}\nEmail: ${data.get('email')||'Not provided'}\nBusiness Name: ${data.get('business')||'Not provided'}\nMarketplace: ${data.get('marketplace')}\nServices Required: ${data.get('service')}\nMessage: ${data.get('message')}`;
    const url='https://wa.me/917870463224?text='+encodeURIComponent(message);
    const win=window.open(url,'_blank','noopener,noreferrer');
    const status=document.getElementById('formStatus');
    if(!win){status.textContent='WhatsApp could not be opened automatically. Please allow pop-ups and try again.';}
    else{status.textContent='Your enquiry has been prepared in WhatsApp. Please press Send there to submit it.';}
  });
}
/* Lightweight scroll reveal for content cards; respects reduced-motion preferences. */
(function(){
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const selectors='.service-card,.price-card,.platform-block,.value-card,.about-panel,.contact-item,.section-heading,.check-list,.cta-box';
  const items=document.querySelectorAll(selectors);
  if(!('IntersectionObserver' in window)){items.forEach(el=>el.classList.add('is-visible'));return;}
  items.forEach((el,i)=>{el.classList.add('reveal-on-scroll');el.style.transitionDelay=(Math.min(i%4,3)*90)+'ms';});
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
  },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  items.forEach(el=>observer.observe(el));
})();
