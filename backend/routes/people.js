const express = require('express');
const router = express.Router();
const peopleController = require('../controllers/peopleController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes here are protected
router.use(authMiddleware);

// Routes for managing one's own tree
router.post('/', peopleController.addPerson);
router.get('/mytree', peopleController.getMyTree);
router.put('/:id', peopleController.updatePerson);
router.delete('/:id', peopleController.deletePerson);

// Routes for interacting with others
router.get('/public-profiles', peopleController.getPublicProfiles);
router.get('/tree/:userId', peopleController.getTreeByUserId);
router.get('/search/common-ancestor', peopleController.findCommonAncestor);

module.exports = router;