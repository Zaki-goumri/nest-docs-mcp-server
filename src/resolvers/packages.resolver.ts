import { Resolver, Tool } from '@nestjs-mcp/server';
import { Injectable } from '@nestjs/common';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import axios from 'axios';
import { z } from 'zod';

@Injectable()
@Resolver()
export class PackagesResolver {
  constructor() {}

  @Tool({
    name: 'search_packages',
    description: 'Search for NestJS packages on npm registry',
    paramsSchema: {
      packageName: z.string().describe('NPM package name'),
    },
  })
  async searchPackages(args: { packageName: string }): Promise<CallToolResult> {
    const { packageName } = args;
    try {
      const npmRegistryUrl = `https://registry.npmjs.org/${packageName.toLowerCase()}`;
      const { data } = await axios.get(npmRegistryUrl);

      const latestVersion = data['dist-tags'].latest;
      const description = data.description;
      const npmHomepage = `https://www.npmjs.com/package/${packageName}`;

      const packageInfo = `Package: ${packageName}\nLatest Version: ${latestVersion}\nDescription: ${description}\nNPM Page: ${npmHomepage}`;

      return {
        content: [{ type: 'text', text: packageInfo }],
      };
    } catch (error) {
      console.error(
        `Error fetching package info for ${packageName}:`,
        error.message,
      );
      return {
        content: [
          {
            type: 'text',
            text: `Failed to retrieve information for package: ${packageName}. Error: ${error.message}`,
          },
        ],
      };
    }
  }
}
