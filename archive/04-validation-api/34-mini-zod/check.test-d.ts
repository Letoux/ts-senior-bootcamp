import { expectTypeOf, test } from "vitest";
import { type Infer, z } from "./exercise.js";

test("Infer des primitifs et littéraux", () => {
  expectTypeOf<Infer<ReturnType<typeof z.string>>>().toEqualTypeOf<string>();
  const lit = z.literal("admin");
  expectTypeOf<Infer<typeof lit>>().toEqualTypeOf<"admin">();
  const arr = z.array(z.number());
  expectTypeOf<Infer<typeof arr>>().toEqualTypeOf<number[]>();
  const opt = z.string().optional();
  expectTypeOf<Infer<typeof opt>>().toEqualTypeOf<string | undefined>();
});

test("Infer d'un objet : clés optionnelles", () => {
  const User = z.object({
    id: z.number(),
    role: z.union(z.literal("admin"), z.literal("user")),
    nickname: z.string().optional(),
    tags: z.array(z.string()),
  });
  expectTypeOf<Infer<typeof User>>().toEqualTypeOf<{
    id: number;
    role: "admin" | "user";
    nickname?: string | undefined;
    tags: string[];
  }>();
  expectTypeOf(User.parse({})).toEqualTypeOf<Infer<typeof User>>();
  const r = User.safeParse({});
  if (r.success) expectTypeOf(r.data.role).toEqualTypeOf<"admin" | "user">();
});

test("objets imbriqués et refine", () => {
  const S = z.object({ a: z.object({ b: z.number().refine((n) => n > 0, "positif") }) });
  expectTypeOf<Infer<typeof S>>().toEqualTypeOf<{ a: { b: number } }>();
  // @ts-expect-error refine reçoit la valeur typée
  z.number().refine((n) => n.toUpperCase(), "x");
});
