import { Resolver, Tool } from '@nestjs-mcp/server';
import { Injectable } from '@nestjs/common';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { ScraperService } from '../services/scraper.service';
import { ParserService } from '../services/parser.service';
import { z } from 'zod';

@Injectable()
@Resolver()
export class BestPracticesResolver {
  constructor(
    private readonly scraperService: ScraperService,
    private readonly parserService: ParserService,
  ) {}

  @Tool({
    name: 'compare_patterns',
    description: 'Compare two NestJS patterns or concepts',
    paramsSchema: {
      patternType: z
        .string()
        .describe('Two patterns separated by "vs" or "versus"'),
    },
  })
  async comparePatterns(args: { patternType: string }): Promise<CallToolResult> {
    const { patternType } = args;
    const patterns = patternType.split(/ vs | versus /i).map((p) => p.trim());
    if (patterns.length !== 2) {
      return {
        content: [
          {
            type: 'text',
            text: 'Please provide exactly two patterns to compare, separated by "vs" or "versus".',
          },
        ],
      };
    }

    const [pattern1, pattern2] = patterns;
    const baseUrl = 'https://docs.nestjs.com/';
    const comparisonResults: string[] = [];

    try {
      const html1 = await this.scraperService.fetchHtml(
        `${baseUrl}${pattern1.toLowerCase()}`,
      );
      const $1 = this.scraperService.parseHtml(html1);
      const mainContentHtml1 = $1('main').html();
      const markdownContent1 = mainContentHtml1
        ? this.parserService.htmlToMarkdown(mainContentHtml1)
        : '';

      const html2 = await this.scraperService.fetchHtml(
        `${baseUrl}${pattern2.toLowerCase()}`,
      );
      const $2 = this.scraperService.parseHtml(html2);
      const mainContentHtml2 = $2('main').html();
      const markdownContent2 = mainContentHtml2
        ? this.parserService.htmlToMarkdown(mainContentHtml2)
        : '';

      comparisonResults.push(
        `--- Comparison of ${pattern1} vs ${pattern2} ---`,
      );
      comparisonResults.push(`\n### ${pattern1}\n`);
      comparisonResults.push(markdownContent1.substring(0, 500) + '...');
      comparisonResults.push(`\n### ${pattern2}\n`);
      comparisonResults.push(markdownContent2.substring(0, 500) + '...');

      const combinedText = markdownContent1 + '\n' + markdownContent2;
      const keywords = [
        'vs',
        'versus',
        'difference',
        'compare',
        'advantage',
        'disadvantage',
        'pros',
        'cons',
      ];
      const relevantSentences = combinedText
        .split('. ')
        .filter(
          (sentence) =>
            keywords.some((keyword) =>
              sentence.toLowerCase().includes(keyword),
            ) &&
            (sentence.toLowerCase().includes(pattern1.toLowerCase()) ||
              sentence.toLowerCase().includes(pattern2.toLowerCase())),
        );

      if (relevantSentences.length > 0) {
        comparisonResults.push('\n### Key Comparison Points:\n');
        relevantSentences
          .slice(0, 5)
          .forEach((sentence) =>
            comparisonResults.push(`- ${sentence.trim()}.`),
          );
      } else {
        comparisonResults.push(
          '\nNo explicit comparison points found in the documentation. Here are summaries of each:\n',
        );
      }

      return {
        content: [{ type: 'text', text: comparisonResults.join('\n') }],
      };
    } catch (error) {
      console.error(`Error comparing patterns ${patternType}:`, error.message);
      return {
        content: [
          {
            type: 'text',
            text: `Failed to compare patterns: ${patternType}. Error: ${error.message}`,
          },
        ],
      };
    }
  }

  @Tool({
    name: 'get_best_practices',
    description: 'Get best practices recommendations for a topic',
    paramsSchema: {
      topic: z.string().describe('Topic to get best practices for'),
    },
  })
  async getBestPractices(args: { topic: string }): Promise<CallToolResult> {
    const { topic } = args;
    const baseUrl = 'https://docs.nestjs.com/';
    const searchKeywords = [
      `${topic} best practices`,
      `${topic} guidelines`,
      `${topic} recommendations`,
      `nestjs ${topic} pattern`,
    ];
    const results: string[] = [];

    for (const keyword of searchKeywords) {
      try {
        const searchUrl = `${baseUrl}search?q=${encodeURIComponent(keyword)}`;
        const searchHtml = await this.scraperService.fetchHtml(searchUrl);
        const $search = this.scraperService.parseHtml(searchHtml);

        const fetchAndParsePromises: Promise<void>[] = [];
        $search('a').each((i, el) => {
          const href = $search(el).attr('href');
          const text = $search(el).text();
          if (
            href &&
            text.toLowerCase().includes(topic.toLowerCase()) &&
            href.startsWith('/')
          ) {
            const fullDocUrl = `${baseUrl}${href}`;
            fetchAndParsePromises.push(
              this.scraperService
                .fetchHtml(fullDocUrl)
                .then((docHtml) => {
                  const $doc = this.scraperService.parseHtml(docHtml);
                  $doc('h1, h2, h3, p').each((j, elContent) => {
                    const contentText = $doc(elContent).text();
                    const lowerCaseContent = contentText.toLowerCase();
                    if (
                      lowerCaseContent.includes('best practices') ||
                      lowerCaseContent.includes('guidelines') ||
                      lowerCaseContent.includes('recommendations') ||
                      lowerCaseContent.includes('pattern')
                    ) {
                      results.push(
                        `--- From ${fullDocUrl} ---\n${contentText.trim()}\n---`,
                      );
                    }
                  });
                })
                .catch((innerError) => {
                  console.error(
                    `Error fetching or parsing doc page ${fullDocUrl}:`,
                    innerError.message,
                  );
                }),
            );
          }
        });
        // Wait for all promises to resolve before proceeding to the next keyword
        await Promise.all(fetchAndParsePromises);
      } catch (outerError) {
        console.error(
          `Error searching for best practices with keyword "${keyword}":`,
          outerError.message,
        );
      }
    }

    if (results.length > 0) {
      return {
        content: results
          .slice(0, 5)
          .map((res) => ({ type: 'text', text: res })),
      };
    } else {
      return {
        content: [
          {
            type: 'text',
            text: `No specific best practices found for topic: ${topic}.`,
          },
        ],
      };
    }
  }
}
