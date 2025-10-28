"use client";

import moment from "moment";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { InfoItem } from "@/components/InfoItem";
import Loading from "@/components/common/Loading";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function Profile() {
  const router = useRouter();
  const { user, loading, signOut } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.push("/auth");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, loading]);

  if (loading || !user) {
    return <Loading message="Loading user..." />;
  }

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <Card className="hover:bg-white/5 transition border border-white/10 shadow-md">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Your Profile</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          <InfoItem label="Name" value={user?.user_metadata?.name} />
          <InfoItem label="Email" value={user?.email} />
          <InfoItem label="User ID" value={user?.id} small />
          <InfoItem
            label="Account Created"
            value={moment(user?.created_at).format("MMM D, YYYY, h:mm A")}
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
