import { Module } from '@nestjs/common';
import { McpModule } from '@nestjs-mcp/server';
import { HealthResolver } from './app.resolver';
import { ScraperService } from './services/scraper.service';
import { ParserService } from './services/parser.service';

import { DocsResolver } from './resolvers/docs.resolver';
import { ApiResolver } from './resolvers/api.resolver';
import { ExamplesResolver } from './resolvers/examples.resolver';
import { PackagesResolver } from './resolvers/packages.resolver';
import { BestPracticesResolver } from './resolvers/best-practices.resolver';
import { ResourcesResolver } from './resolvers/resources.resolver';

@Module({
  imports: [
    McpModule.forRoot({
      name: 'My MCP Server',
      version: '1.0.0',
    }),
  ],
  providers: [
    HealthResolver,
    ScraperService,
    ParserService,
    DocsResolver,
    ApiResolver,
    ExamplesResolver,
    PackagesResolver,
    BestPracticesResolver,
    ResourcesResolver,
  ],
})
export class AppModule {}

