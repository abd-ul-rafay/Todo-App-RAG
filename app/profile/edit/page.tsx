"use client";

import { toast } from "sonner";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import Loading from "@/components/common/Loading";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema, ProfileData } from "@/lib/schemas/profile";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";
import {
  Card,
  CardTitle,
  CardFooter,
  CardHeader,
  CardContent,
} from "@/components/ui/card";

export default function EditProfile() {
  const router = useRouter();
  const { user, loading, updateUserProfile } = useAuth();

  useEffect(() => {
    if (user) {
      reset({
        name: user?.user_metadata?.name || "",
        email: user?.email || "",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
    reset,
  } = useForm<ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const onSubmit = async (data: ProfileData) => {
    try {
      await updateUserProfile({ name: data.name });
      toast("Profile updated", {
        description: "Your profile has been saved",
      });
      reset(data);
      router.push("/profile");
    } catch (error) {
      toast("Error", {
        description:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  };

  if (loading) {
    return <Loading message="Loading profile..." />;
  }

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <Card className="hover:bg-white/5 transition border border-white/10 shadow-md">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Edit Profile</CardTitle>
        </CardHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent>
            <FieldGroup>
              <Field className="mb-3">
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input id="name" {...register("name")} autoComplete="off" />
                <FieldError errors={[errors.name]} />
              </Field>

              <Field className="mb-3">
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  {...register("email")}
                  type="email"
                  disabled
                  autoComplete="email"
                />
                <FieldError errors={[errors.email]} />
              </Field>
            </FieldGroup>
          </CardContent>

          <CardFooter className="pt-2 flex flex-col sm:flex-row justify-end gap-2">
            <Button
              className="w-full sm:w-auto"
              type="button"
              onClick={() => router.back()}
              variant="secondary"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="w-full sm:w-auto"
              disabled={!isDirty}
              isLoading={isSubmitting}
            >
              Save Changes
            </Button>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}
