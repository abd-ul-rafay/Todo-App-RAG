"use client";

import { Loader, SendHorizontal } from "lucide-react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";

import Prompt from "@/types/prompt";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import promptSchema from "@/lib/schemas/prompt";
import { yupResolver } from "@hookform/resolvers/yup";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";

interface IAIChatInputProps {
  onSubmit: (query: string) => void;
  loading: boolean;
}

export default function AIChatInput({ onSubmit, loading }: IAIChatInputProps) {
  const { control, handleSubmit, reset } = useForm<Prompt>({
    resolver: yupResolver(promptSchema),
    defaultValues: { query: "" },
  });

  const handleFormSubmit: SubmitHandler<Prompt> = (values) => {
    onSubmit(values.query);
    reset({ query: "" });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <FieldGroup>
        <Controller
          name="query"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <div className="flex gap-2">
                <Input
                  {...field}
                  id="query"
                  placeholder="e.g. Group my todos"
                  autoComplete="off"
                />
                <Button type="submit" size="icon" disabled={loading}>
                  {loading ? (
                    <Loader className="animate-spin" />
                  ) : (
                    <SendHorizontal />
                  )}
                </Button>
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
    </form>
  );
}
