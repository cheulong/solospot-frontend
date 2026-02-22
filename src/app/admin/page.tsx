import { auth0 } from "@/src/lib/auth0";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await auth0.getSession();
  
  if (!session) {
    redirect('/auth/login?returnTo=/admin');
  }

  return (
    <div>
      <h1>Admin Page</h1>
      <p>Welcome, {session?.user?.name}!</p>
    </div>
  );
}