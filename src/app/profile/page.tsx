import { auth0 } from "@/src/lib/auth0";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const session = await auth0.getSession();

  if (!session) {
    redirect('/auth/login?returnTo=/profile');
  }
  return (
    <div>
      <h1>Protected Content</h1>
      <p>Welcome, {session?.user?.name}!</p>
    </div>
  );
}