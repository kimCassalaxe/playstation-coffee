const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const {monthly} = require('../controllers/report.controller');

router.use(auth);
router.get('/monthly/:establishmentId/:year/:month',monthly);

module.exports = router;