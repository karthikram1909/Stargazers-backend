require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Star = require('./models/Star');
const Planet = require('./models/Planet');
const Constellation = require('./models/Constellation');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err));

// --- Routes ---

// Stars
app.get('/api/stars', async (req, res) => {
    try {
        const stars = await Star.find();
        res.json(stars);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/stars', async (req, res) => {
    try {
        const star = new Star(req.body);
        await star.save();
        res.status(201).json(star);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put('/api/stars/:id', async (req, res) => {
    try {
        const star = await Star.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(star);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete('/api/stars/:id', async (req, res) => {
    try {
        await Star.findByIdAndDelete(req.params.id);
        res.json({ message: 'Star deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Planets
app.get('/api/planets', async (req, res) => {
    try {
        const planets = await Planet.find();
        res.json(planets);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/planets', async (req, res) => {
    try {
        const planet = new Planet(req.body);
        await planet.save();
        res.status(201).json(planet);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put('/api/planets/:id', async (req, res) => {
    try {
        const planet = await Planet.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(planet);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete('/api/planets/:id', async (req, res) => {
    try {
        await Planet.findByIdAndDelete(req.params.id);
        res.json({ message: 'Planet deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Constellations
app.get('/api/constellations', async (req, res) => {
    try {
        const constellations = await Constellation.find();
        res.json(constellations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/constellations', async (req, res) => {
    try {
        const constellation = new Constellation(req.body);
        await constellation.save();
        res.status(201).json(constellation);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put('/api/constellations/:id', async (req, res) => {
    try {
        const constellation = await Constellation.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(constellation);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete('/api/constellations/:id', async (req, res) => {
    try {
        await Constellation.findByIdAndDelete(req.params.id);
        res.json({ message: 'Constellation deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
