import { expectTypeOf, test } from "vitest";
import { promisify } from "./exercise.js";
import { getInvoice, getUser, type Invoice, type User } from "./legacy-api.js";

test("promisify infère arguments et résultat", () => {
  expectTypeOf(promisify(getUser)).toEqualTypeOf<(id: string) => Promise<User>>();
  expectTypeOf(promisify(getInvoice)).returns.toEqualTypeOf<Promise<Invoice>>();
  // @ts-expect-error mauvais type d'argument
  promisify(getUser)(42);
});
