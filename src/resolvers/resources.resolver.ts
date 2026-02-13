import { Resolver, Tool } from '@nestjs-mcp/server';
import { Injectable } from '@nestjs/common';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';

@Injectable()
@Resolver()
export class ResourcesResolver {
  // Static content for NestJS documentation structure/index
  @Tool({
    name: 'nestjs_docs_structure',
    description: 'Get overview of NestJS documentation structure',
  })
  getDocsStructure(): CallToolResult {
    return {
      content: [
        {
          type: 'text',
          text: `NestJS Documentation Structure:
- Fundamentals: Controllers, Providers, Modules, Middleware, Exception filters, Pipes, Guards, Interceptors, Custom decorators.
- Techniques: Database, Validation, Caching, Serialization, Versioning, Task scheduling, etc.
- Security: Authentication, Authorization, CORS, CSRF Protection, Helmet, Rate limiting.
- GraphQL: Quick start, Resolvers, Scalars, Fields, Object types, Inputs, Interfaces, Unions, Subscriptions.
- Microservices: Overview, gRPC, Redis, Kafka, MQTT, NATS, RabbitMQ, TCP, Custom transporters.
- CLI: Overview, Commands, Workspaces, Libraries, Schematics.
- Testing: Unit testing, E2E testing, Recipes.
- Recipes: Practical examples and solutions for common use cases.
- Migration Guide: Guides for migrating between different NestJS versions.
- FAQ: Frequently Asked Questions.
`,
        },
      ],
    };
  }

  // Static content for All official NestJS packages
  @Tool({
    name: 'nestjs_packages_list',
    description: 'Get list of all official NestJS packages',
  })
  getPackagesList(): CallToolResult {
    return {
      content: [
        {
          type: 'text',
          text: `Official NestJS Packages:
- @nestjs/common: Common NestJS utilities and decorators.
- @nestjs/core: Core runtime.
- @nestjs/platform-express: Express platform adapter.
- @nestjs/platform-fastify: Fastify platform adapter.
- @nestjs/platform-ws: WebSockets platform adapter.
- @nestjs/platform-socket.io: Socket.io platform adapter.
- @nestjs/platform-microservices: Base for microservices.
- @nestjs/graphql: GraphQL integration.
- @nestjs/swagger: OpenAPI (Swagger) integration.
- @nestjs/typeorm: TypeORM integration.
- @nestjs/mongoose: Mongoose (MongoDB) integration.
- @nestjs/sequelize: Sequelize integration.
- @nestjs/jwt: JWT authentication.
- @nestjs/passport: Passport integration for authentication strategies.
- @nestjs/config: Configuration module.
- @nestjs/schedule: Task scheduling.
- @nestjs/cqrs: CQRS (Command Query Responsibility Segregation) pattern implementation.
- @nestjs/websockets: WebSockets module.
- @nestjs/testing: Utilities for testing NestJS applications.
- @nestjs/axios: Axios HTTP client integration.
- @nestjs/terminus: Health checks module.
- @nestjs/bull: Bull (Redis-based job queue) integration.
- @nestjs/throttler: Rate limiting module.
- @nestjs/serve-static: Serving static assets.
- @nestjs/elasticsearch: Elasticsearch integration.
- @nestjs/event-emitter: Event emitter module.
- @nestjs/cache-manager: Caching module.
`,
        },
      ],
    };
  }

  // Static content for Common errors and solutions
  @Tool({
    name: 'nestjs_common_errors',
    description: 'Get common NestJS errors and their solutions',
  })
  getCommonErrors(): CallToolResult {
    return {
      content: [
        {
          type: 'text',
          text: `Common NestJS Errors and Solutions:
- **Circular Dependency:** Occurs when two modules or providers depend on each other.
  - Solution: Use 'forwardRef()' to break the cycle.
- **"Cannot resolve dependencies" (Provider not found):** A provider is not registered in the module's 'providers' array, or its module is not imported.
  - Solution: Ensure the provider is listed in 'providers' and its parent module is in 'imports'.
- **"No handler for this method/route" (404 Not Found):** Controller path or method decorator (e.g., @Get()) is missing or incorrect.
  - Solution: Verify controller registration in module and correct decorator usage.
- **Validation Errors (Pipes):** Input data does not match the DTO validation rules.
  - Solution: Check DTO decorators (e.g., @IsString(), @IsInt()) and ensure 'ValidationPipe' is enabled.
- **"Cannot read property '...' of undefined":** Often happens when trying to access a service or repository that hasn't been properly injected or initialized.
  - Solution: Verify constructor injection and module registration.
- **CORS Issues:** Frontend cannot access backend due to Cross-Origin Resource Sharing policy.
  - Solution: Configure CORS in 'main.ts' (e.g., 'app.enableCors()').
- **Missing Module Registration:** A module containing necessary providers is not imported into the consuming module.
  - Solution: Add the module to the 'imports' array of the consuming module.
- **Incorrect Microservice Configuration:** Issues with transport layer, patterns, or client/server setup.
  - Solution: Double-check 'transport', 'options', and message patterns.
`,
        },
      ],
    };
  }

  // Static content for Version migration guides
  @Tool({
    name: 'nestjs_migration_guides',
    description: 'Get NestJS version migration guides',
  })
  getMigrationGuides(): CallToolResult {
    return {
      content: [
        {
          type: 'text',
          text: `NestJS Migration Guides:
- **Migrating from v8 to v9:** Focuses on upgrading dependencies, changes in internal modules, and potential breaking changes in core features.
- **Migrating from v9 to v10:** Key changes often include Node.js version requirements, TypeScript updates, and specific module behavior changes (e.g., @nestjs/config, @nestjs/swagger).
- **Migrating from v10 to v11:** (Hypothetical, based on typical release cycles) Likely involves further Node.js/TypeScript bumps, performance optimizations, and new feature integrations.
- Always refer to the official NestJS documentation's 'Migration Guide' section for the most accurate and detailed instructions for your specific version upgrade.
  - URL Example: https://docs.nestjs.com/migration-guide
`,
        },
      ],
    };
  }

  // Static content for All available recipes
  @Tool({
    name: 'nestjs_recipes_index',
    description: 'Get index of all available NestJS recipes',
  })
  getRecipesIndex(): CallToolResult {
    return {
      content: [
        {
          type: 'text',
          text: `NestJS Recipes Index:
- **Authentication:** JWT, Session-based, OAuth.
- **Authorization:** Roles, Permissions, Policies.
- **Database:** TypeORM, Mongoose, Sequelize integration examples.
- **GraphQL:** Code-first, Schema-first approaches, Subscriptions.
- **Microservices:** gRPC, Kafka, Redis, RabbitMQ examples.
- **Testing:** Unit testing strategies, E2E testing with Supertest.
- **Configuration:** Environment variables, ConfigModule.
- **Validation:** Class-validator, custom pipes.
- **Caching:** CacheModule, Redis caching.
- **Deployment:** Docker, Serverless functions.
- **Logging:** Custom loggers, integrating with external services.
- **Task Scheduling:** Cron jobs with @nestjs/schedule.
- **File Uploads:** Integrating with Multer.
- **Event Handling:** EventEmitter, CQRS events.
- Many more recipes are available and regularly updated in the official documentation.
  - URL: https://docs.nestjs.com/recipes/
`,
        },
      ],
    };
  }
}
