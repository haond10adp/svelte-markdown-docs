import type { LayoutServerLoad } from './$types';
import { getContentStructureFromFS } from '$lib/content-server.js';

export const load: LayoutServerLoad = async () => {
  const contentStructure = await getContentStructureFromFS();

  // Find the first page in the first section
  let firstPageUrl = '/';
  if (contentStructure.length > 0 && contentStructure[0].items.length > 0) {
    const firstSection = contentStructure[0];
    const firstPage = firstSection.items[0];
    firstPageUrl = `/${firstSection.slug}/${firstPage.slug}`;
  }

  return {
    contentStructure,
    firstPageUrl,
  };
};
