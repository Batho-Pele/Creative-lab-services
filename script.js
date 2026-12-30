
const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const params=new URLSearchParams(location.search);
const serviceSelect=document.getElementById("serviceSelect");
if(serviceSelect&&params.get("service"))serviceSelect.value=params.get("service");
const whatsappNumber="0692390402"; // Add the approved international-format WhatsApp number, digits only.
document.querySelectorAll(".whatsapp-link").forEach(a=>{if(whatsappNumber){a.href=`https://wa.me/message/CAYWMZFRTGM7F1`;a.target="_blank";a.rel="noopener";}else{a.addEventListener("click",e=>{e.preventDefault();alert("The official Creative Lab WhatsApp number has not yet been configured.");});}});
function mailForm(formId,statusId,subjectPrefix,fields){
 const form=document.getElementById(formId);if(!form)return;
 form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;
 const data=new FormData(form);const lines=fields.map(([key,label])=>`${label}: ${data.get(key)||"Not supplied"}`);
 const subject=encodeURIComponent(`${subjectPrefix} — ${data.get("name")||"Website enquiry"}`);
 const body=encodeURIComponent(lines.join("\n"));
 const recipient=""; // Insert the approved Creative Lab email address before launch.
 const status=document.getElementById(statusId);
 if(!recipient){status.textContent="Demo mode: connect the approved recipient email or secure form endpoint before accepting live enquiries. The enquiry details are ready to be configured.";return;}
 location.href=`mailto:${recipient}?subject=${subject}&body=${body}`;
 });
}
mailForm("bookingForm","formStatus","New project enquiry",[["name","Full name"],["organisation","Business / organisation"],["email","Email"],["phone","WhatsApp"],["service","Service"],["description","Project description"],["date","Preferred date"]]);
mailForm("contactForm","contactStatus","Website contact enquiry",[["name","Name"],["email","Email"],["subject","Subject"],["message","Message"]]);
mailForm("interestForm","interestStatus","CreativeMove interest",[["name","Name"],["email","Email"],["role","Interested as"],["message","Interest"]]);
