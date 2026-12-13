import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
const secret = () => { const s=process.env.SESSION_SECRET; if (!s || s.length<32) throw new Error('SESSION_SECRET must contain at least 32 characters'); return new TextEncoder().encode(s); };
export async function createSession(id:string) { const token=await new SignJWT({sub:id}).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('7d').sign(secret()); (await cookies()).set('session',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:604800}); }
export async function currentUserId() { try {const token=(await cookies()).get('session')?.value;if(!token)return null; const {payload}=await jwtVerify(token,secret());return payload.sub || null;} catch{return null;} }
export async function clearSession(){(await cookies()).delete('session');}
