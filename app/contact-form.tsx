'use client';
import { useState } from 'react';
export default function ContactForm(){const [status,setStatus]=useState('');const[busy,setBusy]=useState(false);const[done,setDone]=useState(false);return <form action="/api/inquiries" method="POST" onSubmit={async e=>{e.preventDefault();if(busy)return;setBusy(true);setStatus('');const form=e.currentTarget;const data=Object.fromEntries(new FormData(form));if(data.website){setBusy(false);return;}try{const res=await fetch('/api/inquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const result=await res.json() as {error?:string};if(!res.ok)throw new Error(result.error||'Please try again.');setDone(true);form.reset();
try {
 const notification=await fetch('https://api.emailjs.com/api/v1.0/email/send',{
  method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(20000),
  body:JSON.stringify({service_id:'service_custom',template_id:'template_8420ty9',user_id:'OcOKw47L416V-F_9H',template_params:{from_name:'Boulder Best Friend — '+String(data.name||''),from_email:data.email,reply_to:data.email,message:'Boulder Best Friend inquiry\n'+Object.entries(data).filter(([key])=>key!=='website').map(([key,value])=>`${key}: ${value}`).join('\n')}})
 });
 if(!notification.ok)throw new Error('Notification failed');
 setStatus('Thanks. Your inquiry is saved and was emailed to Leo.');
} catch {setStatus('Your inquiry is saved, but we couldn’t confirm the email notification. Please message Leo on Rover if you need a quick reply.');}
}catch(err){setStatus(err instanceof Error?err.message:'Something went wrong. Please message Leo on Rover.')}finally{setBusy(false)}}}>
<div className="form-row"><label>Your name<input name="name" autoComplete="name" required maxLength={100} placeholder="First and last name"/></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={200} placeholder="you@example.com"/></label></div>
<div className="form-row"><label>Pet’s name<input name="pet" required maxLength={100} placeholder="Who am I meeting?"/></label><label>What do you need?<select name="service" required defaultValue=""><option value="" disabled>Choose care</option><option>Overnight boarding</option><option>Doggy daycare</option><option>Dog walking</option><option>Drop-in visits</option><option>Cat care</option><option>Let’s figure it out</option></select></label></div>
<div className="form-row"><label>From<input name="start" type="date"/></label><label>Until<input name="end" type="date"/></label></div>
<label>Phone <span className="optional">(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="A good number to reach you"/></label>
<label>A little about your pet<textarea name="message" required minLength={10} maxLength={4000} rows={4} placeholder="Their size, personality, routine, and anything I should know…"/></label>
<div className="honey" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
<p className="form-note">This is an inquiry, not a confirmed booking. Your details are used to respond to your request. <a href="/privacy">Privacy details</a>.</p>
<button className="button" disabled={busy} type="submit">{busy?'Sending your inquiry…':done?'Send another inquiry':'Say hello to Leo'} <span>↗</span></button><p role="status" className="form-status">{status}</p><p className="form-note">Prefer email? <a href="mailto:leo@boulderbestfriend.com">leo@boulderbestfriend.com</a></p></form>}
