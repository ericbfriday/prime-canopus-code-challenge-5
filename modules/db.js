// DO NOT MODIFY
var mongoose = require('mongoose');

// connect to the mongodb
var mongoURI = "mongodb://localhost:27017/heroDatabase"; // heroDatabase is the db name
var MongoDB = mongoose.connection;

MongoDB.on('error', function (err) {
  console.log('mongodb connection error:', err);
});

MongoDB.once('open', function () {
  console.log('mongodb connection open!');
});

mongoose.connect(mongoURI).catch(function () {
  // already logged by the 'error' listener above
});

module.exports = MongoDB;
