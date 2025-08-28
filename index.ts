import express from 'express';
import { addUser, getUsers, getUsernames, getUserSummary, updateUser } from './userController';
import createUserTable from './schema';

const app = express();
const port = 3000;

app.use(express.json());

// Create table on startup
createUserTable();

app.post('/users', addUser);
app.get('/users', getUsers);
app.get('/users/names', getUsernames);
app.get('/users/summary', getUserSummary);
app.put('/users/:id', updateUser);


app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
