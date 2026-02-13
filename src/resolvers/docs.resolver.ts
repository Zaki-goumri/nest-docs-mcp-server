import { Resolver, Tool } from '@nestjs-mcp/server';
import { Injectable } from '@nestjs/common';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { ScraperService } from '../services/scraper.service';
import { ParserService } from '../services/parser.service';
import { z } from 'zod';

@Injectable()
@Resolver()
export class DocsResolver {
  constructor(
    private readonly scraperService: ScraperService,
    private readonly parserService: ParserService,
  ) {}

  @Tool({
    name: 'search_docs',
    description: 'Search NestJS documentation for specific content',
    paramsSchema: {
      query: z.string().describe('Search query term'),
      section: z.string().optional().describe('Specific section to search in'),
    },
  })
  async searchDocs(args: {
    query: string;
    section?: string;
  }): Promise<CallToolResult> {
    const { query, section } = args;

    // Search in GitHub docs repository
    try {
      const searchUrl = `https://api.github.com/search/code?q=${encodeURIComponent(query)}+repo:nestjs/docs.nestjs.com+in:file+extension:md${section ? `+path:${section}` : ''}`;
      const response = await this.scraperService.fetchHtml(searchUrl);
      const data = JSON.parse(response);

      if (!data.items || data.items.length === 0) {
        return {
          content: [{ type: 'text', text: 'No results found.' }],
        };
      }

      const results = data.items.slice(0, 5).map((item: any) => ({
        type: 'text' as const,
        text: `📄 ${item.name}\n🔗 https://docs.nestjs.com/${item.path.replace('content/', '').replace('.md', '')}\n📁 Path: ${item.path}`,
      }));

      return { content: results };
    } catch (error) {
      console.error('Error searching docs:', error.message);
      return {
        content: [
          {
            type: 'text',
            text: `Error searching documentation: ${error.message}`,
          },
        ],
      };
    }
  }

  @Tool({
    name: 'get_doc_page',
    description: 'Retrieve full content of a specific documentation page',
    paramsSchema: {
      path: z.string().describe('Documentation page path'),
    },
  })
  async getDocPage(args: { path: string }): Promise<CallToolResult> {
    const { path } = args;
    try {
      // Fetch markdown directly from GitHub
      const markdown = await this.scraperService.fetchMarkdownFromGitHub(path);

      return {
        content: [
          {
            type: 'text',
            text: `# ${path}\n\n${markdown}`,
          },
        ],
      };
    } catch (error) {
      console.error(`Error fetching doc page ${path}:`, error.message);
      return {
        content: [
          {
            type: 'text',
            text: `Failed to retrieve documentation page for path: ${path}. Error: ${error.message}`,
          },
        ],
      };
    }
  }
}
