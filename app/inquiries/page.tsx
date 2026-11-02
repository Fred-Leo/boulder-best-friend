import { requireChatGPTUser } from '../chatgpt-auth';
import { getDb } from '../../db';
import { inquiries } from '../../db/schema';
import { desc } from 'drizzle-orm';
export const dynamic='force-dynamic';
export default async function Inbox(){const user=await requireChatGPTUser('/inquiries');if(user.email.toLowerCase()!=='lhelzberg@gmail.com')return <main className="wrap section"><h1>Owner access only.</h1><a href="/">Back home</a></main>;const rows=await getDb().select().from(inquiries).orderBy(desc(inquiries.created)).limit(200);return <main className="wrap section"><a href="/">← Boulder Best Friend</a><h1>Pet care inquiries</h1><p>Private inbox for Leo. Email notifications are not connected yet.</p>{rows.length===0?<p>No inquiries yet.</p>:rows.map(r=><article className="inquiry" key={r.id}><small>{new Date(r.created).toLocaleString('en-US',{timeZone:'America/Denver'})} Mountain Time</small><h2>{r.pet} · {r.service}</h2><p>{r.name} · <a href={'mailto:'+r.email}>{r.email}</a> {r.phone?'· '+r.phone:''}</p><p>{r.start||'Dates flexible'} {r.end?'to '+r.end:''}</p><p style={{whiteSpace:'pre-wrap'}}>{r.message}</p></article>)}</main>}
