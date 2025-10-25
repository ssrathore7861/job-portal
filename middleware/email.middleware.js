export const emailMiddleware = (req, res, next) => {
    console.log(`Email sent to: ${req.body.email}`);
    next();
  };
  