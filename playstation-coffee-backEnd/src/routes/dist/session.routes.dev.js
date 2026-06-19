"use strict";

var router = require('express').Router();

var auth = require('../middlewares/auth.middleware');

var _require = require('../controllers/session.controller'),
    start = _require.start,
    finish = _require.finish,
    listActive = _require.listActive,
    listAll = _require.listAll;

router.use(auth);
router.post('/start', start);
router.patch('/:id/finish', finish);
router.get('/:establishmentId', listAll);
router.get('/active/:establishmentId', listActive);
module.exports = router;