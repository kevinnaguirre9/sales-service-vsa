const router = require('express').Router();
const {PostStudent} = require("../Controllers");


router.post('/', function (req, res) {
    PostStudent.exec(req, res)
});

router.get('/', function (req, res) {
    console.log(PostStudent.createStudentService.exec());
    res.send()
});

module.exports = router;