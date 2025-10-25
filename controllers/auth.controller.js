// Authentication controller
const renderLogin = (req, res) => {
  res.render("auth/login");
};

const renderRegister = (req, res) => {
  res.render("auth/register");
};

const register = (req, res) => {
  const { username, password } = req.body;

  // Add registration logic
  console.log("Registering user:", username);

  res.redirect("/auth");
};

const login = (req, res) => {
  const { username, password } = req.body;

  // Add login logic
  console.log("Logging in:", username);

  req.session.user = { username };
  res.redirect("/jobs");
};

const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error("Logout error:", err);
    }
    res.redirect("/auth");
  });
};

// Export functions using CommonJS
module.exports = {
  renderLogin,
  renderRegister,
  register,
  login,
  logout
};
