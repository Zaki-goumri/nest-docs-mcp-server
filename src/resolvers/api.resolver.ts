import { Resolver, Tool } from '@nestjs-mcp/server';
import { Injectable } from '@nestjs/common';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { ScraperService } from '../services/scraper.service';
import { z } from 'zod';

@Injectable()
@Resolver()
export class ApiResolver {
  constructor(private readonly scraperService: ScraperService) {}

  @Tool({
    name: 'search_api_reference',
    description: 'Search for NestJS decorators or classes in API reference',
    paramsSchema: {
      decoratorOrClass: z
        .string()
        .describe('Decorator or class name to search for'),
    },
  })
  async searchApiReference(args: {
    decoratorOrClass: string;
  }): Promise<CallToolResult> {
    const { decoratorOrClass } = args;
    const baseUrl = 'https://docs.nestjs.com/';
    const html = await this.scraperService.fetchHtml(baseUrl);
    const $ = this.scraperService.parseHtml(html);

    const results: { title: string; url: string }[] = [];
    $('h1, h2, h3, a').each((i, el) => {
      const text = $(el).text();
      const href = $(el).attr('href');
      const normalizedInput = decoratorOrClass.toLowerCase().replace('@', '');

      if (text.toLowerCase().includes(normalizedInput) && href) {
        const fullUrl = href.startsWith('http') ? href : `${baseUrl}${href}`;
        results.push({ title: text.trim(), url: fullUrl });
      }
    });

    const uniqueResults = Array.from(
      new Set(results.map((r) => JSON.stringify(r))),
    ).map((s) => JSON.parse(s));

    const limitedResults = uniqueResults.slice(0, 5).map((r) => ({
      type: 'text' as const,
      text: `Title: ${r.title}\nURL: ${r.url}`,
    }));

    return {
      content:
        limitedResults.length > 0
          ? limitedResults
          : [
              {
                type: 'text',
                text: `No API reference found for "${decoratorOrClass}".`,
              },
            ],
    };
  }
}
