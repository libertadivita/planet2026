var mongoose = require("mongoose");
mongoose.connect("mongodb://localhost/planet");

var User = require("./models/user.js").User;

var first_user = new User({
  username: "Vasya",
  password: "qwerty" // Пароль автоматически зашифруется!
});

first_user.save().then(() => console.log("Пользователь создан"));