import { getDb } from '../../../db';
import { inquiries } from '../../../db/schema';
import { sql } from 'drizzle-orm';
const services=['Overnight boarding','Doggy daycare','Dog walking','Drop-in visits','Cat care','Let’s figure it out'];
export async function POST(request:Request){
 if(request.headers.get('origin')!==new URL(request.url).origin)return Response.json({error:'Please submit the form from this website.'},{status:403});
 if(Number(request.headers.get('content-length')||0)>16000)return Response.json({error:'Your message is too long.'},{status:413});
 try{const raw=await request.text();if(raw.length>16000)return Response.json({error:'Your message is too long.'},{status:413});const contentType=request.headers.get('content-type')||'';const b=contentType.includes('application/json')?JSON.parse(raw):Object.fromEntries(new URLSearchParams(raw));if(b.website)return Response.json({ok:true});
 const clean=(k:string,max:number)=>typeof b[k]==='string'?b[k].trim().slice(0,max):'';
 const name=clean('name',100),email=clean('email',200),pet=clean('pet',100),service=clean('service',60),message=clean('message',4000),start=clean('start',10),end=clean('end',10);
 if(!name||!pet||!/^\S+@\S+\.\S+$/.test(email)||!services.includes(service)||message.length<10)return Response.json({error:'Please add your name, a valid email, pet’s name, service, and a message of at least 10 characters.'},{status:400});
 if((start&&!/^\d{4}-\d{2}-\d{2}$/.test(start))||(end&&!/^\d{4}-\d{2}-\d{2}$/.test(end))||(start&&end&&end<start))return Response.json({error:'Please check your dates. The end date must be on or after the start date.'},{status:400});
 const db=getDb();const recent=await db.select({count:sql<number>`count(*)`}).from(inquiries).where(sql`${inquiries.email} = ${email} AND ${inquiries.created} > ${Date.now()-3600000}`);
 if(recent[0].count>=5)return Response.json({error:'You’ve sent several inquiries recently. Please try again later or message Leo on Rover.'},{status:429});
 await db.insert(inquiries).values({id:crypto.randomUUID(),name,email,pet,service,message,start:start||null,end:end||null,phone:clean('phone',40)||null,created:Date.now()});
 let emailAccepted=false;
 try {
  const response=await fetch('https://api.emailjs.com/api/v1.0/email/send',{
   method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(15000),
   body:JSON.stringify({service_id:'service_custom',template_id:'template_8420ty9',user_id:'OcOKw47L416V-F_9H',template_params:{
    from_name:'Boulder Best Friend — '+name,from_email:email,reply_to:email,
    message:`Boulder Best Friend inquiry\nPet: ${pet}\nService: ${service}\nFrom: ${start}\nUntil: ${end}\nPhone: ${clean('phone',40)}\n\n${message}`
   }})
  });
  emailAccepted=response.ok;
 } catch { console.error('Inquiry saved, but notification delivery failed.'); }
 return Response.json({ok:true,emailAccepted});
 }catch{return Response.json({error:'Your inquiry could not be saved. Please try again or contact Leo through Rover.'},{status:500});}}
