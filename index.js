const express = require('express');
const bodyParser = require('body-parser');
const { addUser, getUsers, getUsernames, getUserSummary } = require('./userController');
const createUserTable = require('./schema');

const app = express();
const port = 3000;

app.use(bodyParser.json());

// Create table on startup
createUserTable();

app.post('/users', addUser);
app.get('/users', getUsers);
app.get('/users/names', getUsernames);
app.get('/users/summary', getUserSummary);

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
