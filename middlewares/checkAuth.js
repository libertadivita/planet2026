module.exports = function(req, res, next) {
  if (!req.session.user_id) {
    // Если пользователь не авторизован, перенаправляем на главную
    res.redirect("/");
  } else {
    // Если авторизован, пропускаем дальше
    next();
  }
}