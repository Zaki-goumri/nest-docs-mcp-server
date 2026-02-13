import { Injectable } from '@nestjs/common';
import axios from 'axios';
import * as cheerio from 'cheerio';

@Injectable()
export class ScraperService {
  private readonly GITHUB_DOCS_BASE =
    'https://raw.githubusercontent.com/nestjs/docs.nestjs.com/master/content';

  async fetchHtml(url: string): Promise<string> {
    const { data } = await axios.get(url);
    return data;
  }

  async fetchMarkdownFromGitHub(path: string): Promise<string> {
    try {
      const url = `${this.GITHUB_DOCS_BASE}/${path}.md`;
      const { data } = await axios.get(url);
      return data;
    } catch (error) {
      console.error(`Error fetching from GitHub: ${path}`, error.message);
      throw error;
    }
  }

  parseHtml(html: string): cheerio.CheerioAPI {
    return cheerio.load(html);
  }
}
