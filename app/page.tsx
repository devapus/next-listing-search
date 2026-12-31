import {search} from '../lib/listings';
export default async function Page({searchParams}:{searchParams:Promise<{q?:string;max?:string}>}){
 const p=await searchParams; const max=p.max?Number(p.max):Infinity; const rows=search(p.q||'',Number.isFinite(max)?max:Infinity);
 return <main style={{maxWidth:900,margin:'0 auto',padding:32}}><h1>Listing Search</h1>
 <form method="get" style={{display:'flex',gap:12,flexWrap:'wrap'}}>
  <input name="q" defaultValue={p.q||''} placeholder="City or title" aria-label="Search"/>
  <input name="max" type="number" defaultValue={p.max||''} placeholder="Max price ₦" aria-label="Maximum price"/>
  <button type="submit">Search</button></form>
 <p>{rows.length} result(s)</p>
 <ul style={{listStyle:'none',padding:0,display:'grid',gap:12}}>{rows.map(l=>
  <li key={l.id} style={{background:'#fff',padding:16,borderRadius:12}}><strong>{l.title}</strong>
  <div>{l.city} · {l.beds} bed · ₦{l.price.toLocaleString('en-NG')}</div></li>)}</ul></main>;}
