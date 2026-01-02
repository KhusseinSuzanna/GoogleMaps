const logger = require('../../core/logger');
const config = require('config');
const request = require('request');

class GoogleMaps {
    getDirections = async function (req, res) {
        const proxiedRequest = request.defaults({ strictSSL: false });
        const options = {
            url: 'https://routes.googleapis.com/directions/v2:computeRoutes',
            method: 'POST',
            headers: {
                'X-Goog-Api-Key': config.get('APIKey'),
                'X-Goog-FieldMask': 'routes.legs.distanceMeters'
            },
            json: true,
            body: req.body
        };
        proxiedRequest.post(options, async function (err, resp, body) {
            if (err) {
                logger.dev_log('error in getDirections: ' + err.message);
                logger.log.error('error in getDirections: ' + err.message);
            } else {
                try {
                    res.json(body);
                } catch (e) {
                    logger.dev_log(body);
                    logger.dev_log(e.message);
                }
            }
        });
    }

    getDistanceMatrix = async function (req, res) {
        const proxiedRequest = request.defaults({ strictSSL: false });
        const options = {
            url: 'https://routes.googleapis.com/distanceMatrix/v2:computeRouteMatrix',
            method: 'POST',
            headers: {
                'X-Goog-Api-Key': config.get('APIKey'),
                'X-Goog-FieldMask': 'distanceMeters'
            },
            json: true,
            body: req.body
        };
        proxiedRequest.post(options, async function (err, resp, body) {
            if (err) {
                logger.dev_log('error in getDistanceMatrix: ' + err.message);
                logger.log.error('error getDistanceMatrix: ' + err.message);
            } else {
                try {
                    res.json(body);
                } catch (e) {
                    logger.dev_log(body);
                    logger.dev_log(e.message);
                }
            }
        });
    }

    getReverseGeo = async function (req, res) {
        const params = new URL(req.url, 'http://localhost:3016/').searchParams;
        const lat = params.get('lat');
        const lng = params.get('lng');
        const language = params.get('language');
        const proxiedRequest = request.defaults({ strictSSL: false });
        const options = {
            url: `https://maps.googleapis.com/maps/api/geocode/xml?latlng=${lat},${lng}&key=${config.get('APIKey')}&language=${language}`,
            method: 'GET'
        };
        proxiedRequest.get(options, async function (err, resp, body) {
            if (err) {
                logger.dev_log('error in getReverseGeo: ' + err.message);
                logger.log.error('error in getReverseGeo: ' + err.message);
            } else {
                try {
                    res.set('Content-Type', 'text/xml');
                    res.send(body);
                } catch (e) {
                    logger.dev_log(body);
                    logger.dev_log(e.message);
                }
            }
        });
    }
};

const googlemaps = new GoogleMaps();

module.exports = googlemaps;
