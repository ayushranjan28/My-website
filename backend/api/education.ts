import type { VercelRequest, VercelResponse } from '@vercel/node';
import { education } from '../src/data.js';

export default function handler(_req: VercelRequest, res: VercelResponse) {
  res.status(200).json(education);
}

