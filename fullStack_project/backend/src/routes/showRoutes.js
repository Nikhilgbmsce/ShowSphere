const express = require('express');
const router = express.Router();
const showController = require('../controllers/showController');
const { requireAuth } = require('../middlewares/authMiddleware');

router.get('/', showController.getAllShows);
router.get('/:id', showController.getShowById);

router.post('/', requireAuth, showController.createShow);
router.delete('/:id', requireAuth, showController.deleteShow);

module.exports = router;
