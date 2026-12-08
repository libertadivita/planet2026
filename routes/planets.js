var express = require('express');
var router = express.Router();
var createError = require('http-errors');

var checkAuth = require("../middlewares/checkAuth.js");

// Подключаем модель Planet
var Planet = require('../models/planet').Planet;

/* Страница планеты */
router.get("/:nick", checkAuth, async function(req, res, next) {
  var planets = await Planet.find({ nick: req.params.nick });
  if (!planets.length) return next(createError(404, "Нет такой планеты"));
  
  var planet = planets[0];
  
  res.render('planet', {
    title: planet.title,
    picture: planet.avatar,
    desc: planet.desc,
    diameter: planet.diameter,
    distance: planet.distance,
    moons: planet.moons,
    temperature: planet.temperature,
    rotationPeriod: planet.rotationPeriod,
    axialTilt: planet.axialTilt
  });
});

module.exports = router;