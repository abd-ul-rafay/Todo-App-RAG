"use client";

import moment from "moment";
import * as React from "react";
import { v4 as uuidv4 } from "uuid";
import { useRouter } from "next/navigation";
import { Controller, useForm, SubmitHandler } from "react-hook-form";

import Todo, { BaseTodo } from "@/types/todo";
import { Input } from "@/components/ui/input";
import { todoSchema } from "@/lib/schemas/todo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupText,
  InputGroupAddon,
  InputGroupTextarea,
} from "@/components/ui/input-group";

interface ITodoFormProps {
  defaultValues?: Partial<Todo>;
  onSubmit: (data: Todo) => Promise<void>;
  isEditing?: boolean;
}

export default function TodoForm({
  defaultValues,
  onSubmit,
  isEditing = false,
}: ITodoFormProps) {
  const router = useRouter();
  const { user } = useAuth();

  const {
    handleSubmit,
    control,
    formState: { isDirty, isSubmitting },
    reset,
  } = useForm<BaseTodo>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      title: "",
      description: "",
      ...defaultValues,
    },
  });

  const handleFormSubmit: SubmitHandler<BaseTodo> = async (data) => {
    if (!user) {
      return;
    }

    const todoData: Todo = {
      id: defaultValues?.id || uuidv4(),
      title: data.title,
      description: data.description || "",
      completed: defaultValues?.completed ?? false,
      createdAt: defaultValues?.createdAt || moment().toISOString(),
      updatedAt: defaultValues?.updatedAt,
      deletedAt: defaultValues?.deletedAt,
      createdBy: defaultValues?.createdBy || user.id,
      updatedBy: defaultValues?.updatedBy,
      deletedBy: defaultValues?.deletedBy,
      isDeleted: defaultValues?.isDeleted ?? false,
    };

    await onSubmit(todoData);
  };

  return (
    <Card className="w-full mt-4">
      <CardContent>
        <form id="todo-form" onSubmit={handleSubmit(handleFormSubmit)}>
          <FieldGroup>
            <Controller
              name="title"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="title">Title*</FieldLabel>
                  <Input
                    {...field}
                    id="title"
                    placeholder="Todo title"
                    autoComplete="off"
                  />
                  <InputGroupAddon align="block-end"></InputGroupAddon>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="description"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="description">Description</FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      id="description"
                      placeholder="Todo description (optional)"
                      rows={4}
                      className="min-h-24 resize-none"
                      maxLength={200}
                    />
                    <InputGroupAddon align="block-end">
                      <InputGroupText className="tabular-nums">
                        {(field.value || "").length}/200
                      </InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <div className="flex gap-2 mt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  if (isEditing) {
                    router.push("/");
                  } else {
                    reset();
                  }
                }}
              >
                {isEditing ? "Cancel" : "Reset"}
              </Button>
              <Button
                type="submit"
                form="todo-form"
                isLoading={isSubmitting}
                disabled={isEditing && !isDirty}
              >
                Submit
              </Button>
            </div>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
