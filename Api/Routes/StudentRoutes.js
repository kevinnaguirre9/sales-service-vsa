const router = require('express').Router();
const {
    PostStudent,
    GetStudent
} = require("../Controllers");


router.post('/', function (req, res) {
    PostStudent.exec(req, res)
});

router.get('/', function (req, res) {
    GetStudent.exec(req, res);
});

module.exports = router;