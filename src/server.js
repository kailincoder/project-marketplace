require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const session = require('express-session');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3000;

function getSupabaseProjectUrl() {
  const rawUrl = process.env.SUPABASE_URL;

  if (!rawUrl) {
    throw new Error('SUPABASE_URL is required');
  }

  return rawUrl;
}

const supabase = createClient(
  getSupabaseProjectUrl(),
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

function requireAuth(req, res, next) {
  if (req.session.userId) {
    return next();
  }

  return res.status(401).json({ error: 'Authentication required' });
}

app.use(cors());
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, secure: false }
}));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.get('/api/auth/me', async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { data: user, error } = await supabase
    .from('users')
    .select('id, username')
    .eq('id', req.session.userId)
    .single();

  if (error || !user) {
    return res.status(401).json({ error: 'User not found' });
  }

  return res.json({ id: user.id, username: user.username });
});

app.post('/api/auth/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  const { data: existingUser } = await supabase
    .from('users')
    .select('id')
    .ilike('username', username)
    .maybeSingle();

  if (existingUser) {
    return res.status(400).json({ error: 'Username already exists' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const { data: user, error } = await supabase
    .from('users')
    .insert([{ username, password_hash: passwordHash }])
    .select('id, username')
    .single();

  console.log('Insert Result:', { user, error});

  if (error) { 
    console.error('Supabase insert error:' , error);
    return res.status(500).json({
      error: error.message,
      details: error.details,
      code: error.code
    })
  }

  req.session.userId = user.id;
  return res.status(201).json({ id: user.id, username: user.username });
});

app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  const { data: user, error } = await supabase
    .from('users')
    .select('id, username, password_hash')
    .ilike('username', username)
    .maybeSingle();

  if (error || !user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const isValid = await bcrypt.compare(password, user.password_hash);
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  req.session.userId = user.id;
  return res.json({ id: user.id, username: user.username });
});

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ message: 'Logged out' });
  });
});

app.get('/api/projects', async (req, res) => {
  const { data: projects, error } = await supabase
    .from('projects')
    .select('*')
    .order('id', { ascending: false });

  if (error) {
    return res.status(500).json({ error: 'Failed to load projects' });
  }

  return res.json(projects || []);
});

app.post('/api/projects', requireAuth, async (req, res) => {
  const { name, description } = req.body;

  if (!name || !description) {
    return res.status(400).json({ error: 'Project name and description are required' });
  }

  const { data: project, error } = await supabase
    .from('projects')
    .insert([{ name, description, owner_id: req.session.userId }])
    .select('*')
    .single();

  if (error || !project) {
    return res.status(500).json({ error: 'Failed to save project' });
  }

  return res.status(201).json(project);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
