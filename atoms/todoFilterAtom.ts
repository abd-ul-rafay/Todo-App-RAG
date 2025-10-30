import { atom } from "jotai";

import TodoFilterType from "@/types/todoFilter";

export const todoFilterAtom = atom<TodoFilterType>("all");
