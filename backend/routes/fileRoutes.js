const router = require('express').Router();
const { updateFiles } = require('../controllers/fileController');

router.post('/update', updateFiles);
module.exports = router;
