import { Request, Response } from 'express';
import pool from './db';

export const addUser = async (req: Request, res: Response) => {
  const { username, email } = req.body;

  if (!username || !email) {
    return res.status(400).json({ error: 'Username and email are required' });
  }

  try {
    const existingUser = await pool.query(
      'SELECT * FROM users WHERE username = $1 AND email = $2',
      [username, email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({ error: 'User with the same username and email already exists' });
    }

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



export const getUsers = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

export const getUsernames = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM get_usernames()');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Error fetching usernames:', err);
    res.status(500).json({ error: 'Failed to fetch usernames' });
  }
};

export const getUserSummary = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT get_user_summary()');
    res.status(200).json(result.rows[0].get_user_summary);
  } catch (err) {
    console.error('Error fetching user summary:', err);
    res.status(500).json({ error: 'Failed to fetch user summary' });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  const userId = req.params.id; 
  const { username, email } = req.body;

  if (!username && !email) {
    return res.status(400).json({ error: 'At least one of username or email must be provided for update' });
  }

  try {
    const existingUser = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);
    if (existingUser.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    const updatedUser = await pool.query(
      `UPDATE users 
       SET username = COALESCE($1, username), 
           email = COALESCE($2, email)
       WHERE id = $3
       RETURNING *`,
      [username, email, userId]
    );

    // res.status(200).json(updatedUser.rows[0]);
    res.status(200).json({
  message: 'User updated successfully',
  user: updatedUser.rows[0]
});

  } catch (err) {
    console.error('Error updating user:', err);
    res.status(500).json({ error: 'Failed to update user' });
  }
};
