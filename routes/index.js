var express = require('express');
var router = express.Router();

var User = require('../models/user').User;

/* GET home page. */
router.get('/', function(req, res, next) {
  req.session.Planet_Cookie = "Hello_Planet";
  res.render('index', { title: 'Planet', counter: req.session.counter});
});

router.get('/logreg', function(req, res, next) {
  res.render('logreg', { title: 'Вход', error: null });
});

/* POST login/registration page. */
router.post('/logreg', async function(req, res, next) {
  var username = req.body.username;
  var password = req.body.password;

  // Ищем пользователя по имени
  var users = await User.find({ username: username });

  if (!users.length) {
    // Пользователь НЕ найден -> создаем нового
    var user = new User({ username: username, password: password });
    await user.save();
    
    // Записываем ID пользователя в сессию
    req.session.user_id = user._id;
    
    // Перенаправляем на главную
    res.redirect('/');
  } else {
    // Пользователь найден -> проверяем пароль
    var foundUser = users[0];
    
    if (foundUser.checkPassword(password)) {
      // Пароль верный -> записываем ID в сессию
      req.session.user_id = foundUser._id;
      res.redirect('/');
    } else {
      // Пароль неверный -> возвращаем на страницу входа
      res.render('logreg', { title: 'Вход', error: 'Пароль неверный' });
    }
  }
});

/* POST logout. */
router.post('/logout', function(req, res, next) {
  req.session.destroy(); // Уничтожаем сессию
  res.locals.user = null; // Сбрасываем глобальную переменную
  res.redirect('/'); // Перекидываем на главную
});

module.exports = router;