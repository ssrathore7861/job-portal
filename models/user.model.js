let users = [];

export const addUser = (user) => {
  users.push(user);
};

export const findUserByEmail = (email) => {
  return users.find((u) => u.email === email);
};

export const validateUser = (email, password) => {
  const user = users.find((u) => u.email === email && u.password === password);
  return user || null;
};
