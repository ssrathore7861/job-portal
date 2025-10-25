export const trackLastVisit = (req, res, next) => {
    const lastVisit = req.cookies.lastVisit;
    if (lastVisit) {
      console.log(`Welcome back! Your last visit was on ${lastVisit}`);
    }
    res.cookie("lastVisit", new Date().toISOString(), {
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });
    next();
  };