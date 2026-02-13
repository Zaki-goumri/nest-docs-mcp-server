import { Injectable } from '@nestjs/common';
import TurndownService from 'turndown';

@Injectable()
export class ParserService {
  private turndownService: TurndownService;

  constructor() {
    this.turndownService = new TurndownService();
  }

  htmlToMarkdown(html: string): string {
    return this.turndownService.turndown(html);
  }
}
