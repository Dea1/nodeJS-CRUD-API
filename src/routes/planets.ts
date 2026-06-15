import express from 'express';
import { Planet } from '../models/planet';


const router = express.Router();

// Create
router.post('/', async (req, res) => {
  try {
    const { name, population, terrains, climates } = req.body;
    if (!name) return res.status(400).json({ error: 'name is required' });
    const planet = await Planet.create({ name, population: population ?? null, terrains: terrains ?? null, climates: climates ?? null });
    
    return res.status(201).json(planet);
  } catch (err: any) {
    if (err?.name === 'SequelizeUniqueConstraintError') return res.status(409).json({ error: 'planet already exists' });
    
    return res.status(500).json({ error: 'internal_error' });
  }
});

// Read list with simple pagination
router.get('/', async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 25, 100);
    const offset = Number(req.query.offset) || 0;
    const planets = await Planet.findAll({ limit, offset, order: [['id', 'ASC']] });
    
    return res.json(planets);
  } catch (err) {
    
    return res.status(500).json({ error: 'internal_error' });
  }
});

// Read single
router.get('/:id', async (req, res) => {
  try {
    const p = await Planet.findByPk(Number(req.params.id));
    if (!p) return res.status(404).json({ error: 'not_found' });
    
    return res.json(p);
  } catch (err) {
    
    return res.status(500).json({ error: 'internal_error' });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const p = await Planet.findByPk(Number(req.params.id));
    if (!p) return res.status(404).json({ error: 'not_found' });

    const { name, population, terrains, climates } = req.body;
    if (!name) return res.status(400).json({ error: 'name is required' });

    await p.update({ name, population: population ?? null, terrains: terrains ?? null, climates: climates ?? null });

    return res.json(p);
  } catch (err: any) {
    if (err?.name === 'SequelizeUniqueConstraintError') return res.status(409).json({ error: 'planet already exists' });

    return res.status(500).json({ error: 'internal_error' });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const p = await Planet.findByPk(Number(req.params.id));
    if (!p) return res.status(404).json({ error: 'not_found' });

    await p.destroy();

    return res.status(204).send();
  } catch (err) {
    
    return res.status(500).json({ error: 'internal_error' });
  }
});

export default router;
