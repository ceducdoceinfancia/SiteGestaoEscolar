const auth = require("./auth");
const db = require("./db");
const utils = require("./utils");
const routes = require("./routes");
module.exports = { ...auth, ...db, ...utils, ...routes };
