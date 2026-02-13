# NestJS MCP Server - Complete Tools Testing Guide

This guide provides complete test requests for all 13 MCP tools with proper protocol format.

## 📋 Table of Contents
- [Quick Start](#quick-start)
- [Protocol Information](#protocol-information)
- [All Tools](#all-tools)
  - [Health Tools](#health-tools)
  - [Documentation Tools](#documentation-tools)
  - [API Reference Tools](#api-reference-tools)
  - [Example Tools](#example-tools)
  - [Package Tools](#package-tools)
  - [Best Practices Tools](#best-practices-tools)
  - [Resource Tools](#resource-tools)
- [Common Issues](#common-issues)

---

## Quick Start

### 1️⃣ Start the Server
```bash
npm run start:dev
```

### 2️⃣ Initialize Session (REQUIRED!)
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc":"2.0",
    "id":1,
    "method":"initialize",
    "params":{
      "protocolVersion":"2024-11-05",
      "capabilities":{},
      "clientInfo":{"name":"test-client","version":"1.0.0"}
    }
  }'
```

### 3️⃣ List Available Tools
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'
```

---

## Protocol Information

### Endpoint
- **URL:** `http://localhost:3000/mcp`
- **Method:** POST
- **Content-Type:** `application/json`

### Request Format
```json
{
  "jsonrpc": "2.0",
  "id": <unique_number>,
  "method": "tools/call",
  "params": {
    "name": "<tool_name>",
    "arguments": {
      "arg1": "value1"
    }
  }
}
```

### ⚠️ Common Mistakes
| ❌ Wrong | ✅ Correct |
|---------|-----------|
| `method: "mcp_callTool"` | `method: "tools/call"` |
| `params.toolName` | `params.name` |
| `params.args` | `params.arguments` |

---

## All Tools

## Health Tools

### 1. server_health_check

**Purpose:** Check if the MCP server is operational  
**Source:** `src/app.resolver.ts` - `HealthResolver`  
**Arguments:** None

#### Request
```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "server_health_check",
    "arguments": {}
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"server_health_check","arguments":{}}}'
```

#### Expected Response
```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "Server is operational. All systems running normally."
      }
    ]
  }
}
```

---

## Documentation Tools

### 2. search_docs

**Purpose:** Search NestJS documentation for specific content  
**Source:** `src/resolvers/docs.resolver.ts` - `DocsResolver`  
**Arguments:**
- `query` (string, required) - Search term
- `section` (string, optional) - Specific section to search

#### Example 1: Basic Search
```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "search_docs",
    "arguments": {
      "query": "guards"
    }
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"search_docs","arguments":{"query":"guards"}}}'
```

#### Example 2: Search in Specific Section
```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "search_docs",
    "arguments": {
      "query": "modules",
      "section": "fundamentals"
    }
  }
}
```

#### Popular Search Queries
- `"query": "pipes"`
- `"query": "interceptors"`
- `"query": "dependency injection"`
- `"query": "authentication"`
- `"query": "validation"`
- `"query": "custom decorators"`

---

### 3. get_doc_page

**Purpose:** Retrieve full content of a specific documentation page  
**Source:** `src/resolvers/docs.resolver.ts` - `DocsResolver`  
**Arguments:**
- `path` (string, required) - Documentation page path

#### Request
```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "get_doc_page",
    "arguments": {
      "path": "fundamentals/modules"
    }
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"get_doc_page","arguments":{"path":"fundamentals/modules"}}}'
```

#### Popular Documentation Paths

**Fundamentals:**
- `"path": "controllers"`
- `"path": "providers"`
- `"path": "modules"`
- `"path": "middleware"`
- `"path": "exception-filters"`
- `"path": "pipes"`
- `"path": "guards"`
- `"path": "interceptors"`
- `"path": "custom-decorators"`

**Techniques:**
- `"path": "techniques/database"`
- `"path": "techniques/validation"`
- `"path": "techniques/caching"`
- `"path": "techniques/serialization"`
- `"path": "techniques/task-scheduling"`
- `"path": "techniques/configuration"`

**Security:**
- `"path": "security/authentication"`
- `"path": "security/authorization"`
- `"path": "security/encryption-hashing"`
- `"path": "security/helmet"`
- `"path": "security/cors"`

**GraphQL:**
- `"path": "graphql/quick-start"`
- `"path": "graphql/resolvers"`
- `"path": "graphql/mutations"`
- `"path": "graphql/subscriptions"`

**Microservices:**
- `"path": "microservices/basics"`
- `"path": "microservices/redis"`
- `"path": "microservices/mqtt"`
- `"path": "microservices/grpc"`

---

## API Reference Tools

### 4. search_api_reference

**Purpose:** Search for NestJS decorators or classes in API reference  
**Source:** `src/resolvers/api.resolver.ts` - `ApiResolver`  
**Arguments:**
- `decoratorOrClass` (string, required) - Decorator or class name

#### Example 1: Search for Decorator
```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "search_api_reference",
    "arguments": {
      "decoratorOrClass": "@Controller"
    }
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"search_api_reference","arguments":{"decoratorOrClass":"@Controller"}}}'
```

#### Example 2: Search for Class
```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "search_api_reference",
    "arguments": {
      "decoratorOrClass": "Injectable"
    }
  }
}
```

#### Popular API References

**Class Decorators:**
- `"@Module"` - Define a module
- `"@Controller"` - Define a controller
- `"@Injectable"` - Define a provider
- `"@Global"` - Make module global
- `"@Catch"` - Define exception filter

**Method Decorators:**
- `"@Get"` `"@Post"` `"@Put"` `"@Delete"` `"@Patch"` `"@Options"` `"@Head"`
- `"@UseGuards"` - Apply guards
- `"@UsePipes"` - Apply pipes
- `"@UseInterceptors"` - Apply interceptors
- `"@UseFilters"` - Apply exception filters

**Parameter Decorators:**
- `"@Body"` `"@Param"` `"@Query"` `"@Headers"`
- `"@Req"` `"@Res"` `"@Next"` `"@Session"`
- `"@Ip"` `"@HostParam"`

**Classes:**
- `"NestFactory"` - Application factory
- `"HttpException"` - Base HTTP exception
- `"ValidationPipe"` - Built-in validation pipe
- `"Logger"` - Built-in logger

---

## Example Tools

### 5. get_examples

**Purpose:** Get code examples for a specific topic  
**Source:** `src/resolvers/examples.resolver.ts` - `ExamplesResolver`  
**Arguments:**
- `topic` (string, required) - Topic to get examples for

#### Request
```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "get_examples",
    "arguments": {
      "topic": "guards"
    }
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":9,"method":"tools/call","params":{"name":"get_examples","arguments":{"topic":"guards"}}}'
```

#### Popular Topics
- `"topic": "guards"` - Route guards examples
- `"topic": "pipes"` - Validation pipes examples
- `"topic": "interceptors"` - Interceptors examples
- `"topic": "middleware"` - Middleware examples
- `"topic": "authentication"` - Auth examples
- `"topic": "validation"` - Validation examples
- `"topic": "dto"` - DTO examples
- `"topic": "exceptions"` - Exception handling
- `"topic": "database"` - Database integration
- `"topic": "graphql"` - GraphQL examples
- `"topic": "websockets"` - WebSocket examples
- `"topic": "testing"` - Testing examples

---

## Package Tools

### 6. search_packages

**Purpose:** Search for NestJS packages on npm registry  
**Source:** `src/resolvers/packages.resolver.ts` - `PackagesResolver`  
**Arguments:**
- `packageName` (string, required) - NPM package name

#### Request
```json
{
  "jsonrpc": "2.0",
  "id": 10,
  "method": "tools/call",
  "params": {
    "name": "search_packages",
    "arguments": {
      "packageName": "@nestjs/graphql"
    }
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"search_packages","arguments":{"packageName":"@nestjs/graphql"}}}'
```

#### Popular Packages

**Core:**
- `"@nestjs/core"`
- `"@nestjs/common"`
- `"@nestjs/platform-express"`
- `"@nestjs/platform-fastify"`

**GraphQL:**
- `"@nestjs/graphql"`
- `"@nestjs/apollo"`
- `"@nestjs/mercurius"`

**Database:**
- `"@nestjs/typeorm"`
- `"@nestjs/mongoose"`
- `"@nestjs/sequelize"`
- `"@nestjs/prisma"`

**Authentication:**
- `"@nestjs/jwt"`
- `"@nestjs/passport"`

**Utilities:**
- `"@nestjs/config"`
- `"@nestjs/schedule"`
- `"@nestjs/throttler"`
- `"@nestjs/cache-manager"`
- `"@nestjs/event-emitter"`

**API Documentation:**
- `"@nestjs/swagger"`

**Microservices:**
- `"@nestjs/microservices"`
- `"@nestjs/websockets"`

**Testing:**
- `"@nestjs/testing"`

**Health Checks:**
- `"@nestjs/terminus"`

---

## Best Practices Tools

### 7. compare_patterns

**Purpose:** Compare two NestJS patterns or concepts  
**Source:** `src/resolvers/best-practices.resolver.ts` - `BestPracticesResolver`  
**Arguments:**
- `patternType` (string, required) - Two patterns separated by "vs" or "versus"

#### Request
```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "tools/call",
  "params": {
    "name": "compare_patterns",
    "arguments": {
      "patternType": "guards vs middleware"
    }
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"compare_patterns","arguments":{"patternType":"guards vs middleware"}}}'
```

#### Popular Comparisons
- `"guards vs middleware"` - Request lifecycle comparison
- `"pipes vs interceptors"` - Data transformation comparison
- `"REST vs GraphQL"` - API style comparison
- `"TypeORM versus Mongoose"` - ORM comparison
- `"Express versus Fastify"` - Platform comparison
- `"guards versus filters"` - Error handling comparison
- `"monorepo vs multirepo"` - Project structure
- `"JWT vs session"` - Authentication strategies

---

### 8. get_best_practices

**Purpose:** Get best practices recommendations for a topic  
**Source:** `src/resolvers/best-practices.resolver.ts` - `BestPracticesResolver`  
**Arguments:**
- `topic` (string, required) - Topic to get best practices for

#### Request
```json
{
  "jsonrpc": "2.0",
  "id": 12,
  "method": "tools/call",
  "params": {
    "name": "get_best_practices",
    "arguments": {
      "topic": "testing"
    }
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"get_best_practices","arguments":{"topic":"testing"}}}'
```

#### Topics for Best Practices
- `"testing"` - Testing strategies
- `"authentication"` - Auth best practices
- `"validation"` - Input validation
- `"error-handling"` - Error management
- `"configuration"` - Config management
- `"security"` - Security practices
- `"logging"` - Logging strategies
- `"performance"` - Performance optimization
- `"database"` - Database patterns
- `"api-design"` - API design principles
- `"microservices"` - Microservice architecture
- `"deployment"` - Deployment strategies

---

## Resource Tools

### 9. nestjs_docs_structure

**Purpose:** Get overview of NestJS documentation structure  
**Source:** `src/resolvers/resources.resolver.ts` - `ResourcesResolver`  
**Arguments:** None

#### Request
```json
{
  "jsonrpc": "2.0",
  "id": 13,
  "method": "tools/call",
  "params": {
    "name": "nestjs_docs_structure",
    "arguments": {}
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":13,"method":"tools/call","params":{"name":"nestjs_docs_structure","arguments":{}}}'
```

---

### 10. nestjs_packages_list

**Purpose:** Get list of all official NestJS packages  
**Source:** `src/resolvers/resources.resolver.ts` - `ResourcesResolver`  
**Arguments:** None

#### Request
```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "tools/call",
  "params": {
    "name": "nestjs_packages_list",
    "arguments": {}
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":14,"method":"tools/call","params":{"name":"nestjs_packages_list","arguments":{}}}'
```

---

### 11. nestjs_common_errors

**Purpose:** Get common NestJS errors and their solutions  
**Source:** `src/resolvers/resources.resolver.ts` - `ResourcesResolver`  
**Arguments:** None

#### Request
```json
{
  "jsonrpc": "2.0",
  "id": 15,
  "method": "tools/call",
  "params": {
    "name": "nestjs_common_errors",
    "arguments": {}
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":15,"method":"tools/call","params":{"name":"nestjs_common_errors","arguments":{}}}'
```

---

### 12. nestjs_migration_guides

**Purpose:** Get NestJS version migration guides  
**Source:** `src/resolvers/resources.resolver.ts` - `ResourcesResolver`  
**Arguments:** None

#### Request
```json
{
  "jsonrpc": "2.0",
  "id": 16,
  "method": "tools/call",
  "params": {
    "name": "nestjs_migration_guides",
    "arguments": {}
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":16,"method":"tools/call","params":{"name":"nestjs_migration_guides","arguments":{}}}'
```

---

### 13. nestjs_recipes_index

**Purpose:** Get index of all available NestJS recipes  
**Source:** `src/resolvers/resources.resolver.ts` - `ResourcesResolver`  
**Arguments:** None

#### Request
```json
{
  "jsonrpc": "2.0",
  "id": 17,
  "method": "tools/call",
  "params": {
    "name": "nestjs_recipes_index",
    "arguments": {}
  }
}
```

#### curl Command
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":17,"method":"tools/call","params":{"name":"nestjs_recipes_index","arguments":{}}}'
```

---

## Common Issues

### Issue 1: "Unsupported method: mcp_callTool"
**Cause:** Using wrong method name  
**Solution:** Use `"method": "tools/call"` instead of `"method": "mcp_callTool"`

### Issue 2: "[object Object]" in response
**Cause:** Arguments not being extracted properly  
**Solution:** This is a known issue with the resolver implementation. Ensure you're using the correct argument names.

### Issue 3: "Could not find main content for page"
**Cause:** Invalid documentation path  
**Solution:** Check valid paths at https://docs.nestjs.com/

### Issue 4: Tool not found
**Cause:** Server not initialized or tool name typo  
**Solution:** 
1. Always call `initialize` method first
2. Use `tools/list` to see available tools
3. Check spelling of tool name

---

## Tools Summary Table

| # | Tool Name | Arguments | Returns |
|---|-----------|-----------|---------|
| 1 | server_health_check | None | Health status message |
| 2 | search_docs | query, section? | Search results from docs |
| 3 | get_doc_page | path | Full page content (Markdown) |
| 4 | search_api_reference | decoratorOrClass | API reference matches |
| 5 | get_examples | topic | Code examples with explanations |
| 6 | search_packages | packageName | Package info from npm |
| 7 | compare_patterns | patternType | Comparison analysis |
| 8 | get_best_practices | topic | Best practices guide |
| 9 | nestjs_docs_structure | None | Docs structure overview |
| 10 | nestjs_packages_list | None | All official packages |
| 11 | nestjs_common_errors | None | Common errors & solutions |
| 12 | nestjs_migration_guides | None | Version migration guides |
| 13 | nestjs_recipes_index | None | Recipes index |

---

## Complete Test Script

Save as `test_all_tools.sh`:

```bash
#!/bin/bash
BASE="http://localhost:3000/mcp"

echo "=== 1. Initialize ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test","version":"1.0.0"}}}'

echo -e "\n\n=== 2. List Tools ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

echo -e "\n\n=== 3. Health Check ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"server_health_check","arguments":{}}}'

echo -e "\n\n=== 4. Search Docs ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"search_docs","arguments":{"query":"guards"}}}'

echo -e "\n\n=== 5. Get Doc Page ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"get_doc_page","arguments":{"path":"controllers"}}}'

echo -e "\n\n=== 6. Search API ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"search_api_reference","arguments":{"decoratorOrClass":"@Controller"}}}'

echo -e "\n\n=== 7. Get Examples ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"get_examples","arguments":{"topic":"guards"}}}'

echo -e "\n\n=== 8. Search Packages ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":8,"method":"tools/call","params":{"name":"search_packages","arguments":{"packageName":"@nestjs/graphql"}}}'

echo -e "\n\n=== 9. Compare Patterns ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":9,"method":"tools/call","params":{"name":"compare_patterns","arguments":{"patternType":"guards vs middleware"}}}'

echo -e "\n\n=== 10. Best Practices ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"get_best_practices","arguments":{"topic":"testing"}}}'

echo -e "\n\n=== 11. Docs Structure ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"nestjs_docs_structure","arguments":{}}}'

echo -e "\n\n=== 12. Packages List ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"nestjs_packages_list","arguments":{}}}'

echo -e "\n\n=== 13. Common Errors ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":13,"method":"tools/call","params":{"name":"nestjs_common_errors","arguments":{}}}'

echo -e "\n\n=== 14. Migration Guides ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":14,"method":"tools/call","params":{"name":"nestjs_migration_guides","arguments":{}}}'

echo -e "\n\n=== 15. Recipes Index ==="
curl -X POST $BASE -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":15,"method":"tools/call","params":{"name":"nestjs_recipes_index","arguments":{}}}'

echo -e "\n\n=== All Tests Complete ==="
```

Make it executable and run:
```bash
chmod +x test_all_tools.sh
./test_all_tools.sh
```

---

**Made with ❤️ for NestJS MCP Server Testing**
