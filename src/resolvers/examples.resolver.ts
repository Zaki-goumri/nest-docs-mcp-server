import { Resolver, Tool } from '@nestjs-mcp/server';
import { Injectable } from '@nestjs/common';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { ScraperService } from '../services/scraper.service';
import { z } from 'zod';

@Injectable()
@Resolver()
export class ExamplesResolver {
  constructor(private readonly scraperService: ScraperService) {}

  @Tool({
    name: 'get_examples',
    description: 'Get code examples for a specific topic',
    paramsSchema: {
      topic: z.string().describe('Topic to get examples for'),
    },
  })
  async getExamples(args: { topic: string }): Promise<CallToolResult> {
    const { topic } = args;
    const baseUrl = 'https://docs.nestjs.com/';
    const searchUrl = `${baseUrl}search?q=${topic}`;

    try {
      const searchHtml = await this.scraperService.fetchHtml(searchUrl);
      const $search = this.scraperService.parseHtml(searchHtml);

      const relevantPageLinks: string[] = [];
      $search('a').each((i, el) => {
        const href = $search(el).attr('href');
        const text = $search(el).text();
        if (
          href &&
          text.toLowerCase().includes(topic.toLowerCase()) &&
          href.startsWith('/')
        ) {
          relevantPageLinks.push(href);
        }
      });

      const uniquePageLinks = [...new Set(relevantPageLinks)];

      const examples: string[] = [];
      for (const link of uniquePageLinks.slice(0, 3)) {
        const fullDocUrl = `${baseUrl}${link}`;
        const docHtml = await this.scraperService.fetchHtml(fullDocUrl);
        const $doc = this.scraperService.parseHtml(docHtml);

        $doc('pre code').each((i, el) => {
          const code = $doc(el).text();
          if (code.trim().length > 0) {
            examples.push(`--- Example from ${fullDocUrl} ---\n${code}\n---`);
          }
        });

        $doc('p').each((i, el) => {
          const text = $doc(el).text();
          if (
            text.toLowerCase().includes(topic.toLowerCase()) &&
            text.length > 50
          ) {
            examples.push(
              `--- Explanation from ${fullDocUrl} ---\n${text.trim()}\n---`,
            );
          }
        });
      }

      if (examples.length > 0) {
        return {
          content: examples
            .slice(0, 5)
            .map((ex) => ({ type: 'text', text: ex })),
        };
      } else {
        return {
          content: [
            {
              type: 'text',
              text: `No code examples found for topic: ${topic}.`,
            },
          ],
        };
      }
    } catch (error) {
      console.error(
        `Error fetching examples for topic ${topic}:`,
        error.message,
      );
      return {
        content: [
          {
            type: 'text',
            text: `Failed to retrieve examples for topic: ${topic}. Error: ${error.message}`,
          },
        ],
      };
    }
  }
}
