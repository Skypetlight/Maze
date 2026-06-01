const express = require('express');
const router = express.Router();
const { ruruHTML } = require("ruru/server");

router.get("/", (_, res) => {
    res.type("html");
    res.end(ruruHTML({ endpoint: "/graphql" }));
});

module.exports = router;