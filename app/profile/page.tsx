"use client";

import moment from "moment";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, UserPen } from "lucide-react";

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
import {
  AlertDialog,
  AlertDialogTitle,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTrigger,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";

export default function Profile() {
  const router = useRouter();
  const { user, loading, signOut } = useAuth();
  const [modelOpen, setModelOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push("/auth");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, loading]);

  if (loading || !user) {
    return <Loading message="Authenticating..." />;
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
          <InfoItem
            label="Account Created"
            value={moment(user?.created_at).format("MMM D, YYYY, h:mm A")}
          />
        </CardContent>

        <CardFooter className="pt-4 flex-col sm:flex-row gap-2">
          <Button
            className="w-full sm:w-auto grow"
            variant="secondary"
            onClick={() => router.push("/profile/edit")}
          >
            <UserPen className="w-4 h-4 mr-1" /> Edit Profile
          </Button>
          <AlertDialog open={modelOpen} onOpenChange={setModelOpen}>
            <AlertDialogTrigger asChild>
              <Button className="w-full sm:w-auto grow" variant="destructive">
                <LogOut className="w-4 h-4 mr-1" /> Sign Out
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Sign Out?</AlertDialogTitle>
                <AlertDialogDescription>
                  You will be signed out of your account. Are you sure you want
                  to continue?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={signOut}>
                  Yes, sign out
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardFooter>
      </Card>
    </main>
  );
}
