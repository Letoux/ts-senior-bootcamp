import { expectTypeOf, test } from "vitest";
import { createApp } from "./main.js";
import type { Clock, Mailer, User } from "./service.js";

test("les ports sont des interfaces explicites", () => {
  expectTypeOf<Clock>().toEqualTypeOf<{ now(): Date }>();
  expectTypeOf<Mailer["send"]>().toEqualTypeOf<(to: string, template: string) => Promise<void>>();
  const { userService } = createApp();
  expectTypeOf(userService.register).returns.toEqualTypeOf<Promise<{ user: User; welcomeEmailSent: boolean }>>();
});
