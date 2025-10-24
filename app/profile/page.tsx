"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { UserMetadata } from "@supabase/supabase-js";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Profile() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [userMetadata, setUserMetadata] = useState<UserMetadata | null>(null);

  useEffect(() => {
    if (user) {
      setUserMetadata(user.user_metadata || {});
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      router.push("/auth");
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <Card className="hover:bg-white/5 transition border border-white/10 shadow-md">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Your Profile</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          <div>
            <p className="text-sm text-white/50">Email</p>
            <p className="text-base">{user.email}</p>
          </div>

          <div>
            <p className="text-sm text-white/50">User ID</p>
            <p className="text-xs break-all">{user.id}</p>
          </div>

          {userMetadata?.name && (
            <div>
              <p className="text-sm text-white/50">Name</p>
              <p className="text-base">{userMetadata.name}</p>
            </div>
          )}

          {userMetadata?.avatar_url && (
            <div className="flex flex-col items-start">
              <p className="text-sm text-white/50 mb-1">Avatar</p>
              <Image
                src={userMetadata.avatar_url}
                alt="User avatar"
                className="w-16 h-16 rounded-full border border-white/10"
              />
            </div>
          )}

          <div>
            <p className="text-sm text-white/50">Account Created</p>
            <p className="text-sm">
              {new Date(user.created_at).toLocaleString()}
            </p>
          </div>
        </CardContent>

        <CardFooter className="pt-4">
          <Button variant="destructive" className="w-full" onClick={signOut}>
            Sign Out
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
