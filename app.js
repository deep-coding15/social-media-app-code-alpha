var path = require('path');
var logger = require('morgan');
var express = require('express');
var createError = require('http-errors');
var cookieParser = require('cookie-parser');

var connectDB = require('./config/database');

// ajout : session + passport
const flash = require("connect-flash")
const session = require('express-session');
const MongoStore = require('connect-mongo');
//const passport = require('passport');
const passport = require('./middleware/passport-config'); // configure strategies

var authRouter = require('./routes/authRoutes');
var indexRouter = require('./routes/index');
var postRouter = require('./routes/postRoutes');
var userRouter = require('./routes/userRoutes');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json()); // Middleware pour parser le JSON
//app.use(express.urlencoded({ extended: false }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('public'));
app.use(express.static(path.join(__dirname, 'public')));


// initialize sessions (must be before passport.session())
// ---------------------------------------
// 1. SESSION (obligatoirement avant flash/passport)
// ---------------------------------------
app.use(session({
  secret: process.env.SESSION_SECRET || 'codealpha_secret_key',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: 'mongodb+srv://user1:fPQB5O1dzhXyySwJ@internships.y8f7os1.mongodb.net/social-media-code-alpha?appName=internships',
    ttl: 14 * 24 * 60 * 60, // Durée de vie de la session (14 jours)
    autoRemove: 'native'
  }),
  cookie: { secure: false } // en dev ; en prod passez secure: true si HTTPS
}));

// ---------------------------------------
// 2. FLASH MESSAGES
// ---------------------------------------
app.use(flash());

// ---------------------------------------
// 3. PASSPORT
// ---------------------------------------
// initialize passport
app.use(passport.initialize());
app.use(passport.session());

// ---------------------------------------
// 4. VARIABLES GLOBALES POUR LES VUES EJS
// ---------------------------------------
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.user = req.user;
  res.locals.session = req.session;
  next();
});

connectDB(); // Connexion à MongoDB Atlas
app.use((req, res, next) => {
  //console.log('SESSION?', req.session);
  next();
});

app.get("/test", (req, res) => {
  req.flash("success", "Flash fonctionne !");
  res.redirect("/auth/login");
});

app.use('/', indexRouter);
app.use('/auth', authRouter);
app.use('/posts', postRouter);
//app.use('/user', userRouter);
app.use('/users', userRouter);

app.use((req, res, next) => {
  /* console.log('SESSION:', req.session);
  console.log('USER:', req.user); */
  next();
});

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
