var User = require("../models/user").User;

module.exports = async function(req, res, next) {
  res.locals.user = null; // По умолчанию пользователя нет

  // Если в сессии есть ID пользователя (он вошел в систему)
  if (req.session.user_id) {
    // Ищем его в базе по ID
    var user = await User.findById(req.session.user_id);
    if (user) {
    res.locals.user = { 
      _id: user._id, 
      username: user.username 
    }; // Передаем только имя и ID
  }
  }
  
  next(); // Передаем управление дальше
}