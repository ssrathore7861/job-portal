export const isRecruiterLoggedIn = (req, res, next) => {
    if (req.session && req.session.recruiterId) {
      return next();
    }
    res.redirect("/");
  };

  export const auth = (req, res, next) => {
    if (!req.session.userEmail) {
      return res.redirect("/login");
    }
    next();
  };
  