document.addEventListener('submit',function(event){
const form=event.target;if(!(form instanceof HTMLFormElement))return;
event.preventDefault();event.stopImmediatePropagation();
let notice=form.querySelector('[data-local-notice]');if(!notice){notice=document.createElement('p');notice.dataset.localNotice='true';notice.setAttribute('role','status');notice.style.cssText='padding:1rem;border:1px solid currentColor;margin-top:1rem;font:inherit;line-height:1.5;color:inherit';form.appendChild(notice);}
notice.textContent='Local preview only. Your information and files have not been sent. Connect your own contact or application service before publishing.';notice.scrollIntoView({block:'nearest',behavior:'smooth'});
},true);

window.OneTrust={ToggleInfoDisplay:function(){
 let dialog=document.querySelector('[data-local-cookies]');
 if(!dialog){dialog=document.createElement('dialog');dialog.dataset.localCookies='true';dialog.style.cssText='max-width:32rem;padding:2rem;background:#071a21;color:#e0f5ed;border:1px solid #54717c;font:16px system-ui;line-height:1.6';
 const title=document.createElement('h2');title.textContent='Cookie settings';
 const copy=document.createElement('p');copy.textContent='This local preview uses browser storage for interface preferences. External analytics, tracking and submissions are disabled.';
 const close=document.createElement('button');close.textContent='Close';close.style.cssText='padding:.7rem 1.2rem;font:inherit;background:#e0f5ed;color:#071a21;border:0';close.onclick=()=>dialog.close();dialog.append(title,copy,close);document.body.append(dialog);}
 dialog.showModal();
}};
