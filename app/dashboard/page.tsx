import { redirect } from 'next/navigation';
import { currentUserId } from '@/lib/auth';
import Dashboard from '@/components/dashboard';
export default async function Page(){if(!await currentUserId())redirect('/login');return <Dashboard section="dashboard"/>;}
