const router = require("express").Router();

router.use('/students', require('./StudentRoutes'));

module.exports = router;