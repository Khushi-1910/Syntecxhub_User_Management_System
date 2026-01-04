const basicAuth = require("basic-auth");

const auth = (req, res, next) => {
  const user = basicAuth(req);

  if (
    user &&
    user.name === process.env.AUTH_USER &&
    user.pass === process.env.AUTH_PASS
  ) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized Access" });
  }
};

module.exports = auth;
