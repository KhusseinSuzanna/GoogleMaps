const router = require('express').Router();

router.post('/get_directions', function (req, res) {
    const googlemaps = require('../controllers/index');
    googlemaps.getDirections(req, res);
});

router.post('/get_distancematrix', function (req, res) {
    const googlemaps = require('../controllers/index');
    googlemaps.getDistanceMatrix(req, res);
});

router.get('/get_reverseGeo', function (req, res) {
    const googlemaps = require('../controllers/index');
    googlemaps.getReverseGeo(req, res);
});

module.exports = router;
