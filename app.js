/** @format */

// var createError = require('http-errors');
// var express = require('express');
// var path = require('path');
// var cookieParser = require('cookie-parser');
// var logger = require('morgan');

// var indexRouter = require('./routes/index');
// var usersRouter = require('./routes/users');

// var app = express();

// // view engine setup
// app.set('views', path.join(__dirname, 'views'));
// app.set('view engine', 'pug');

// app.use(logger('dev'));
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));
// app.use(cookieParser());
// app.use(express.static(path.join(__dirname, 'public')));

// app.use('/', indexRouter);
// app.use('/users', usersRouter);

// // catch 404 and forward to error handler
// app.use(function(req, res, next) {
//   next(createError(404));
// });

// // error handler
// app.use(function(err, req, res, next) {
//   // set locals, only providing error in development
//   res.locals.message = err.message;
//   res.locals.error = req.app.get('env') === 'development' ? err : {};

//   // render the error page
//   res.status(err.status || 500);
//   res.render('error');
// });

// module.exports = app;

// const express = require("express");
// const app = express();

// app.use("/home", function (req, res) {
//   res.send("Home Page");
// })
// .get("/about", function(req, res) {
//   res.send({title: "about"});
// })

// app.listen(3000);

const express = require("express");
const path = require("path");
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");
// app.set("views", "./views");

const checker = function (req, res, next) {
  
  let date = new Date();
  let working_days = date.getDay();
  let working_hours = date.getHours();
  const OPEN_HOUR = 9;
  const CLOSED_HOUR = 17;

  if (
    working_days >= 1 &&
    working_days <= 5 &&
    working_hours <= CLOSED_HOUR &&
    working_hours >= OPEN_HOUR
  ) {
    next();
  } else {
    res.render("closed");
  }
};

app.use(express.static(path.join(__dirname, "public")));
app.use(checker);

app
  .get("/", (req, res) => {
    res.render("home");
  })
  .get("/home", (req, res) => {
    res.render("home");
  })
  .get("/services", (req, res) => {
    res.render("services");
  })
  .get("/contact", (req, res) => {
    res.render("contact");
  });

app.listen(8081, () => {
  console.log("Server is running on http://localhost:8081");
});
