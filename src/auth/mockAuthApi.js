// Mock auth backend — no password, identity is just name + phone (matches
// the phone-based identity already used for contacting listings and leaving
// reviews in mockApi.js). Swap these functions for real Django account calls
// once the backend is live; AuthContext is the only place that imports this
// module, so that's the only file that needs to change.
//
// `role` is "viewer" (renting) or "lister" (listing a place) — chosen during
// signup and framed in the UI as "Rent a place" / "List a place" so the raw
// role names never surface to people.

const delay = (ms = 250) => new Promise((res) => setTimeout(res, ms));

// In-memory directory so a returning "log in" can recall a previously chosen
// role — resets on page reload, same as mockApi.js's listingsState.
let registeredUsers = [];

export const signup = async ({ name, phone, role }) => {
  await delay(300);
  const user = { name: name.trim(), phone: phone.trim(), role };
  const idx = registeredUsers.findIndex((u) => u.phone === user.phone);
  if (idx >= 0) registeredUsers[idx] = user;
  else registeredUsers.push(user);
  return user;
};

export const login = async ({ name, phone }) => {
  await delay(300);
  const trimmedPhone = phone.trim();
  const existing = registeredUsers.find((u) => u.phone === trimmedPhone);
  if (existing) return existing;
  // No account for this phone yet — mock auth has no password gate, so treat
  // it as an instant signup with a sensible default role.
  const user = { name: name.trim(), phone: trimmedPhone, role: "viewer" };
  registeredUsers.push(user);
  return user;
};

export const updateProfile = async (currentUser, payload) => {
  await delay(300);
  const next = { ...currentUser, ...payload };
  if (typeof next.name === "string") next.name = next.name.trim();
  if (typeof next.phone === "string") next.phone = next.phone.trim();
  const idx = registeredUsers.findIndex((u) => u.phone === currentUser.phone);
  if (idx >= 0) registeredUsers[idx] = next;
  return next;
};
