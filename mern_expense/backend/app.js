var createError = require('http-errors');
var express = require('express');
var path = require('path');
const cors = require('cors');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var app = express();
app.use(express.json());
app.use(cors());

const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const indexRouter = require('./index');  
app.use('/', indexRouter);

const expenseRoutes = require('./routes/expenseRoutes');
app.use('/api/routes/expense', expenseRoutes);

const categoryRoutes = require('./routes/categoryRoutes');
app.use('/api/routes/category', categoryRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
