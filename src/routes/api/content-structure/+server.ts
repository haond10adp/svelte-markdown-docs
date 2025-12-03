import { json } from '@sveltejs/kit';
import { getContentStructureFromFS } from '$lib/content-server.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = async () => {
  try {
    const structure = await getContentStructureFromFS();
    return json(structure);
  } catch (error) {
    console.error('Error fetching content structure:', error);
    return json([], { status: 500 });
  }
};
