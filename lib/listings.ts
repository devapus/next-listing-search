export interface Listing{id:string;title:string;city:string;price:number;beds:number}
export const listings:Listing[]=[
 {id:'l1',title:'2-bed flat, Ikeja',city:'Lagos',price:450000,beds:2},
 {id:'l2',title:'Studio, Yaba',city:'Lagos',price:280000,beds:1},
 {id:'l3',title:'3-bed duplex, Bodija',city:'Ibadan',price:600000,beds:3},
 {id:'l4',title:'2-bed flat, Ring Road',city:'Ibadan',price:320000,beds:2},
 {id:'l5',title:'4-bed house, Maitama',city:'Abuja',price:1500000,beds:4}];
export function search(q='',max=Infinity){const s=q.trim().toLowerCase();
 return listings.filter(l=>l.price<=max&&(!s||`${l.title} ${l.city}`.toLowerCase().includes(s)));}
