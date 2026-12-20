import type { APIContext } from 'astro';
import { updatesFeed } from '../../lib/rss';

export const GET = (context: APIContext) => updatesFeed('en', context.site!);
