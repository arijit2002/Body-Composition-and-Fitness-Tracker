import { redirect } from 'next/navigation';
import { currentUserId } from '@/lib/auth';
import Dashboard from '@/components/dashboard';
export default async function Page({params}:{params:Promise<{section:string}>}){if(!await currentUserId())redirect('/login');const {section}=await params;return <Dashboard section={section}/>;}
