const router = require('express').Router();
const { deployProject } = require('../controllers/deployController');
router.post('/:id', deployProject);
module.exports = router;
