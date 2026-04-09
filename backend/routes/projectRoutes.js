const router = require('express').Router();
const { createProject, getProject } = require('../controllers/projectController');

router.post('/', createProject);
router.get('/:id', getProject);

module.exports = router;