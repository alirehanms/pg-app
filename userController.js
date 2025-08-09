const pool = require('./db');

const addUser = async (req, res) => {
  const { username, email } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO users (username, email) VALUES ($1, $2) RETURNING *',
      [username, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error adding user:', err);
    res.status(500).json({ error: 'Failed to add user' });
  }
};

const getUsers = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

const getUsernames = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM get_usernames()');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Error fetching usernames:', err);
    res.status(500).json({ error: 'Failed to fetch usernames' });
  }
};

const getUserSummary = async (req, res) => {
  try {
    const result = await pool.query('SELECT get_user_summary()');
    res.status(200).json(result.rows[0].get_user_summary);
  } catch (err) {
    console.error('Error fetching user summary:', err);
    res.status(500).json({ error: 'Failed to fetch user summary' });
  }
};

module.exports = { addUser, getUsers, getUsernames, getUserSummary };
