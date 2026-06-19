const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const {create,list,updateStatus} = require('../controllers/console.controller');

router.use(auth);
router.post('/',create);
router.get('/:establishmentId',list);
router.patch('/:id/status',updateStatus);

module.exports = router;