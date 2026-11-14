var express = require('express');
var router = express.Router();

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

  console.log("Получено от формы:");
  console.log("Имя:", username);
  console.log("Пароль:", password);

  // Отправим ответ, чтобы проверить, что данные доходят
  res.send("<h1>Данные получены! Пользователь: " + username + "</h1>");
});

module.exports = router;