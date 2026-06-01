var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require("cors");
const { createHandler } = require('graphql-http/lib/use/express');

const schema = require('./graphql/schemas/schema');
const root = require('./graphql/resolvers/resolver');
var graphiqlRouter = require('./routes/graphiql');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public'), { index: false })); //{ index: false } es necesario para que Express no redirija a la página por defecto
app.use(cors());

app.use('/', graphiqlRouter);

app.all('/graphql', createHandler({
    schema: schema,
    rootValue: root
}));

module.exports = app;
