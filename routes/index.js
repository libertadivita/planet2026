var express = require('express');
var router = express.Router();

var User = require('../models/user').User;
var Planet = require('../models/planet').Planet;

const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  handler: function (req, res, next) {
    res.status(429).render('error', {
      title: 'Доступ ограничен',
      message: 'Вы превысили лимит попыток входа. Подождите 15 минут и попробуйте снова.',
      error: { status: 429, stack: '' } 
    });
  }
});

/* GET home page. */
router.get('/', async function(req, res, next) {
  if (!req.session.user_id) return res.redirect('/logreg');
  
  var allPlanets = await Planet.find({});
  
  res.render('index', { 
    title: 'Planet', 
    counter: req.session.counter,
    planets: allPlanets 
  });
});

/* GET login/registration page. */
router.get('/logreg', function(req, res, next) {
  res.render('logreg', { title: 'Вход', error: null });
});

/* GET search */
router.get('/search', async function(req, res, next) {
  if (!req.session.user_id) return res.redirect('/logreg');

  var query = req.query.q || ''; // Защита, если поле поиска пустое

  var safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); 

  var results = await Planet.find({ title: { $regex: safeQuery, $options: 'i' } });
  
  res.render('index', { 
    title: 'Результаты поиска', 
    counter: req.session.counter,
    planets: results, 
    searchQuery: query 
  });
});

/* POST login/registration page. */
router.post('/logreg', limiter, async function(req, res, next) {
  var username = String(req.body.username);
  var password = String(req.body.password);

  var users = await User.find({ username: username });

  if (!users.length) {
    var user = new User({ username: username, password: password });
    await user.save();
    req.session.user_id = user._id;
    res.redirect('/');
  } else {
    var foundUser = users[0];
    if (foundUser.checkPassword(password)) {
      req.session.user_id = foundUser._id;
      res.redirect('/');
    } else {
      res.render('logreg', { title: 'Вход', error: 'Пароль неверный' });
    }
  }
});

/* POST logout. */
router.post('/logout', function(req, res, next) {
  req.session.destroy();
  res.locals.user = null;
  res.redirect('/');
});

module.exports = router;