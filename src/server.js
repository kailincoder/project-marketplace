require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

const projects = [
  {
    id: 1,
    name: 'Open Source Task Board',
    description: 'A collaborative board for managing project ideas and team tasks.'
  },
  {
    id: 2,
    name: 'Community Learning Hub',
    description: 'A platform for sharing tutorials, resources, and learnings.'
  }
];

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.get('/api/projects', (req, res) => {
  res.json(projects);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
