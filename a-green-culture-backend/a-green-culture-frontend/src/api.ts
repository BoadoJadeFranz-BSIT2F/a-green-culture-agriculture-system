export type Role = 'admin' | 'farmer' | 'consumer';
export interface User { userId:number; firstName:string; lastName:string; email:string; contactNumber:string; userRole:Role }
export interface Session { accessToken:string; user:User }
export interface Farm { farmId:number; userId:number; farmName:string; farmLocation:string; farmDescription:string|null }
export interface Product { productId:number; farmId:number; productName:string; category:string; price:string; description:string|null }
export interface Inventory { inventoryId:number; productId:number; stockQuantity:number; lastUpdated:string }
export interface Order { orderId:number; userId:number; orderDate:string; totalAmount:string; orderStatus:string }
export interface Detail { orderDetailId:number; orderId:number; productId:number; quantity:number; subtotal:string }
export interface Yield { yieldId:number; farmId:number; productId:number; harvestDate:string; yieldQuantity:number; yieldStatus:string }
export interface Payment { paymentId:number; orderId:number; paymentMethod:string; paymentStatus:string; paymentDate:string|null; amount:string }
export interface Delivery { deliveryId:number; orderId:number; trackingNumber:string|null; deliveryAddress:string; deliveryStatus:string; estimatedDeliveryDate:string|null }
export interface PurchaseTicket extends Order { items:(Omit<Detail,'orderId'> & {productName:string})[]; payment:Payment|null; delivery:Delivery|null }
export interface DemoPaymentPreferences { bankProvider:string|null; walletProvider:string|null }
export type DemoPaymentMethod = 'bank'|'e_wallet'|'cod';
export class ApiError extends Error { constructor(public status:number,message:string){super(message)} }
export async function request<T>(path:string, token?:string, method='GET', body?:unknown):Promise<T>{
 let res:Response; try { res=await fetch(path==='/db-test'?path:`/api/v1${path}`,{method,headers:{...(token?{Authorization:`Bearer ${token}`} : {}),...(body!==undefined?{'Content-Type':'application/json'}:{})},...(body!==undefined?{body:JSON.stringify(body)}:{})}); } catch {throw new Error('Cannot connect to the backend. Keep NestJS running on port 3001.');}
 if(res.status===204)return undefined as T;
 let data:any; try {data=await res.json()}catch{throw new ApiError(res.status,'Backend unavailable or returned a non-JSON response. Check port 3001.');}
 if(!res.ok)throw new ApiError(res.status,Array.isArray(data.message)?data.message.join(' • '):data.message||`Request failed (${res.status})`);
 return data as T;
}
export async function catalog(token?:string):Promise<Product[]>{const all:Product[]=[];for(let page=1;page<=100000;page++){const batch=await request<Product[]>(`/products?page=${page}`,token); all.push(...batch);if(batch.length<20)return all;}throw new Error('Catalog pagination limit reached.');}
export const peso=(n:number|string)=>new Intl.NumberFormat('en-PH',{style:'currency',currency:'PHP'}).format(Number(n));
export const date=(s:string|null|undefined)=>s?new Date(s.length===10?s+'T00:00:00':s).toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'}):'—';
export const sum=<T,>(rows:T[],get:(row:T)=>number)=>rows.reduce((s,r)=>s+get(r),0);
export const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
