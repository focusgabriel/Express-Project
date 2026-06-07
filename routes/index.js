/** @format */

// const express = require("express");
// const app = express();
// const port = 4000;

// app.get("/name/:user_name", function (req, res) {
//   res.status(200);
//   res.set("Content-type", "text/html");
//   res.send(
//     "<html><body>" +
//       "<h1>Hello " +
//       req.params.user_name +
//       "</h1>" +
//       "</body></html>",
//   );
// });

// app.get("*", function (req, res) {
//   res.end("Running Express on the browser server");
// });

/* const express = require('express');
const router = express.Router();

router.route('/post/:slug')
  .get((req, res) => res.send('Read post'))
  .put((req, res) => res.send('Update post'));
  res.status = 200;
  res.set("Content-Type", "text/html");
  res.send(
    "<html><body>" + 
    "<h1>" +
    req.params.user_name +
    "<h1>" +
    "</body></html>",
  );

app.listen(port, function () {
  console.log("Server running at http://localhost:%s", port);
});

//  GET method route
//  app.get('/', function (req, res) {
//    res.send('GET request to the homepage');
//  })

//  // POST method route
//  app.post('/', function (req, res) {
//    res.send('POST request to the homepage');
//  })

// const express = require('express');
// const router = express.Router();

// // post page route.
// router.route('/post/:slug')
//   .all(function(req, res, next) {
//       // runs each time
//       // we can fetch the post by id from the database
//    })
//   .get(function(req, res, next) {
//       //render post
//    })
//    .put(function(req, res, next) {
//       //update post
//    })
//    .post(function(req, res, next) {
//       //create new comment
//    })
//    .del(function(req, res, next) {
//      //remove post
//    });

// module.exports = router */

// writing middleware
/* const express = require("express");
const app = express();

const port = 4000;

//Simple request time logger
const myLogger = function (req, res, next) {
  console.log("A new request received at " + Date.now());
  next();
};

app.use(myLogger);

app.get("/", function (req, res) {
  res.send("World Wide Web...");
});

app.listen(port); */

// middleware to track a routed page
/* const express = require("express");
const app = express();

//Middleware function to log request protocol
app.use("/next", function (req, res, next) {
  console.log("A request for things received at " + Date.now());
  next();
});

// Route handler that sends the response
app.get("/things", function (req, res) {
  res.send("Things");
});

app.get("/next", function (req, res) {
  res.send("Next Page");
});

app.listen(3000); */

// Error handling middleware
/* app.use(function (err, req, res, next) {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

app.get("/", (req, res, next) => {
  next(new Error("I am passing you an error!"));
});

app.listen(3000); */


// app.set('view engine', 'pug');
// app.set('views','./views');

// app.get("/", (req, res) => {
//   res.render('index', )
// })

