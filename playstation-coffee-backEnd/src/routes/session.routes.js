const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const {start,finish,listActive, listAll} = require('../controllers/session.controller');

router.use(auth);
router.post('/start',start);
router.patch('/:id/finish',finish);
router.get('/:establishmentId',listAll);
router.get('/active/:establishmentId',listActive);

module.exports = router;