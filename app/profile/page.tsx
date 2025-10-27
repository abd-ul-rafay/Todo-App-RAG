"use client";

import moment from "moment";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

import Loading from "@/components/Loading";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { ProfileInfoItem } from "@/components/ProfileInfoItem";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function Profile() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/auth");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  if (!user) {
    return <Loading />
  };

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <Card className="hover:bg-white/5 transition border border-white/10 shadow-md">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Your Profile</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          <ProfileInfoItem label="Name" value={user.user_metadata?.name} />
          <ProfileInfoItem label="Email" value={user.email} />
          <ProfileInfoItem label="User ID" value={user.id} small />
          <ProfileInfoItem
            label="Account Created"
            value={moment(user.created_at).format("MMM D, YYYY, h:mm A")}
          />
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
