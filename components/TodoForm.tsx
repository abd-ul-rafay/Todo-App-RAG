"use client";

import moment from "moment";
import * as React from "react";
import { v4 as uuidv4 } from "uuid";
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
  InputGroupTextarea,
  InputGroupAddon,
  InputGroupText,
} from "@/components/ui/input-group";

interface ITodoFormProps {
  defaultValues?: Partial<Todo>;
  onSubmit: (data: Todo) => void;
}

export default function TodoForm({ defaultValues, onSubmit }: ITodoFormProps) {
  const { user } = useAuth();

  const form = useForm<BaseTodo>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      title: "",
      description: "",
      ...defaultValues,
    },
  });

  const handleFormSubmit: SubmitHandler<BaseTodo> = (data) => {
    if (!user) {
      console.error("User not logged in");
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

    onSubmit(todoData);
  };

  return (
    <Card className="w-full mt-4">
      <CardContent>
        <form id="todo-form" onSubmit={form.handleSubmit(handleFormSubmit)}>
          <FieldGroup>
            <Controller
              name="title"
              control={form.control}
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
              control={form.control}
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
                onClick={() => form.reset()}
              >
                Reset
              </Button>
              <Button type="submit" form="todo-form">
                Submit
              </Button>
            </div>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
