var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var mongoose = require('mongoose');
mongoose.connect('mongodb://localhost/planet');
const { MongoStore } = require('connect-mongo');


var session = require("express-session");

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var planetsRouter = require('./routes/planets');

var app = express();

// view engine setup
app.engine('ejs', require('ejs-locals'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: "super-secret-planet-key-8f9a2b", 
  cookie: { maxAge: 24 * 60 * 60 * 1000 }, 
  proxy: true,
  resave: true,
  saveUninitialized: true,
  store: MongoStore.create
  ({ 
    mongoUrl: 'mongodb://localhost/planet' 
  })
}));

app.use(function(req, res, next) {
  req.session.counter = req.session.counter + 1 || 1;
  next();
});

app.use(require("./middlewares/createMenu.js"));
app.use(require("./middlewares/createUser.js"));

app.use('/', indexRouter);
app.use('/users', usersRouter);

app.use('/planets', planetsRouter);

// 1. Ловим ошибку 404 (Страница не найдена)
app.use(function(req, res, next) {
  next(createError(404));
});

// 2. Обработчик всех остальных ошибок
app.use(function(err, req, res, next) {
  // Устанавливаем статус (404, 500 и т.д.)
  var status = err.status || 500;
  
  // В режиме разработки передаем стек ошибки для отладки
  var errorDetails = req.app.get('env') === 'development' ? err : { status: status, stack: '' };

  // Рендерим наш шаблон error.ejs
  res.status(status).render('error', {
    title: 'Ошибка ' + status,
    message: err.message,
    error: errorDetails
  });
});

module.exports = app;
