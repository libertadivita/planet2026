var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var crypto = require('crypto'); // Подключаем встроенный модуль для шифрования

var userSchema = new Schema({
  username: {
    type: String,
    unique: true,
    required: true,
    minlength: [3, 'Имя должно быть не короче 3 символов']
  },
  hashedPassword: {
    type: String,
    required: true
  },
  salt: {
    type: String,
    required: true
  },
  created: {
    type: Date,
    default: Date.now
  }
});

// Метод для шифрования пароля
userSchema.methods.encryptPassword = function(password) {
  return crypto.createHmac('sha1', this.salt).update(password).digest('hex');
};

// Виртуальное поле для пароля (при установке пароль шифруется)
userSchema.virtual('password')
  .set(function(password) {
    this._plainPassword = password;
    this.salt = Math.random() + '';
    this.hashedPassword = this.encryptPassword(password);
  })
  .get(function() { return this._plainPassword; });

// Метод для проверки пароля
userSchema.methods.checkPassword = function(password) {
  return this.encryptPassword(password) === this.hashedPassword;
};

var User = mongoose.model('User', userSchema);
module.exports.User = User;