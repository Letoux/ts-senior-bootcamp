// Code legacy à refactorer (référence, NE PAS MODIFIER, n'est pas testé).
// Problèmes : dépendances cachées (singleton, horloge, hasard, réseau) → intestable sans mocks globaux.

/* eslint-disable */
const db = {
  users: new Map<string, { id: string; email: string; name: string; createdAt: Date }>(),
  async findUserByEmail(email: string) {
    return [...this.users.values()].find((u) => u.email === email);
  },
  async insertUser(u: { id: string; email: string; name: string; createdAt: Date }) {
    this.users.set(u.id, u);
  },
};

export async function registerUser(email: string, name: string) {
  const existing = await db.findUserByEmail(email);
  if (existing) throw new Error("exists");
  const user = { id: Math.random().toString(36).slice(2), email, name, createdAt: new Date() };
  await db.insertUser(user);
  await fetch("https://mail.example.com/api/send", {
    method: "POST",
    body: JSON.stringify({ to: email, template: "welcome" }),
  });
  return user;
}
