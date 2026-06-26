import { Request, Response } from 'express';
import { AIService } from '../services/ai.service';

export const generateRoadmap = async (req: Request, res: Response) => {
  try {
    const { goal } = req.body;
    if (!goal) {
      return res.status(400).json({ error: 'Goal is required' });
    }

    const roadmap = await AIService.generateRoadmap(goal);
    res.json(roadmap);
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate roadmap' });
  }
};
