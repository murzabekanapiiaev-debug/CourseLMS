const USERS_KEY = "lms_users";
const TOKEN_TTL = 2 * 60 * 60 * 1000;

const seed = [
  {
    id: 1,
    name: "Admin",
    email: "admin@lms.kg",
    password: "admin123",
    role: "admin",
  },
  {
    id: 2,
    name: "Student",
    email: "student@lms.kg",
    password: "student123",
    role: "student",
  },
];

const wait = (value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), 300));

const makeToken = (user) =>
  btoa(
    encodeURIComponent(
      JSON.stringify({
        id: user.id,
        name: user.name,
        role: user.role,
        exp: Date.now() + TOKEN_TTL,
      }),
    ),
  );

export const getUsers = () =>
  JSON.parse(localStorage.getItem(USERS_KEY)) ?? seed;

export const parseToken = (token) => {
  try {
    const payload = JSON.parse(decodeURIComponent(atob(token)));
    return payload.exp > Date.now() ? payload : null;
  } catch {
    return null;
  }
};

export const signIn = async ({ email, password }) => {
  const user = getUsers().find(
    (u) => u.email === email.trim().toLowerCase() && u.password === password,
  );
  if (!user) throw new Error("Неверный email или пароль");
  return wait({ token: makeToken(user) });
};

export const signUp = async ({ name, email, password }) => {
  const users = getUsers();
  const mail = email.trim().toLowerCase();
  if (users.some((u) => u.email === mail))
    throw new Error("Этот email уже зарегистрирован");
  const user = {
    id: Date.now(),
    name: name.trim(),
    email: mail,
    password,
    role: "student",
  };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  return wait({ token: makeToken(user) });
};
