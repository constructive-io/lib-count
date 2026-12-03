
# Constructive NPM Downloads

<p align="center" width="100%">
   <img src="https://raw.githubusercontent.com/constructive-io/lib-count/refs/heads/main/assets/logo.svg" alt="constructive" width="80"><br />
   <a href="https://github.com/constructive-io/lib-count">
      <img height="20" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Foutput%2Fbadges%2Ftotal_downloads.json"/>
   </a>
   <a href="https://github.com/constructive-io/lib-count">
      <img height="20" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Foutput%2Fbadges%2Fmonthly_downloads.json"/>
   </a>
   <a href="https://github.com/constructive-io/lib-count">
      <img height="20" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Foutput%2Fbadges%2Fweekly_downloads.json"/>
   </a>
   <br>
   <a href="https://github.com/constructive-io/lib-count">
      <img height="20" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Foutput%2Fbadges%2Fconstructive_category.json"/>
   </a>
   <a href="https://github.com/constructive-io/lib-count">
      <img height="20" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Foutput%2Fbadges%2Futils_category.json"/>
   </a>
</p>


## 🚀 Brands

### Constructive

Tooling for Postgres

- 🔗 **Constructive GitHub Organization:** [**constructive-io**](https://github.com/constructive-io)
- 🌐 **Constructive Website:** [**constructive.io**](https://constructive.io)

### PGPM

A Postgres Package Manager for Modular Postgres

- 🌐 **PGPM Website:** [**pgpm.io**](https://pgpm.io)

## Overall Download Statistics

| Category | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| **Total** | 365,170,726 | 76,816,433 | 19,211,193 |
| Database | 257,974,213 | 68,772,768 | 17,188,010 |
| Chain | 75,336,599 | 2,694,786 | 630,508 |
| Utilities | 31,858,237 | 5,348,879 | 1,392,675 |

_Weekly and monthly are the last 7 and 30 days of npm data, through 2026-12-01._


---

# Modular Postgres Stack

Modular PostgreSQL tooling for full-stack TypeScript development.

| [Modular Postgres Portal](https://launchql.com): Quick Start | [PGPM](https://pgpm.io/): Postgres Package Manager | 
|:---:|:---:|

Modular PostgreSQL development with pgpm workspaces, reusable database modules, and end-to-end TypeScript testing 🐘

## Education and Tutorials

 1. 🚀 [Quickstart: Getting Up and Running](https://constructive.io/learn/quickstart)
Get started with modular databases in minutes. Install prerequisites and deploy your first module.

 2. 📦 [Modular PostgreSQL Development with Database Packages](https://constructive.io/learn/modular-postgres)
Learn to organize PostgreSQL projects with pgpm workspaces and reusable database modules.

 3. ✏️ [Authoring Database Changes](https://constructive.io/learn/authoring-database-changes)
Master the workflow for adding, organizing, and managing database changes with pgpm.

 4. 🧪 [End-to-End PostgreSQL Testing with TypeScript](https://constructive.io/learn/e2e-postgres-testing)
Master end-to-end PostgreSQL testing with ephemeral databases, RLS testing, and CI/CD automation.

 5. ⚡ [Supabase Testing](https://constructive.io/learn/supabase)
Use TypeScript-first tools to test Supabase projects with realistic RLS, policies, and auth contexts.

 6. 💧 [Drizzle ORM Testing](https://constructive.io/learn/drizzle-testing)
Run full-stack tests with Drizzle ORM, including database setup, teardown, and RLS enforcement.

 7. 🔧 [Troubleshooting](https://constructive.io/learn/troubleshooting)
Common issues and solutions for pgpm, PostgreSQL, and testing.

## Related Constructive Tooling

### 📦 Package Management

* [pgpm](https://github.com/constructive-io/constructive/tree/main/pgpm/pgpm): **🖥️ PostgreSQL Package Manager** for modular Postgres development. Works with database workspaces, scaffolding, migrations, seeding, and installing database packages.

### 🧪 Testing

* [pgsql-test](https://github.com/constructive-io/constructive/tree/main/postgres/pgsql-test): **📊 Isolated testing environments** with per-test transaction rollbacks—ideal for integration tests, complex migrations, and RLS simulation.
* [pgsql-seed](https://github.com/constructive-io/constructive/tree/main/postgres/pgsql-seed): **🌱 PostgreSQL seeding utilities** for CSV, JSON, SQL data loading, and pgpm deployment.
* [supabase-test](https://github.com/constructive-io/constructive/tree/main/postgres/supabase-test): **🧪 Supabase-native test harness** preconfigured for the local Supabase stack—per-test rollbacks, JWT/role context helpers, and CI/GitHub Actions ready.
* [graphile-test](https://github.com/constructive-io/constructive/tree/main/graphile/graphile-test): **🔐 Authentication mocking** for Graphile-focused test helpers and emulating row-level security contexts.
* [pg-query-context](https://github.com/constructive-io/constructive/tree/main/postgres/pg-query-context): **🔒 Session context injection** to add session-local context (e.g., `SET LOCAL`) into queries—ideal for setting `role`, `jwt.claims`, and other session settings.

### 🧠 Parsing & AST

* [pgsql-parser](https://www.npmjs.com/package/pgsql-parser): **🔄 SQL conversion engine** that interprets and converts PostgreSQL syntax.
* [libpg-query-node](https://www.npmjs.com/package/libpg-query): **🌉 Node.js bindings** for `libpg_query`, converting SQL into parse trees.
* [pg-proto-parser](https://www.npmjs.com/package/pg-proto-parser): **📦 Protobuf parser** for parsing PostgreSQL Protocol Buffers definitions to generate TypeScript interfaces, utility functions, and JSON mappings for enums.
* [@pgsql/enums](https://www.npmjs.com/package/@pgsql/enums): **🏷️ TypeScript enums** for PostgreSQL AST for safe and ergonomic parsing logic.
* [@pgsql/types](https://www.npmjs.com/package/@pgsql/types): **📝 Type definitions** for PostgreSQL AST nodes in TypeScript.
* [@pgsql/utils](https://www.npmjs.com/package/@pgsql/utils): **🛠️ AST utilities** for constructing and transforming PostgreSQL syntax trees.

---

## Table of Contents

- [Constructive](#constructive-1)
- [utils](#utils)
- [cloud](#cloud)
- [kubernetesjs](#kubernetesjs)
- [pgpm](#pgpm-1)

### Constructive

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 210,404,833 | 57,984,126 | 14,418,964 |
| [@pgsql/types](https://www.npmjs.com/package/@pgsql/types) | 54,203,272 | 20,300,372 | 5,046,615 |
| [libpg-query](https://www.npmjs.com/package/libpg-query) | 47,090,122 | 16,632,965 | 4,158,710 |
| [pgsql-deparser](https://www.npmjs.com/package/pgsql-deparser) | 25,111,703 | 4,599,361 | 1,096,614 |
| [pgsql-parser](https://www.npmjs.com/package/pgsql-parser) | 16,656,043 | 2,326,348 | 503,231 |
| [@libpg-query/parser](https://www.npmjs.com/package/@libpg-query/parser) | 12,234,370 | 3,859,740 | 961,793 |
| [@launchql/protobufjs](https://www.npmjs.com/package/@launchql/protobufjs) | 12,200,960 | 2,927,981 | 726,421 |
| [pg-proto-parser](https://www.npmjs.com/package/pg-proto-parser) | 9,148,164 | 2,104,070 | 531,511 |
| [@pgsql/traverse](https://www.npmjs.com/package/@pgsql/traverse) | 9,099,816 | 2,167,855 | 556,156 |
| [pgsql-enums](https://www.npmjs.com/package/pgsql-enums) | 7,593,312 | 45,651 | 6,222 |
| [@pgsql/enums](https://www.npmjs.com/package/@pgsql/enums) | 982,330 | 115,531 | 24,695 |
| [@pgsql/utils](https://www.npmjs.com/package/@pgsql/utils) | 854,244 | 79,756 | 22,994 |
| [pg-env](https://www.npmjs.com/package/pg-env) | 713,267 | 95,564 | 23,748 |
| [pg-cache](https://www.npmjs.com/package/pg-cache) | 647,635 | 77,616 | 20,460 |
| [csv-to-pg](https://www.npmjs.com/package/csv-to-pg) | 561,268 | 61,613 | 18,025 |
| [graphile-settings](https://www.npmjs.com/package/graphile-settings) | 459,296 | 78,843 | 19,932 |
| [graphile-postgis](https://www.npmjs.com/package/graphile-postgis) | 403,672 | 71,089 | 19,123 |
| [graphile-i18n](https://www.npmjs.com/package/graphile-i18n) | 384,599 | 70,463 | 18,842 |
| [gql-ast](https://www.npmjs.com/package/gql-ast) | 372,329 | 59,271 | 14,835 |
| [graphile-cache](https://www.npmjs.com/package/graphile-cache) | 363,058 | 57,757 | 13,741 |
| [pg-query-context](https://www.npmjs.com/package/pg-query-context) | 343,724 | 60,015 | 14,799 |
| [pg-ast](https://www.npmjs.com/package/pg-ast) | 329,112 | 58,018 | 14,925 |
| [@pgpmjs/transform](https://www.npmjs.com/package/@pgpmjs/transform) | 320,437 | 76,194 | 20,392 |
| [@agentic-kit/ollama](https://www.npmjs.com/package/@agentic-kit/ollama) | 309,435 | 46,306 | 11,040 |
| [pgsql-test](https://www.npmjs.com/package/pgsql-test) | 304,717 | 50,937 | 15,631 |
| [@pgpmjs/ast](https://www.npmjs.com/package/@pgpmjs/ast) | 304,371 | 80,964 | 19,720 |
| [graphile-upload-plugin](https://www.npmjs.com/package/graphile-upload-plugin) | 298,976 | 9,209 | 659 |
| [@constructive-io/errors](https://www.npmjs.com/package/@constructive-io/errors) | 292,357 | 76,235 | 20,783 |
| [graphile-plugin-utils](https://www.npmjs.com/package/graphile-plugin-utils) | 284,542 | 61,480 | 15,193 |
| [@pyramation/postgraphile-plugin-fulltext-filter](https://www.npmjs.com/package/@pyramation/postgraphile-plugin-fulltext-filter) | 283,685 | 10,306 | 1,811 |
| [@agentic-kit/protocol](https://www.npmjs.com/package/@agentic-kit/protocol) | 278,654 | 45,588 | 10,898 |
| [@pgsql/parser](https://www.npmjs.com/package/@pgsql/parser) | 266,508 | 80,130 | 15,484 |
| [@pgpmjs/naming-spec](https://www.npmjs.com/package/@pgpmjs/naming-spec) | 266,012 | 67,031 | 16,718 |
| [graphile-history](https://www.npmjs.com/package/graphile-history) | 263,955 | 68,902 | 18,107 |
| [@pgpmjs/slice](https://www.npmjs.com/package/@pgpmjs/slice) | 260,806 | 65,531 | 18,050 |
| [graphile-meta](https://www.npmjs.com/package/graphile-meta) | 252,016 | 62,764 | 15,497 |
| [@pgsql/transform](https://www.npmjs.com/package/@pgsql/transform) | 249,206 | 61,356 | 18,927 |
| [@pgsql/semantics](https://www.npmjs.com/package/@pgsql/semantics) | 244,611 | 70,850 | 20,014 |
| [@pgpmjs/bundle](https://www.npmjs.com/package/@pgpmjs/bundle) | 238,966 | 54,259 | 16,071 |
| [@pgpmjs/traverse](https://www.npmjs.com/package/@pgpmjs/traverse) | 238,885 | 54,297 | 16,083 |
| [query-spec](https://www.npmjs.com/package/query-spec) | 238,196 | 54,637 | 13,540 |
| [@pgpmjs/diff](https://www.npmjs.com/package/@pgpmjs/diff) | 234,779 | 65,498 | 18,074 |
| [@constructive-io/coerce](https://www.npmjs.com/package/@constructive-io/coerce) | 230,430 | 71,833 | 18,561 |
| [@pgsql/scripts](https://www.npmjs.com/package/@pgsql/scripts) | 214,931 | 59,579 | 18,108 |
| [skitch-utils](https://www.npmjs.com/package/skitch-utils) | 205,094 | 9,403 | 2,224 |
| [@pgql/parse](https://www.npmjs.com/package/@pgql/parse) | 190,762 | 298 | 50 |
| [graphile-storage-registry](https://www.npmjs.com/package/graphile-storage-registry) | 162,951 | 60,031 | 14,490 |
| [graphile-function-bindings](https://www.npmjs.com/package/graphile-function-bindings) | 151,613 | 46,708 | 12,497 |
| [graphile-test](https://www.npmjs.com/package/graphile-test) | 134,715 | 18,667 | 7,744 |
| [skitch](https://www.npmjs.com/package/skitch) | 133,158 | 411 | 8 |
| [introspectron](https://www.npmjs.com/package/introspectron) | 118,375 | 18,027 | 5,584 |
| [safegres](https://www.npmjs.com/package/safegres) | 111,889 | 35,773 | 11,237 |
| [@launchql/styled-email](https://www.npmjs.com/package/@launchql/styled-email) | 111,876 | 269 | 156 |
| [@launchql/mjml](https://www.npmjs.com/package/@launchql/mjml) | 111,801 | 263 | 156 |
| [@pgsql/lint](https://www.npmjs.com/package/@pgsql/lint) | 101,930 | 40,165 | 12,283 |
| [@launchql/cli](https://www.npmjs.com/package/@launchql/cli) | 87,896 | 1,150 | 373 |
| [graphile-query](https://www.npmjs.com/package/graphile-query) | 86,530 | 9,993 | 2,525 |
| [graphile-scoped-introspection](https://www.npmjs.com/package/graphile-scoped-introspection) | 85,565 | 46,069 | 12,349 |
| [agentic-server](https://www.npmjs.com/package/agentic-server) | 83,462 | 24,481 | 7,353 |
| [@constructive-io/eslint-config](https://www.npmjs.com/package/@constructive-io/eslint-config) | 80,690 | 28,553 | 8,659 |
| [pg-codegen](https://www.npmjs.com/package/pg-codegen) | 77,811 | 16,377 | 4,981 |
| [@agentic-kit/metering](https://www.npmjs.com/package/@agentic-kit/metering) | 69,598 | 51,340 | 14,342 |
| [supabase-test](https://www.npmjs.com/package/supabase-test) | 68,152 | 9,077 | 3,760 |
| [@agentic-kit/pi](https://www.npmjs.com/package/@agentic-kit/pi) | 64,350 | 26,074 | 7,985 |
| [@launchql/graphql-testing](https://www.npmjs.com/package/@launchql/graphql-testing) | 60,684 | 622 | 201 |
| [graphile-search-plugin](https://www.npmjs.com/package/graphile-search-plugin) | 56,528 | 348 | 69 |
| [@pgpmjs/import](https://www.npmjs.com/package/@pgpmjs/import) | 56,493 | 17,203 | 5,254 |
| [drizzle-orm-test](https://www.npmjs.com/package/drizzle-orm-test) | 54,486 | 6,690 | 2,452 |
| [@agentic-kit/run-log](https://www.npmjs.com/package/@agentic-kit/run-log) | 54,074 | 21,838 | 6,192 |
| [@agentic-kit/db-tools](https://www.npmjs.com/package/@agentic-kit/db-tools) | 53,158 | 26,003 | 7,911 |
| [graphile-meta-schema](https://www.npmjs.com/package/graphile-meta-schema) | 51,572 | 378 | 65 |
| [graphile-simple-inflector](https://www.npmjs.com/package/graphile-simple-inflector) | 51,564 | 324 | 52 |
| [@agentic-kit/anthropic](https://www.npmjs.com/package/@agentic-kit/anthropic) | 47,933 | 14,915 | 5,232 |
| [skitch-templates](https://www.npmjs.com/package/skitch-templates) | 46,282 | 225 | 8 |
| [@agentic-kit/openai](https://www.npmjs.com/package/@agentic-kit/openai) | 46,084 | 14,085 | 5,425 |
| [pg-query-string](https://www.npmjs.com/package/pg-query-string) | 45,177 | 1,011 | 259 |
| [@launchql/types](https://www.npmjs.com/package/@launchql/types) | 42,888 | 803 | 183 |
| [@launchql/server](https://www.npmjs.com/package/@launchql/server) | 42,776 | 525 | 202 |
| [@launchql/server-utils](https://www.npmjs.com/package/@launchql/server-utils) | 41,356 | 687 | 127 |
| [@agentic-kit/harness](https://www.npmjs.com/package/@agentic-kit/harness) | 40,209 | 15,020 | 6,328 |
| [@decryption/hashes](https://www.npmjs.com/package/@decryption/hashes) | 39,117 | 12,320 | 5,515 |
| [@launchql/explorer](https://www.npmjs.com/package/@launchql/explorer) | 37,878 | 1,028 | 289 |
| [@agentic-kit/agent](https://www.npmjs.com/package/@agentic-kit/agent) | 36,554 | 12,049 | 4,991 |
| [@launchql/core](https://www.npmjs.com/package/@launchql/core) | 36,302 | 556 | 106 |
| [@launchql/env](https://www.npmjs.com/package/@launchql/env) | 35,421 | 359 | 66 |
| [@pgpmjs/pglite-adapter](https://www.npmjs.com/package/@pgpmjs/pglite-adapter) | 35,338 | 11,534 | 2,953 |
| [@agentic-kit/pi-host](https://www.npmjs.com/package/@agentic-kit/pi-host) | 35,085 | 23,727 | 7,169 |
| [@agentic-kit/run-log-client](https://www.npmjs.com/package/@agentic-kit/run-log-client) | 34,809 | 19,488 | 5,615 |
| [@launchql/db-testing](https://www.npmjs.com/package/@launchql/db-testing) | 34,102 | 400 | 125 |
| [skitch-testing](https://www.npmjs.com/package/skitch-testing) | 33,636 | 162 | 6 |
| [@agentic-kit/chat](https://www.npmjs.com/package/@agentic-kit/chat) | 32,495 | 11,617 | 4,871 |
| [graphile-plugin-connection-filter-postgis](https://www.npmjs.com/package/graphile-plugin-connection-filter-postgis) | 32,491 | 219 | 13 |
| [pglite-test](https://www.npmjs.com/package/pglite-test) | 32,198 | 10,097 | 2,279 |
| [@constructive-db/machine-protocol](https://www.npmjs.com/package/@constructive-db/machine-protocol) | 32,103 | 18,658 | 5,422 |
| [@launchql/postmaster](https://www.npmjs.com/package/@launchql/postmaster) | 31,773 | 166 | 79 |
| [@launchql/logger](https://www.npmjs.com/package/@launchql/logger) | 31,039 | 292 | 54 |
| [@agentic-kit/cli](https://www.npmjs.com/package/@agentic-kit/cli) | 30,345 | 11,867 | 2,688 |
| [@constructive-io/graphql-dev-server](https://www.npmjs.com/package/@constructive-io/graphql-dev-server) | 30,241 | 10,882 | 2,467 |
| [graphile-plugin-connection-filter](https://www.npmjs.com/package/graphile-plugin-connection-filter) | 29,930 | 222 | 26 |
| [graphile-plugin-fulltext-filter](https://www.npmjs.com/package/graphile-plugin-fulltext-filter) | 28,125 | 212 | 20 |
| [graphile-pg-type-mappings](https://www.npmjs.com/package/graphile-pg-type-mappings) | 27,714 | 184 | 18 |
| [@launchql/templatizer](https://www.npmjs.com/package/@launchql/templatizer) | 27,383 | 330 | 63 |
| [@launchql/db-utils](https://www.npmjs.com/package/@launchql/db-utils) | 27,136 | 323 | 98 |
| [pg-query-native-latest](https://www.npmjs.com/package/pg-query-native-latest) | 26,924 | 96 | 31 |
| [@launchql/db-migrate](https://www.npmjs.com/package/@launchql/db-migrate) | 25,103 | 284 | 96 |
| [@launchql/s3-streamer](https://www.npmjs.com/package/@launchql/s3-streamer) | 23,738 | 637 | 81 |
| [@launchql/db-templates](https://www.npmjs.com/package/@launchql/db-templates) | 22,650 | 328 | 85 |
| [@pgpm/errors](https://www.npmjs.com/package/@pgpm/errors) | 21,146 | 9,433 | 2,738 |
| [@launchql/content-type-stream](https://www.npmjs.com/package/@launchql/content-type-stream) | 20,935 | 432 | 58 |
| [@agentic-kit/dsh](https://www.npmjs.com/package/@agentic-kit/dsh) | 20,570 | 11,024 | 2,271 |
| [@launchql/upload-names](https://www.npmjs.com/package/@launchql/upload-names) | 19,752 | 263 | 50 |
| [@constructive-io/site-deploy](https://www.npmjs.com/package/@constructive-io/site-deploy) | 19,410 | 11,823 | 4,630 |
| [postgraphile-derived-upload-field](https://www.npmjs.com/package/postgraphile-derived-upload-field) | 18,839 | 123 | 34 |
| [@agentic-kit/run-log-gate](https://www.npmjs.com/package/@agentic-kit/run-log-gate) | 17,585 | 12,418 | 5,655 |
| [@agentic-kit/agent-conversation](https://www.npmjs.com/package/@agentic-kit/agent-conversation) | 17,035 | 11,481 | 4,818 |
| [@pgpm/function-resolution](https://www.npmjs.com/package/@pgpm/function-resolution) | 15,964 | 3,719 | 959 |
| [@constructive-db/catalog](https://www.npmjs.com/package/@constructive-db/catalog) | 15,706 | 3,767 | 941 |
| [@pgpm/app-scope](https://www.npmjs.com/package/@pgpm/app-scope) | 15,533 | 3,533 | 958 |
| [@launchql/url-domains](https://www.npmjs.com/package/@launchql/url-domains) | 15,493 | 251 | 46 |
| [skitch-template](https://www.npmjs.com/package/skitch-template) | 15,230 | 114 | 7 |
| [@constructive-db/routing](https://www.npmjs.com/package/@constructive-db/routing) | 14,884 | 3,766 | 940 |
| [@constructive-db/routing-platform](https://www.npmjs.com/package/@constructive-db/routing-platform) | 14,643 | 3,757 | 939 |
| [@launchql/ext-verify](https://www.npmjs.com/package/@launchql/ext-verify) | 14,585 | 119 | 57 |
| [@pgpmjs/portability](https://www.npmjs.com/package/@pgpmjs/portability) | 14,513 | 4,623 | 1,761 |
| [@launchql/ext-types](https://www.npmjs.com/package/@launchql/ext-types) | 14,385 | 124 | 58 |
| [@launchql/ext-defaults](https://www.npmjs.com/package/@launchql/ext-defaults) | 14,282 | 166 | 56 |
| [@launchql/ext-default-roles](https://www.npmjs.com/package/@launchql/ext-default-roles) | 14,232 | 123 | 58 |
| [@launchql/ext-measurements](https://www.npmjs.com/package/@launchql/ext-measurements) | 13,903 | 116 | 58 |
| [@launchql/ext-jobs](https://www.npmjs.com/package/@launchql/ext-jobs) | 13,642 | 114 | 53 |
| [@launchql/db-transform](https://www.npmjs.com/package/@launchql/db-transform) | 13,616 | 189 | 52 |
| [@launchql/graphile-settings](https://www.npmjs.com/package/@launchql/graphile-settings) | 13,382 | 447 | 150 |
| [graphile-column-privileges-mutations](https://www.npmjs.com/package/graphile-column-privileges-mutations) | 13,225 | 266 | 43 |
| [@launchql/base32](https://www.npmjs.com/package/@launchql/base32) | 13,219 | 158 | 67 |
| [@launchql/inflection](https://www.npmjs.com/package/@launchql/inflection) | 12,968 | 125 | 51 |
| [@launchql/totp](https://www.npmjs.com/package/@launchql/totp) | 12,536 | 107 | 48 |
| [@launchql/faker](https://www.npmjs.com/package/@launchql/faker) | 12,386 | 132 | 54 |
| [@launchql/codegen](https://www.npmjs.com/package/@launchql/codegen) | 12,030 | 334 | 124 |
| [@constructive-db/apps](https://www.npmjs.com/package/@constructive-db/apps) | 11,996 | 2,843 | 719 |
| [@launchql/ext-jobs-queue](https://www.npmjs.com/package/@launchql/ext-jobs-queue) | 11,565 | 103 | 47 |
| [@launchql/db-template](https://www.npmjs.com/package/@launchql/db-template) | 11,547 | 162 | 42 |
| [@launchql/ext-jwt-claims](https://www.npmjs.com/package/@launchql/ext-jwt-claims) | 11,376 | 108 | 48 |
| [@launchql/ext-achievements](https://www.npmjs.com/package/@launchql/ext-achievements) | 10,979 | 98 | 47 |
| [@launchql/react](https://www.npmjs.com/package/@launchql/react) | 10,826 | 199 | 95 |
| [agentic-kit](https://www.npmjs.com/package/agentic-kit) | 10,745 | 1,935 | 840 |
| [skitch-transform](https://www.npmjs.com/package/skitch-transform) | 9,095 | 61 | 8 |
| [@launchql/ext-stamps](https://www.npmjs.com/package/@launchql/ext-stamps) | 8,932 | 81 | 40 |
| [@launchql/proto-cli](https://www.npmjs.com/package/@launchql/proto-cli) | 8,921 | 329 | 80 |
| [@launchql/ext-uuid](https://www.npmjs.com/package/@launchql/ext-uuid) | 8,913 | 123 | 42 |
| [pg-utils](https://www.npmjs.com/package/pg-utils) | 8,646 | 52 | 7 |
| [graphile-gen](https://www.npmjs.com/package/graphile-gen) | 8,259 | 84 | 8 |
| [@launchql/db-env](https://www.npmjs.com/package/@launchql/db-env) | 8,207 | 151 | 36 |
| [@launchql/protobufjs-cli](https://www.npmjs.com/package/@launchql/protobufjs-cli) | 7,957 | 925 | 193 |
| [@launchql/ext-utils](https://www.npmjs.com/package/@launchql/ext-utils) | 7,483 | 68 | 31 |
| [@launchql/s3-utils](https://www.npmjs.com/package/@launchql/s3-utils) | 7,433 | 123 | 40 |
| [skitch-types](https://www.npmjs.com/package/skitch-types) | 7,358 | 52 | 3 |
| [@launchql/utils](https://www.npmjs.com/package/@launchql/utils) | 7,317 | 102 | 33 |
| [@agentic-kit/react](https://www.npmjs.com/package/@agentic-kit/react) | 7,037 | 871 | 186 |
| [@launchql/openfaas-job-worker](https://www.npmjs.com/package/@launchql/openfaas-job-worker) | 6,992 | 84 | 29 |
| [skitch-path](https://www.npmjs.com/package/skitch-path) | 6,714 | 55 | 4 |
| [@pgsql/transform-ast](https://www.npmjs.com/package/@pgsql/transform-ast) | 6,613 | 2,997 | 1,007 |
| [@constructive-io/data](https://www.npmjs.com/package/@constructive-io/data) | 6,159 | 3,061 | 647 |
| [@constructive-db/machine-runner](https://www.npmjs.com/package/@constructive-db/machine-runner) | 5,849 | 4,144 | 2,109 |
| [@constructive-db/agent-cli](https://www.npmjs.com/package/@constructive-db/agent-cli) | 5,353 | 3,875 | 2,099 |
| [@launchql/migrate](https://www.npmjs.com/package/@launchql/migrate) | 4,619 | 196 | 61 |
| [@launchql/query](https://www.npmjs.com/package/@launchql/query) | 4,448 | 91 | 40 |
| [@constructive-db/infra-platform](https://www.npmjs.com/package/@constructive-db/infra-platform) | 4,328 | 162 | 53 |
| [@launchql/graphile-query](https://www.npmjs.com/package/@launchql/graphile-query) | 4,301 | 120 | 34 |
| [skitch-ext-utilities](https://www.npmjs.com/package/skitch-ext-utilities) | 4,179 | 20 | 5 |
| [skitch-prompt](https://www.npmjs.com/package/skitch-prompt) | 4,168 | 41 | 5 |
| [skitch-env](https://www.npmjs.com/package/skitch-env) | 4,159 | 65 | 8 |
| [skitch-ext-verify](https://www.npmjs.com/package/skitch-ext-verify) | 4,104 | 18 | 7 |
| [@constructive-db/compute](https://www.npmjs.com/package/@constructive-db/compute) | 4,045 | 165 | 52 |
| [@constructive-db/infra](https://www.npmjs.com/package/@constructive-db/infra) | 4,029 | 192 | 52 |
| [skitch-ext-defaults](https://www.npmjs.com/package/skitch-ext-defaults) | 4,020 | 24 | 4 |
| [@constructive-io/schema-builder](https://www.npmjs.com/package/@constructive-io/schema-builder) | 3,978 | 1,851 | 272 |
| [@launchql/openfaas-job-fn](https://www.npmjs.com/package/@launchql/openfaas-job-fn) | 3,966 | 49 | 17 |
| [@constructive-db/platform-schema](https://www.npmjs.com/package/@constructive-db/platform-schema) | 3,947 | 183 | 60 |
| [@constructive-db/compute-platform](https://www.npmjs.com/package/@constructive-db/compute-platform) | 3,945 | 149 | 48 |
| [@launchql/client](https://www.npmjs.com/package/@launchql/client) | 3,709 | 154 | 35 |
| [graphile-gen-js](https://www.npmjs.com/package/graphile-gen-js) | 3,649 | 57 | 6 |
| [@launchql/orm](https://www.npmjs.com/package/@launchql/orm) | 3,496 | 83 | 36 |
| [skitch-extension-verify](https://www.npmjs.com/package/skitch-extension-verify) | 3,410 | 35 | 3 |
| [@launchql/job-utils](https://www.npmjs.com/package/@launchql/job-utils) | 3,396 | 58 | 21 |
| [launchql-test](https://www.npmjs.com/package/launchql-test) | 3,381 | 77 | 4 |
| [@launchql/openfaas-job-service](https://www.npmjs.com/package/@launchql/openfaas-job-service) | 3,341 | 44 | 15 |
| [@launchql/query-builder](https://www.npmjs.com/package/@launchql/query-builder) | 3,313 | 93 | 47 |
| [@launchql/job-worker](https://www.npmjs.com/package/@launchql/job-worker) | 3,300 | 56 | 20 |
| [skitch-extension-utils](https://www.npmjs.com/package/skitch-extension-utils) | 3,106 | 32 | 6 |
| [skitch-install](https://www.npmjs.com/package/skitch-install) | 3,089 | 31 | 3 |
| [@launchql/job-scheduler](https://www.npmjs.com/package/@launchql/job-scheduler) | 2,975 | 53 | 17 |
| [@launchql/job-pg](https://www.npmjs.com/package/@launchql/job-pg) | 2,867 | 42 | 16 |
| [skitch-extension-defaults](https://www.npmjs.com/package/skitch-extension-defaults) | 2,766 | 24 | 3 |
| [agentic-db](https://www.npmjs.com/package/agentic-db) | 2,718 | 131 | 32 |
| [skitch-extension-jobs](https://www.npmjs.com/package/skitch-extension-jobs) | 2,670 | 22 | 3 |
| [@agentic-db/sdk](https://www.npmjs.com/package/@agentic-db/sdk) | 2,469 | 155 | 31 |
| [skitch-extension-default-roles](https://www.npmjs.com/package/skitch-extension-default-roles) | 2,416 | 22 | 3 |
| [launchql-client](https://www.npmjs.com/package/launchql-client) | 2,409 | 46 | 4 |
| [@agentic-kit/pi-embed](https://www.npmjs.com/package/@agentic-kit/pi-embed) | 2,360 | 86 | 18 |
| [@decryption/cli](https://www.npmjs.com/package/@decryption/cli) | 2,298 | 1,561 | 1,414 |
| [@constructive-db/scope](https://www.npmjs.com/package/@constructive-db/scope) | 2,190 | 140 | 44 |
| [@agentic-kit/pi-ext-run-log](https://www.npmjs.com/package/@agentic-kit/pi-ext-run-log) | 2,145 | 66 | 11 |
| [@decryption/wallet](https://www.npmjs.com/package/@decryption/wallet) | 2,100 | 1,213 | 932 |
| [@agentic-db/services](https://www.npmjs.com/package/@agentic-db/services) | 2,030 | 104 | 31 |
| [@decryption/core](https://www.npmjs.com/package/@decryption/core) | 1,977 | 1,512 | 1,493 |
| [@constructive-db/remote](https://www.npmjs.com/package/@constructive-db/remote) | 1,968 | 127 | 37 |
| [@decryption/bip39](https://www.npmjs.com/package/@decryption/bip39) | 1,945 | 1,028 | 829 |
| [@agentic-kit/pi-ext-metered-model](https://www.npmjs.com/package/@agentic-kit/pi-ext-metered-model) | 1,880 | 52 | 8 |
| [@agentic-kit/pi-ext-usage-report](https://www.npmjs.com/package/@agentic-kit/pi-ext-usage-report) | 1,868 | 46 | 12 |
| [@agentic-kit/pi-ext-gate](https://www.npmjs.com/package/@agentic-kit/pi-ext-gate) | 1,867 | 41 | 10 |
| [@decryption/base](https://www.npmjs.com/package/@decryption/base) | 1,867 | 1,319 | 1,284 |
| [@launchql/openfaas-job-util-jobs](https://www.npmjs.com/package/@launchql/openfaas-job-util-jobs) | 1,865 | 31 | 12 |
| [@launchql/geo-types](https://www.npmjs.com/package/@launchql/geo-types) | 1,744 | 21 | 10 |
| [launchql-gen](https://www.npmjs.com/package/launchql-gen) | 1,727 | 62 | 7 |
| [@decryption/ciphers](https://www.npmjs.com/package/@decryption/ciphers) | 1,694 | 1,191 | 1,137 |
| [@decryption/keys](https://www.npmjs.com/package/@decryption/keys) | 1,649 | 1,219 | 1,197 |
| [@webql/base32](https://www.npmjs.com/package/@webql/base32) | 1,628 | 57 | 8 |
| [@launchql/ast](https://www.npmjs.com/package/@launchql/ast) | 1,590 | 30 | 10 |
| [@decryption/curves](https://www.npmjs.com/package/@decryption/curves) | 1,582 | 1,057 | 1,022 |
| [@launchql/mmmagic](https://www.npmjs.com/package/@launchql/mmmagic) | 1,558 | 42 | 10 |
| [@launchql/openfaas-job-server](https://www.npmjs.com/package/@launchql/openfaas-job-server) | 1,539 | 24 | 9 |
| [@decryption/shamir](https://www.npmjs.com/package/@decryption/shamir) | 1,520 | 1,037 | 989 |
| [graphile-client](https://www.npmjs.com/package/graphile-client) | 1,518 | 29 | 5 |
| [@decryption/bip32](https://www.npmjs.com/package/@decryption/bip32) | 1,516 | 842 | 759 |
| [graphile-gen-sql](https://www.npmjs.com/package/graphile-gen-sql) | 1,483 | 28 | 6 |
| [@decryption/secrets](https://www.npmjs.com/package/@decryption/secrets) | 1,481 | 1,051 | 1,008 |
| [@decryption/vault](https://www.npmjs.com/package/@decryption/vault) | 1,436 | 1,223 | 1,195 |
| [@launchql/openfaas-env](https://www.npmjs.com/package/@launchql/openfaas-env) | 1,417 | 25 | 9 |
| [@agentic-kit/bradie](https://www.npmjs.com/package/@agentic-kit/bradie) | 1,378 | 73 | 14 |
| [@launchql/pg-query-context](https://www.npmjs.com/package/@launchql/pg-query-context) | 1,377 | 39 | 15 |
| [@decryption/cosmology-compat](https://www.npmjs.com/package/@decryption/cosmology-compat) | 1,356 | 1,134 | 1,099 |
| [@launchql/job-api-server](https://www.npmjs.com/package/@launchql/job-api-server) | 1,329 | 29 | 9 |
| [csv-to-gql](https://www.npmjs.com/package/csv-to-gql) | 1,299 | 25 | 6 |
| [@agentic-db/cli](https://www.npmjs.com/package/@agentic-db/cli) | 1,266 | 119 | 28 |
| [@launchql/ext-status](https://www.npmjs.com/package/@launchql/ext-status) | 1,223 | 18 | 8 |
| [@webql/utils](https://www.npmjs.com/package/@webql/utils) | 1,122 | 20 | 6 |
| [@launchql/ast-deparser](https://www.npmjs.com/package/@launchql/ast-deparser) | 1,121 | 34 | 14 |
| [skitch-extension-utilities](https://www.npmjs.com/package/skitch-extension-utilities) | 1,055 | 12 | 3 |
| [@launchql/openfaas-job-req](https://www.npmjs.com/package/@launchql/openfaas-job-req) | 1,034 | 19 | 8 |
| [skitch-ext-jobs](https://www.npmjs.com/package/skitch-ext-jobs) | 1,005 | 15 | 4 |
| *51 packages hidden (< 1,000 downloads)* | | | |

### utils

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 31,720,807 | 5,260,601 | 1,350,717 |
| [nested-obj](https://www.npmjs.com/package/nested-obj) | 9,913,410 | 2,159,345 | 547,564 |
| [strfy-js](https://www.npmjs.com/package/strfy-js) | 9,149,751 | 2,103,426 | 531,535 |
| [inquirerer](https://www.npmjs.com/package/inquirerer) | 2,349,217 | 117,427 | 30,315 |
| [ast-stringify](https://www.npmjs.com/package/ast-stringify) | 1,613,590 | 32,912 | 5,127 |
| [@pyramation/json-schema-ref-parser](https://www.npmjs.com/package/@pyramation/json-schema-ref-parser) | 1,585,882 | 31,991 | 4,733 |
| [@pyramation/json-schema-to-typescript](https://www.npmjs.com/package/@pyramation/json-schema-to-typescript) | 1,573,948 | 32,059 | 4,770 |
| [appstash](https://www.npmjs.com/package/appstash) | 638,212 | 67,119 | 24,989 |
| [yanse](https://www.npmjs.com/package/yanse) | 605,416 | 78,009 | 23,345 |
| [genomic](https://www.npmjs.com/package/genomic) | 545,788 | 73,288 | 20,982 |
| [komoji](https://www.npmjs.com/package/komoji) | 455,575 | 66,784 | 16,669 |
| [etag-hash](https://www.npmjs.com/package/etag-hash) | 407,298 | 12,175 | 1,127 |
| [12factor-env](https://www.npmjs.com/package/12factor-env) | 386,970 | 73,165 | 19,049 |
| [mime-bytes](https://www.npmjs.com/package/mime-bytes) | 368,239 | 65,101 | 16,192 |
| [uuid-hash](https://www.npmjs.com/package/uuid-hash) | 367,821 | 13,563 | 2,851 |
| [inflekt](https://www.npmjs.com/package/inflekt) | 338,320 | 59,534 | 14,889 |
| [makage](https://www.npmjs.com/package/makage) | 310,867 | 31,378 | 9,429 |
| [git-changed](https://www.npmjs.com/package/git-changed) | 238,124 | 76,514 | 22,319 |
| [schema-typescript](https://www.npmjs.com/package/schema-typescript) | 133,852 | 20,362 | 5,930 |
| [clean-ansi](https://www.npmjs.com/package/clean-ansi) | 103,613 | 4,103 | 2,062 |
| [yamlize](https://www.npmjs.com/package/yamlize) | 87,155 | 29,615 | 9,195 |
| [confstash](https://www.npmjs.com/package/confstash) | 85,077 | 28,673 | 8,667 |
| [@constructive-io/pnpm-policy](https://www.npmjs.com/package/@constructive-io/pnpm-policy) | 83,965 | 30,379 | 9,809 |
| [pnpm-policy](https://www.npmjs.com/package/pnpm-policy) | 83,638 | 29,785 | 9,161 |
| [create-gen-app](https://www.npmjs.com/package/create-gen-app) | 42,126 | 570 | 286 |
| [publish-scripts](https://www.npmjs.com/package/publish-scripts) | 34,874 | 562 | 186 |
| [@pyramation/babel-preset-env](https://www.npmjs.com/package/@pyramation/babel-preset-env) | 33,686 | 712 | 253 |
| [promql-ast](https://www.npmjs.com/package/promql-ast) | 33,501 | 8,000 | 2,851 |
| [symlink-workspace](https://www.npmjs.com/package/symlink-workspace) | 30,485 | 1,329 | 327 |
| [json-schema-patch](https://www.npmjs.com/package/json-schema-patch) | 23,684 | 549 | 141 |
| [file-ts](https://www.npmjs.com/package/file-ts) | 23,227 | 476 | 130 |
| [etag-stream](https://www.npmjs.com/package/etag-stream) | 11,640 | 346 | 24 |
| [uuid-stream](https://www.npmjs.com/package/uuid-stream) | 11,134 | 440 | 35 |
| [@constructive-io/pnpm-policy-graphile](https://www.npmjs.com/package/@constructive-io/pnpm-policy-graphile) | 8,760 | 5,793 | 3,032 |
| [schema-sdk](https://www.npmjs.com/package/schema-sdk) | 8,635 | 655 | 279 |
| [@yamlize/cli](https://www.npmjs.com/package/@yamlize/cli) | 5,459 | 1,326 | 992 |
| [jsonldjs](https://www.npmjs.com/package/jsonldjs) | 4,267 | 913 | 438 |
| [@schema-typescript/cli](https://www.npmjs.com/package/@schema-typescript/cli) | 3,782 | 626 | 253 |
| [backoff-script](https://www.npmjs.com/package/backoff-script) | 2,492 | 20 | 5 |
| [niftymagick](https://www.npmjs.com/package/niftymagick) | 2,377 | 51 | 4 |
| [json-stringify-simple](https://www.npmjs.com/package/json-stringify-simple) | 1,941 | 17 | 5 |
| [airpage-cli](https://www.npmjs.com/package/airpage-cli) | 1,597 | 20 | 5 |
| [airpage](https://www.npmjs.com/package/airpage) | 1,505 | 23 | 6 |
| [toml-ast](https://www.npmjs.com/package/toml-ast) | 1,103 | 538 | 277 |
| [babel-slim](https://www.npmjs.com/package/babel-slim) | 1,069 | 22 | 7 |
| [airdb](https://www.npmjs.com/package/airdb) | 1,013 | 15 | 5 |
| [babel-plugin-icon-property-package-name](https://www.npmjs.com/package/babel-plugin-icon-property-package-name) | 1,007 | 15 | 4 |
| [ws-changed](https://www.npmjs.com/package/ws-changed) | 1,003 | 591 | 386 |
| *11 packages hidden (< 1,000 downloads)* | | | |

### cloud

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 1,909,131 | 387,547 | 106,002 |
| [graphile-pg-aggregates](https://www.npmjs.com/package/graphile-pg-aggregates) | 348,547 | 69,799 | 18,364 |
| [graphile-bulk-mutations](https://www.npmjs.com/package/graphile-bulk-mutations) | 344,840 | 70,244 | 18,521 |
| [@constructive-io/express-context](https://www.npmjs.com/package/@constructive-io/express-context) | 308,270 | 48,270 | 12,633 |
| [graphile-realtime-subscriptions](https://www.npmjs.com/package/graphile-realtime-subscriptions) | 308,116 | 62,264 | 15,431 |
| [@constructive-io/llm-env](https://www.npmjs.com/package/@constructive-io/llm-env) | 303,807 | 63,914 | 15,171 |
| [graphile-realtime-test](https://www.npmjs.com/package/graphile-realtime-test) | 52,162 | 9,394 | 4,156 |
| [@constructive-io/graphql-realtime-test](https://www.npmjs.com/package/@constructive-io/graphql-realtime-test) | 40,023 | 10,464 | 2,513 |
| [blocks-schema](https://www.npmjs.com/package/blocks-schema) | 24,886 | 12,547 | 5,191 |
| [json-renderer](https://www.npmjs.com/package/json-renderer) | 24,653 | 12,504 | 5,115 |
| [blocks-renderer](https://www.npmjs.com/package/blocks-renderer) | 24,021 | 11,816 | 4,686 |
| [@constructive-io/noble-hashes](https://www.npmjs.com/package/@constructive-io/noble-hashes) | 10,593 | 222 | 72 |
| [@constructive-io/send-verification-link-fn](https://www.npmjs.com/package/@constructive-io/send-verification-link-fn) | 9,274 | 121 | 47 |
| [@constructive-io/send-email-fn](https://www.npmjs.com/package/@constructive-io/send-email-fn) | 9,169 | 119 | 49 |
| [@pgpm/inflection-db](https://www.npmjs.com/package/@pgpm/inflection-db) | 9,074 | 3,561 | 979 |
| [@pgpm/object-store](https://www.npmjs.com/package/@pgpm/object-store) | 8,356 | 665 | 287 |
| [@interweb-utils/casing](https://www.npmjs.com/package/@interweb-utils/casing) | 6,831 | 115 | 25 |
| [@pgpm/object-tree](https://www.npmjs.com/package/@pgpm/object-tree) | 6,154 | 523 | 267 |
| [@interweb/casing](https://www.npmjs.com/package/@interweb/casing) | 6,086 | 87 | 40 |
| [@constructive-io/sheets](https://www.npmjs.com/package/@constructive-io/sheets) | 6,012 | 3,009 | 552 |
| [@fbp/types](https://www.npmjs.com/package/@fbp/types) | 5,998 | 291 | 98 |
| [@pgpm/partman](https://www.npmjs.com/package/@pgpm/partman) | 5,419 | 527 | 250 |
| [@fbp/spec](https://www.npmjs.com/package/@fbp/spec) | 4,268 | 60 | 17 |
| [@interweb/fetch-api-client](https://www.npmjs.com/package/@interweb/fetch-api-client) | 4,129 | 130 | 35 |
| [@interweb/http-errors](https://www.npmjs.com/package/@interweb/http-errors) | 3,724 | 122 | 29 |
| [@interweb/node-api-client](https://www.npmjs.com/package/@interweb/node-api-client) | 3,222 | 91 | 28 |
| [json-schema-to-blocks](https://www.npmjs.com/package/json-schema-to-blocks) | 2,213 | 1,243 | 207 |
| [meta-to-blocks](https://www.npmjs.com/package/meta-to-blocks) | 2,069 | 1,091 | 215 |
| [flow-to-blocks](https://www.npmjs.com/package/flow-to-blocks) | 2,023 | 1,105 | 223 |
| [@interweb/find-pkg](https://www.npmjs.com/package/@interweb/find-pkg) | 1,851 | 98 | 17 |
| [@constructive-io/blocks-ui](https://www.npmjs.com/package/@constructive-io/blocks-ui) | 1,702 | 1,397 | 263 |
| [@fbp/evaluator](https://www.npmjs.com/package/@fbp/evaluator) | 1,436 | 247 | 86 |
| [@fbp/graph-editor](https://www.npmjs.com/package/@fbp/graph-editor) | 1,088 | 34 | 14 |
| [@san-francisco/sf-docs-embeddings](https://www.npmjs.com/package/@san-francisco/sf-docs-embeddings) | 1,005 | 70 | 25 |
| *38 packages hidden (< 1,000 downloads)* | | | |

### kubernetesjs

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 126,511 | 28,809 | 8,977 |
| [@kubernetesjs/ops](https://www.npmjs.com/package/@kubernetesjs/ops) | 45,281 | 8,557 | 2,787 |
| [kubernetesjs](https://www.npmjs.com/package/kubernetesjs) | 42,928 | 11,176 | 3,289 |
| [@kubernetesjs/manifests](https://www.npmjs.com/package/@kubernetesjs/manifests) | 28,445 | 8,573 | 2,808 |
| [@kubernetesjs/client](https://www.npmjs.com/package/@kubernetesjs/client) | 2,745 | 94 | 19 |
| [@kubernetesjs/cli](https://www.npmjs.com/package/@kubernetesjs/cli) | 2,535 | 216 | 39 |
| [@kubernetesjs/ops-cli](https://www.npmjs.com/package/@kubernetesjs/ops-cli) | 2,507 | 71 | 18 |
| [@kubernetesjs/react](https://www.npmjs.com/package/@kubernetesjs/react) | 2,070 | 122 | 17 |

### pgpm

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 45,533,738 | 10,372,286 | 2,654,067 |
| [@pgsql/quotes](https://www.npmjs.com/package/@pgsql/quotes) | 14,251,413 | 4,056,794 | 968,475 |
| [plpgsql-deparser](https://www.npmjs.com/package/plpgsql-deparser) | 7,965,028 | 2,032,220 | 532,097 |
| [plpgsql-parser](https://www.npmjs.com/package/plpgsql-parser) | 7,925,288 | 2,015,319 | 526,607 |
| [@pgpmjs/types](https://www.npmjs.com/package/@pgpmjs/types) | 725,506 | 98,847 | 25,689 |
| [@pgpmjs/env](https://www.npmjs.com/package/@pgpmjs/env) | 633,943 | 79,003 | 21,032 |
| [@pgpmjs/server-utils](https://www.npmjs.com/package/@pgpmjs/server-utils) | 601,781 | 73,116 | 19,658 |
| [@pgpmjs/logger](https://www.npmjs.com/package/@pgpmjs/logger) | 589,988 | 74,651 | 18,876 |
| [@pgpmjs/core](https://www.npmjs.com/package/@pgpmjs/core) | 589,492 | 67,046 | 19,581 |
| [find-and-require-package-json](https://www.npmjs.com/package/find-and-require-package-json) | 516,619 | 62,997 | 20,716 |
| [@constructive-io/graphql-types](https://www.npmjs.com/package/@constructive-io/graphql-types) | 412,575 | 65,911 | 17,504 |
| [graphile-search](https://www.npmjs.com/package/graphile-search) | 393,019 | 72,794 | 18,802 |
| [graphile-connection-filter](https://www.npmjs.com/package/graphile-connection-filter) | 383,910 | 71,094 | 18,904 |
| [@constructive-io/graphql-env](https://www.npmjs.com/package/@constructive-io/graphql-env) | 377,075 | 65,782 | 17,283 |
| [@inquirerer/utils](https://www.npmjs.com/package/@inquirerer/utils) | 367,933 | 44,735 | 14,076 |
| [graphile-llm](https://www.npmjs.com/package/graphile-llm) | 356,771 | 77,553 | 19,365 |
| [graphile-ltree](https://www.npmjs.com/package/graphile-ltree) | 348,690 | 69,813 | 18,482 |
| [graphile-presigned-url-plugin](https://www.npmjs.com/package/graphile-presigned-url-plugin) | 343,716 | 69,323 | 17,706 |
| [@constructive-io/upload-names](https://www.npmjs.com/package/@constructive-io/upload-names) | 335,518 | 59,623 | 14,785 |
| [@constructive-io/s3-utils](https://www.npmjs.com/package/@constructive-io/s3-utils) | 331,721 | 60,732 | 15,051 |
| [graphile-bucket-provisioner-plugin](https://www.npmjs.com/package/graphile-bucket-provisioner-plugin) | 326,183 | 63,022 | 15,506 |
| [@constructive-io/bucket-provisioner](https://www.npmjs.com/package/@constructive-io/bucket-provisioner) | 317,200 | 61,335 | 15,073 |
| [@constructive-io/s3-streamer](https://www.npmjs.com/package/@constructive-io/s3-streamer) | 315,202 | 11,715 | 1,775 |
| [@constructive-io/graphql-query](https://www.npmjs.com/package/@constructive-io/graphql-query) | 307,363 | 47,723 | 13,787 |
| [@constructive-io/url-domains](https://www.npmjs.com/package/@constructive-io/url-domains) | 303,985 | 43,693 | 10,791 |
| [@constructive-io/content-type-stream](https://www.npmjs.com/package/@constructive-io/content-type-stream) | 285,387 | 9,713 | 880 |
| [@pgpmjs/migrate-client](https://www.npmjs.com/package/@pgpmjs/migrate-client) | 283,084 | 36,757 | 10,866 |
| [pgsql-seed](https://www.npmjs.com/package/pgsql-seed) | 271,851 | 52,206 | 15,557 |
| [pgsql-client](https://www.npmjs.com/package/pgsql-client) | 270,448 | 52,424 | 15,829 |
| [@constructive-io/query-builder](https://www.npmjs.com/package/@constructive-io/query-builder) | 268,008 | 61,285 | 16,326 |
| [@pgpmjs/export](https://www.npmjs.com/package/@pgpmjs/export) | 248,513 | 36,074 | 10,789 |
| [pg-seed](https://www.npmjs.com/package/pg-seed) | 235,684 | 44,455 | 12,751 |
| [@constructive-io/graphql-server](https://www.npmjs.com/package/@constructive-io/graphql-server) | 235,487 | 57,079 | 14,856 |
| [pgpm](https://www.npmjs.com/package/pgpm) | 188,966 | 26,929 | 7,017 |
| [@pgpm/verify](https://www.npmjs.com/package/@pgpm/verify) | 173,604 | 10,277 | 2,910 |
| [@constructive-io/graphql-codegen](https://www.npmjs.com/package/@constructive-io/graphql-codegen) | 163,508 | 29,393 | 9,501 |
| [@constructive-io/fetch](https://www.npmjs.com/package/@constructive-io/fetch) | 160,603 | 37,681 | 9,896 |
| [@pgpm/inflection](https://www.npmjs.com/package/@pgpm/inflection) | 151,088 | 4,973 | 1,473 |
| [@pgpm/types](https://www.npmjs.com/package/@pgpm/types) | 147,478 | 8,789 | 2,406 |
| [@pgpm/database-jobs](https://www.npmjs.com/package/@pgpm/database-jobs) | 139,247 | 5,932 | 1,908 |
| [@constructive-io/csrf](https://www.npmjs.com/package/@constructive-io/csrf) | 138,670 | 39,881 | 10,183 |
| [@constructive-io/graphql-test](https://www.npmjs.com/package/@constructive-io/graphql-test) | 138,352 | 25,833 | 8,408 |
| [@constructive-io/cli](https://www.npmjs.com/package/@constructive-io/cli) | 127,047 | 18,422 | 6,402 |
| [graphile-schema](https://www.npmjs.com/package/graphile-schema) | 127,022 | 27,277 | 8,371 |
| [@constructive-io/job-utils](https://www.npmjs.com/package/@constructive-io/job-utils) | 113,580 | 18,904 | 4,259 |
| [@pgpm/metaschema-schema](https://www.npmjs.com/package/@pgpm/metaschema-schema) | 113,389 | 5,758 | 1,889 |
| [@constructive-io/job-pg](https://www.npmjs.com/package/@constructive-io/job-pg) | 111,408 | 18,533 | 4,195 |
| [@constructive-io/graphql-explorer](https://www.npmjs.com/package/@constructive-io/graphql-explorer) | 111,400 | 17,168 | 5,867 |
| [constructive-test](https://www.npmjs.com/package/constructive-test) | 109,439 | 34,477 | 10,927 |
| [@constructive-io/sdk](https://www.npmjs.com/package/@constructive-io/sdk) | 104,157 | 27,782 | 9,175 |
| [@pgpm/metaschema-modules](https://www.npmjs.com/package/@pgpm/metaschema-modules) | 97,159 | 4,188 | 1,184 |
| [@inquirerer/test](https://www.npmjs.com/package/@inquirerer/test) | 94,670 | 4,616 | 2,609 |
| [@pgpm/services](https://www.npmjs.com/package/@pgpm/services) | 81,708 | 471 | 192 |
| [simple-smtp-server](https://www.npmjs.com/package/simple-smtp-server) | 74,884 | 12,761 | 5,492 |
| [@constructive-io/react](https://www.npmjs.com/package/@constructive-io/react) | 68,118 | 12,212 | 3,309 |
| [graphql-server-test](https://www.npmjs.com/package/graphql-server-test) | 64,353 | 11,339 | 2,728 |
| [@pgpm/jwt-claims](https://www.npmjs.com/package/@pgpm/jwt-claims) | 64,106 | 10,403 | 2,899 |
| [@constructive-io/playwright-test](https://www.npmjs.com/package/@constructive-io/playwright-test) | 63,915 | 12,149 | 3,412 |
| [node-type-registry](https://www.npmjs.com/package/node-type-registry) | 63,525 | 18,396 | 7,136 |
| [@constructive-sdk/cli](https://www.npmjs.com/package/@constructive-sdk/cli) | 61,927 | 11,884 | 3,269 |
| [@pyramation/args](https://www.npmjs.com/package/@pyramation/args) | 59,102 | 417 | 178 |
| [@pyramation/prompt](https://www.npmjs.com/package/@pyramation/prompt) | 58,920 | 426 | 183 |
| [@pgpm/stamps](https://www.npmjs.com/package/@pgpm/stamps) | 57,865 | 8,335 | 2,149 |
| [@constructive-io/knative-job-service](https://www.npmjs.com/package/@constructive-io/knative-job-service) | 51,869 | 1,041 | 494 |
| [insforge-test](https://www.npmjs.com/package/insforge-test) | 50,819 | 7,381 | 2,140 |
| [@constructive-io/job-scheduler](https://www.npmjs.com/package/@constructive-io/job-scheduler) | 49,422 | 327 | 139 |
| [@constructive-io/upload-client](https://www.npmjs.com/package/@constructive-io/upload-client) | 48,705 | 12,034 | 4,668 |
| [docker-parser](https://www.npmjs.com/package/docker-parser) | 47,661 | 16,129 | 3,802 |
| [bash-ast](https://www.npmjs.com/package/bash-ast) | 47,651 | 16,195 | 3,827 |
| [@constructive-io/graphql-react](https://www.npmjs.com/package/@constructive-io/graphql-react) | 47,575 | 913 | 591 |
| [@pgpm/uuid](https://www.npmjs.com/package/@pgpm/uuid) | 44,175 | 3,531 | 988 |
| [@pgpm/base32](https://www.npmjs.com/package/@pgpm/base32) | 40,175 | 1,268 | 462 |
| [@constructive-io/knative-job-worker](https://www.npmjs.com/package/@constructive-io/knative-job-worker) | 39,360 | 693 | 312 |
| [graphile-sql-expression-validator](https://www.npmjs.com/package/graphile-sql-expression-validator) | 37,729 | 2,452 | 829 |
| [@pgpm/utils](https://www.npmjs.com/package/@pgpm/utils) | 36,418 | 793 | 313 |
| [@pgpm/totp](https://www.npmjs.com/package/@pgpm/totp) | 35,712 | 827 | 394 |
| [@pgpm/faker](https://www.npmjs.com/package/@pgpm/faker) | 34,324 | 775 | 318 |
| [@constructive-io/postmaster](https://www.npmjs.com/package/@constructive-io/postmaster) | 33,464 | 597 | 258 |
| [@constructive-io/ui](https://www.npmjs.com/package/@constructive-io/ui) | 29,113 | 6,229 | 2,544 |
| [@pgpm/defaults](https://www.npmjs.com/package/@pgpm/defaults) | 25,418 | 4,815 | 1,435 |
| [@constructive-io/knative-job-server](https://www.npmjs.com/package/@constructive-io/knative-job-server) | 24,689 | 311 | 134 |
| [@constructive-io/knative-job-fn](https://www.npmjs.com/package/@constructive-io/knative-job-fn) | 21,764 | 191 | 77 |
| [@pgpm-testing/verify](https://www.npmjs.com/package/@pgpm-testing/verify) | 21,721 | 2,332 | 543 |
| [@pgpm-testing/base32](https://www.npmjs.com/package/@pgpm-testing/base32) | 21,339 | 2,315 | 536 |
| [@pyramation/postgis](https://www.npmjs.com/package/@pyramation/postgis) | 17,701 | 105 | 33 |
| [@constructive-io/send-email-link-fn](https://www.npmjs.com/package/@constructive-io/send-email-link-fn) | 14,632 | 121 | 68 |
| [@constructive-io/node](https://www.npmjs.com/package/@constructive-io/node) | 14,340 | 407 | 195 |
| [@constructive-io/simple-email-fn](https://www.npmjs.com/package/@constructive-io/simple-email-fn) | 13,942 | 95 | 53 |
| [@pgsql/cli](https://www.npmjs.com/package/@pgsql/cli) | 13,844 | 3,405 | 1,167 |
| [pgsql-parse](https://www.npmjs.com/package/pgsql-parse) | 12,421 | 3,346 | 1,063 |
| [graphile-many-to-many](https://www.npmjs.com/package/graphile-many-to-many) | 11,614 | 106 | 4 |
| [@pgpm/db-meta-schema](https://www.npmjs.com/package/@pgpm/db-meta-schema) | 11,409 | 66 | 21 |
| [@pgpm/db-meta-modules](https://www.npmjs.com/package/@pgpm/db-meta-modules) | 11,253 | 70 | 24 |
| [stream-to-etag](https://www.npmjs.com/package/stream-to-etag) | 11,115 | 354 | 19 |
| [@pgpm/achievements](https://www.npmjs.com/package/@pgpm/achievements) | 10,336 | 415 | 121 |
| [@pgpm/geotypes](https://www.npmjs.com/package/@pgpm/geotypes) | 10,334 | 723 | 295 |
| [@pgpm/encrypted-secrets-table](https://www.npmjs.com/package/@pgpm/encrypted-secrets-table) | 9,569 | 291 | 76 |
| [@pgpm/jobs](https://www.npmjs.com/package/@pgpm/jobs) | 9,476 | 329 | 103 |
| [@constructive-io/job-worker](https://www.npmjs.com/package/@constructive-io/job-worker) | 9,295 | 259 | 122 |
| [@pgpm/measurements](https://www.npmjs.com/package/@pgpm/measurements) | 9,288 | 662 | 302 |
| [@pgpm/encrypted-secrets](https://www.npmjs.com/package/@pgpm/encrypted-secrets) | 8,911 | 269 | 71 |
| [pgsql-types](https://www.npmjs.com/package/pgsql-types) | 8,256 | 2,829 | 928 |
| [plpgsql-parse](https://www.npmjs.com/package/plpgsql-parse) | 7,743 | 2,758 | 941 |
| [@pyramation/postgraphile](https://www.npmjs.com/package/@pyramation/postgraphile) | 7,608 | 98 | 20 |
| [@constructive-io/client](https://www.npmjs.com/package/@constructive-io/client) | 7,512 | 398 | 112 |
| [@constructive-io/orm](https://www.npmjs.com/package/@constructive-io/orm) | 7,180 | 408 | 110 |
| [@pgpm-testing/totp](https://www.npmjs.com/package/@pgpm-testing/totp) | 6,984 | 1,850 | 457 |
| [@pyramation/url-domains](https://www.npmjs.com/package/@pyramation/url-domains) | 6,915 | 83 | 27 |
| [@constructive-io/oauth](https://www.npmjs.com/package/@constructive-io/oauth) | 6,513 | 363 | 99 |
| [@pgpm/ltree-helpers](https://www.npmjs.com/package/@pgpm/ltree-helpers) | 6,140 | 628 | 274 |
| [@pgpm-testing/utils](https://www.npmjs.com/package/@pgpm-testing/utils) | 5,014 | 425 | 74 |
| [@pyramation/upload-names](https://www.npmjs.com/package/@pyramation/upload-names) | 4,926 | 79 | 23 |
| [@pyramation/content-type-stream](https://www.npmjs.com/package/@pyramation/content-type-stream) | 4,877 | 90 | 23 |
| [@pgpm/default-roles](https://www.npmjs.com/package/@pgpm/default-roles) | 4,873 | 116 | 29 |
| [@pyramation/s3-streamer](https://www.npmjs.com/package/@pyramation/s3-streamer) | 4,577 | 97 | 20 |
| [@pyramation/pg-query-context](https://www.npmjs.com/package/@pyramation/pg-query-context) | 4,336 | 43 | 13 |
| [coolir](https://www.npmjs.com/package/coolir) | 4,233 | 60 | 9 |
| [graphile-misc-plugins](https://www.npmjs.com/package/graphile-misc-plugins) | 4,008 | 38 | 6 |
| [webql-cli](https://www.npmjs.com/package/webql-cli) | 3,778 | 53 | 3 |
| [@pyramation/webql](https://www.npmjs.com/package/@pyramation/webql) | 3,477 | 53 | 18 |
| [rego-deparser](https://www.npmjs.com/package/rego-deparser) | 3,387 | 579 | 228 |
| [@pyramation/graphql-ast](https://www.npmjs.com/package/@pyramation/graphql-ast) | 3,359 | 38 | 12 |
| [webql-db](https://www.npmjs.com/package/webql-db) | 3,107 | 61 | 3 |
| [@pyramation/stream-to-s3](https://www.npmjs.com/package/@pyramation/stream-to-s3) | 3,025 | 83 | 18 |
| [@pgpm/meta-db](https://www.npmjs.com/package/@pgpm/meta-db) | 2,775 | 37 | 13 |
| [@pgpm/meta-db-modules](https://www.npmjs.com/package/@pgpm/meta-db-modules) | 2,758 | 39 | 13 |
| [@constructive-io/command-palette](https://www.npmjs.com/package/@constructive-io/command-palette) | 2,701 | 1,031 | 161 |
| [graphile-pgvector-plugin](https://www.npmjs.com/package/graphile-pgvector-plugin) | 2,151 | 28 | 7 |
| [standalone-module](https://www.npmjs.com/package/standalone-module) | 2,010 | 21 | 4 |
| [@pyramation/rpc-server](https://www.npmjs.com/package/@pyramation/rpc-server) | 1,964 | 41 | 13 |
| [postgraphile-plugin-pgvector](https://www.npmjs.com/package/postgraphile-plugin-pgvector) | 1,728 | 33 | 4 |
| [@pyramation/postgraphile-upload-field](https://www.npmjs.com/package/@pyramation/postgraphile-upload-field) | 1,703 | 48 | 14 |
| [graphile-pg-textsearch-plugin](https://www.npmjs.com/package/graphile-pg-textsearch-plugin) | 1,671 | 39 | 9 |
| [@launchql/knative-job-worker](https://www.npmjs.com/package/@launchql/knative-job-worker) | 1,611 | 50 | 22 |
| [@constructive-io/http-errors](https://www.npmjs.com/package/@constructive-io/http-errors) | 1,586 | 553 | 282 |
| [@constructive-io/fetch-api-client](https://www.npmjs.com/package/@constructive-io/fetch-api-client) | 1,565 | 516 | 275 |
| [@launchql/knative-job-service](https://www.npmjs.com/package/@launchql/knative-job-service) | 1,519 | 42 | 15 |
| [cel-proto-parser](https://www.npmjs.com/package/cel-proto-parser) | 1,501 | 611 | 400 |
| [@constructive-io/seeder](https://www.npmjs.com/package/@constructive-io/seeder) | 1,431 | 48 | 20 |
| [tpsql](https://www.npmjs.com/package/tpsql) | 1,377 | 21 | 3 |
| [airscript](https://www.npmjs.com/package/airscript) | 1,357 | 18 | 5 |
| [kubernetes-test](https://www.npmjs.com/package/kubernetes-test) | 1,323 | 450 | 220 |
| [@launchql/knative-job-server](https://www.npmjs.com/package/@launchql/knative-job-server) | 1,306 | 45 | 13 |
| [@constructive-io/visual-diff](https://www.npmjs.com/package/@constructive-io/visual-diff) | 1,295 | 454 | 233 |
| [@pgpm/supabase](https://www.npmjs.com/package/@pgpm/supabase) | 1,250 | 699 | 260 |
| [coolir-commander-utils](https://www.npmjs.com/package/coolir-commander-utils) | 1,241 | 27 | 9 |
| [@pyramation/docker-env](https://www.npmjs.com/package/@pyramation/docker-env) | 1,215 | 41 | 11 |
| [coolir-commander](https://www.npmjs.com/package/coolir-commander) | 1,202 | 38 | 14 |
| [@constructive-io/node-api-client](https://www.npmjs.com/package/@constructive-io/node-api-client) | 1,200 | 438 | 239 |
| [@pyramation/s3-utils](https://www.npmjs.com/package/@pyramation/s3-utils) | 1,194 | 41 | 11 |
| [@pgpm/meta-db-test](https://www.npmjs.com/package/@pgpm/meta-db-test) | 1,169 | 44 | 13 |
| [@pyramation/dotenv](https://www.npmjs.com/package/@pyramation/dotenv) | 1,033 | 69 | 24 |
| *60 packages hidden (< 1,000 downloads)* | | | |


---

# Hyperweb (formerly Cosmology)

- 🔗 **Hyperweb GitHub Organization:** [**hyperweb-io**](https://github.com/hyperweb-io)
- 🌐 **Hyperweb Website:** [**hyperweb.io**](https://hyperweb.io)

📺 **Watch the [Hyperweb Announcement](https://www.youtube.com/watch?v=a_G2_KXRf1Y&list=PL_XyHnlG9MMvekTCbbJArAOwVlkCY54V5&index=2)**

## Interchain JavaScript Stack

A unified toolkit for building applications and smart contracts in the Interchain ecosystem with JavaScript.

A unified toolkit for building applications and smart contracts in the Interchain ecosystem ⚛️

<p>
   <a href="https://github.com/constructive-io/lib-count">
      <img height="20" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Foutput%2Fbadges%2Fhyperweb_category.json"/>
   </a>
</p>

| Category             | Tools                                                                                                                  | Downloads                                                                                                 |
|----------------------|------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------|
| **Chain Information**   | [**Chain Registry**](https://github.com/hyperweb-io/chain-registry), [**Utils**](https://www.npmjs.com/package/@chain-registry/utils), [**Client**](https://www.npmjs.com/package/@chain-registry/client) | ![Chain Registry](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Fbadges%2Fproducts%2Fchain-registry%2Ftotal.json) |
| **Wallet Connectors**| [**Interchain Kit**](https://github.com/hyperweb-io/interchain-kit), [**Cosmos Kit**](https://github.com/hyperweb-io/cosmos-kit) | ![Wallet Connectors](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Fbadges%2Fproducts%2Fcosmos-kit%2Ftotal.json) |
| **Signing Clients**          | [**InterchainJS**](https://github.com/hyperweb-io/interchainjs), [**CosmJS**](https://github.com/cosmos/cosmjs) | ![Signers](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Fbadges%2Fproducts%2Fcosmos-kit%2Ftotal.json) |
| **SDK Clients**              | [**Telescope**](https://github.com/hyperweb-io/telescope)                                                          | ![SDK](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Fbadges%2Fproducts%2Ftelescope%2Ftotal.json) |
| **Starter Kits**     | [**Create Interchain App**](https://github.com/hyperweb-io/create-interchain-app), [**Create Cosmos App**](https://github.com/hyperweb-io/create-cosmos-app) | ![Starter Kits](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Fbadges%2Fproducts%2Fcreate-cosmos-app%2Ftotal.json) |
| **UI Kits**          | [**Interchain UI**](https://github.com/hyperweb-io/interchain-ui)                                                   | ![UI Kits](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Fbadges%2Fproducts%2Finterchain-ui%2Ftotal.json) |
| **Testing Frameworks**          | [**Starship**](https://github.com/hyperweb-io/starship)                                                             | ![Testing](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Fbadges%2Fproducts%2Fstarship%2Ftotal.json) |
| **TypeScript Smart Contracts** | [**Create Hyperweb App**](https://github.com/hyperweb-io/create-hyperweb-app)                              | ![TypeScript Smart Contracts](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Fbadges%2Fproducts%2Fhyperwebjs%2Ftotal.json) |
| **CosmWasm Contracts** | [**CosmWasm TS Codegen**](https://github.com/CosmWasm/ts-codegen)                                                   | ![CosmWasm Contracts](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fconstructive-io%2Flib-count%2Fmain%2Fbadges%2Fproducts%2Fcosmwasm%2Ftotal.json) |

## Hyperweb Packages

- [protobufs](#protobufs)
- [chain-registry](#chain-registry)
- [cosmos-kit](#cosmos-kit)
- [cosmos-kit-wallets](#cosmos-kit-wallets)
- [telescope](#telescope)
- [cosmwasm](#cosmwasm)
- [interchain-js](#interchain-js)
- [hyperwebjs](#hyperwebjs)
- [interchain-kit](#interchain-kit)
- [interchain-kit-wallets](#interchain-kit-wallets)
- [interchain-ui](#interchain-ui)
- [osmosis](#osmosis)
- [starship](#starship)
- [cosmology](#cosmology)
- [stride](#stride)
- [juno](#juno)
- [stargaze](#stargaze)
- [dydx](#dydx)
- [chain](#chain)
- [create-cosmos-app](#create-cosmos-app)

### protobufs

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 5,958,729 | 88,402 | 18,216 |
| [@cosmology/protobufjs](https://www.npmjs.com/package/@cosmology/protobufjs) | 1,465,016 | 44,500 | 3,753 |
| [@protobufs/google](https://www.npmjs.com/package/@protobufs/google) | 624,148 | 5,881 | 1,991 |
| [@protobufs/gogoproto](https://www.npmjs.com/package/@protobufs/gogoproto) | 623,997 | 5,843 | 1,978 |
| [@protobufs/cosmos](https://www.npmjs.com/package/@protobufs/cosmos) | 606,852 | 5,840 | 1,914 |
| [@protobufs/cosmos_proto](https://www.npmjs.com/package/@protobufs/cosmos_proto) | 604,937 | 5,539 | 1,847 |
| [@protobufs/tendermint](https://www.npmjs.com/package/@protobufs/tendermint) | 599,850 | 5,568 | 1,846 |
| [@pyramation/protobufjs](https://www.npmjs.com/package/@pyramation/protobufjs) | 437,788 | 4,321 | 1,393 |
| [@protobufs/confio](https://www.npmjs.com/package/@protobufs/confio) | 239,425 | 2,105 | 726 |
| [@protobufs/ibc](https://www.npmjs.com/package/@protobufs/ibc) | 236,179 | 2,183 | 732 |
| [@protobufs/amino](https://www.npmjs.com/package/@protobufs/amino) | 230,726 | 2,064 | 763 |
| [@protobufs/cosmwasm](https://www.npmjs.com/package/@protobufs/cosmwasm) | 220,066 | 2,074 | 735 |
| [@protobufs/osmosis](https://www.npmjs.com/package/@protobufs/osmosis) | 31,154 | 618 | 158 |
| [@protobufs/juno](https://www.npmjs.com/package/@protobufs/juno) | 4,222 | 167 | 21 |
| [@protobufs/injective](https://www.npmjs.com/package/@protobufs/injective) | 3,794 | 42 | 10 |
| [@protobufs/akash](https://www.npmjs.com/package/@protobufs/akash) | 2,657 | 120 | 22 |
| [@protobufs/stargaze](https://www.npmjs.com/package/@protobufs/stargaze) | 2,456 | 221 | 28 |
| [@protobufs/regen](https://www.npmjs.com/package/@protobufs/regen) | 2,232 | 119 | 19 |
| [@protobufs/secret](https://www.npmjs.com/package/@protobufs/secret) | 2,186 | 143 | 19 |
| [@protobufs/bcna](https://www.npmjs.com/package/@protobufs/bcna) | 1,967 | 132 | 20 |
| [@protobufs/pylons](https://www.npmjs.com/package/@protobufs/pylons) | 1,843 | 86 | 15 |
| [@protobufs/comdex](https://www.npmjs.com/package/@protobufs/comdex) | 1,496 | 67 | 12 |
| [@protobufs/axelar](https://www.npmjs.com/package/@protobufs/axelar) | 1,308 | 111 | 16 |
| [@protobufs/evmos](https://www.npmjs.com/package/@protobufs/evmos) | 1,281 | 42 | 12 |
| *27 packages hidden (< 1,000 downloads)* | | | |

### chain-registry

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 17,132,172 | 540,459 | 136,242 |
| [@chain-registry/types](https://www.npmjs.com/package/@chain-registry/types) | 5,492,508 | 161,203 | 37,154 |
| [chain-registry](https://www.npmjs.com/package/chain-registry) | 2,697,530 | 63,182 | 19,808 |
| [@chain-registry/keplr](https://www.npmjs.com/package/@chain-registry/keplr) | 2,107,437 | 73,700 | 18,240 |
| [@chain-registry/utils](https://www.npmjs.com/package/@chain-registry/utils) | 1,848,648 | 64,229 | 14,201 |
| [@chain-registry/client](https://www.npmjs.com/package/@chain-registry/client) | 1,577,953 | 62,671 | 13,311 |
| [@chain-registry/cosmostation](https://www.npmjs.com/package/@chain-registry/cosmostation) | 1,432,385 | 29,744 | 10,377 |
| [@chain-registry/v2](https://www.npmjs.com/package/@chain-registry/v2) | 438,702 | 22,459 | 4,126 |
| [@chain-registry/v2-types](https://www.npmjs.com/package/@chain-registry/v2-types) | 407,372 | 21,523 | 3,871 |
| [@chain-registry/assets](https://www.npmjs.com/package/@chain-registry/assets) | 261,875 | 12,757 | 3,608 |
| [@chain-registry/osmosis](https://www.npmjs.com/package/@chain-registry/osmosis) | 217,917 | 7,288 | 2,488 |
| [@chain-registry/juno](https://www.npmjs.com/package/@chain-registry/juno) | 157,605 | 5,185 | 2,508 |
| [@chain-registry/interfaces](https://www.npmjs.com/package/@chain-registry/interfaces) | 106,215 | 4,413 | 1,758 |
| [@chain-registry/workflows](https://www.npmjs.com/package/@chain-registry/workflows) | 94,644 | 3,823 | 1,687 |
| [@chain-registry/cli](https://www.npmjs.com/package/@chain-registry/cli) | 92,115 | 3,804 | 1,672 |
| [@chain-registry/v2-keplr](https://www.npmjs.com/package/@chain-registry/v2-keplr) | 61,002 | 843 | 279 |
| [@chain-registry/v2-utils](https://www.npmjs.com/package/@chain-registry/v2-utils) | 50,647 | 1,314 | 406 |
| [@chain-registry/v2-client](https://www.npmjs.com/package/@chain-registry/v2-client) | 46,987 | 1,239 | 400 |
| [@chain-registry/v2-cosmostation](https://www.npmjs.com/package/@chain-registry/v2-cosmostation) | 40,630 | 1,082 | 348 |

### cosmos-kit

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 3,673,910 | 132,204 | 29,559 |
| [@cosmos-kit/core](https://www.npmjs.com/package/@cosmos-kit/core) | 1,418,323 | 48,349 | 9,768 |
| [@cosmos-kit/walletconnect](https://www.npmjs.com/package/@cosmos-kit/walletconnect) | 972,741 | 38,011 | 6,669 |
| [@cosmos-kit/react-lite](https://www.npmjs.com/package/@cosmos-kit/react-lite) | 590,763 | 19,789 | 5,341 |
| [@cosmos-kit/react](https://www.npmjs.com/package/@cosmos-kit/react) | 571,466 | 20,281 | 5,895 |
| [cosmos-kit](https://www.npmjs.com/package/cosmos-kit) | 120,617 | 5,774 | 1,886 |

### cosmos-kit-wallets

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 17,005,968 | 480,697 | 128,770 |
| [@cosmos-kit/keplr-extension](https://www.npmjs.com/package/@cosmos-kit/keplr-extension) | 947,694 | 39,347 | 7,173 |
| [@cosmos-kit/keplr-mobile](https://www.npmjs.com/package/@cosmos-kit/keplr-mobile) | 897,806 | 37,803 | 6,434 |
| [@cosmos-kit/keplr](https://www.npmjs.com/package/@cosmos-kit/keplr) | 885,918 | 14,890 | 4,345 |
| [@cosmos-kit/leap-extension](https://www.npmjs.com/package/@cosmos-kit/leap-extension) | 809,630 | 9,895 | 3,632 |
| [@cosmos-kit/leap](https://www.npmjs.com/package/@cosmos-kit/leap) | 775,131 | 9,289 | 3,404 |
| [@cosmos-kit/cosmostation-extension](https://www.npmjs.com/package/@cosmos-kit/cosmostation-extension) | 753,602 | 17,589 | 5,183 |
| [@cosmos-kit/leap-mobile](https://www.npmjs.com/package/@cosmos-kit/leap-mobile) | 729,492 | 8,877 | 3,310 |
| [@cosmos-kit/leap-metamask-cosmos-snap](https://www.npmjs.com/package/@cosmos-kit/leap-metamask-cosmos-snap) | 686,433 | 10,154 | 3,189 |
| [@cosmos-kit/cosmostation](https://www.npmjs.com/package/@cosmos-kit/cosmostation) | 675,831 | 8,526 | 2,966 |
| [@cosmos-kit/cosmostation-mobile](https://www.npmjs.com/package/@cosmos-kit/cosmostation-mobile) | 658,305 | 8,389 | 2,938 |
| [@cosmos-kit/okxwallet-extension](https://www.npmjs.com/package/@cosmos-kit/okxwallet-extension) | 587,565 | 24,449 | 2,945 |
| [@cosmos-kit/xdefi-extension](https://www.npmjs.com/package/@cosmos-kit/xdefi-extension) | 570,384 | 20,594 | 2,243 |
| [@cosmos-kit/trust-extension](https://www.npmjs.com/package/@cosmos-kit/trust-extension) | 548,015 | 24,446 | 2,820 |
| [@cosmos-kit/station-extension](https://www.npmjs.com/package/@cosmos-kit/station-extension) | 546,766 | 21,304 | 2,640 |
| [@cosmos-kit/trust](https://www.npmjs.com/package/@cosmos-kit/trust) | 539,503 | 7,416 | 2,491 |
| [@cosmos-kit/trust-mobile](https://www.npmjs.com/package/@cosmos-kit/trust-mobile) | 538,613 | 7,503 | 2,563 |
| [@cosmos-kit/station](https://www.npmjs.com/package/@cosmos-kit/station) | 522,357 | 4,233 | 2,190 |
| [@cosmos-kit/xdefi](https://www.npmjs.com/package/@cosmos-kit/xdefi) | 516,971 | 3,298 | 1,709 |
| [@cosmos-kit/cdcwallet-extension](https://www.npmjs.com/package/@cosmos-kit/cdcwallet-extension) | 481,080 | 23,135 | 2,220 |
| [@cosmos-kit/okxwallet](https://www.npmjs.com/package/@cosmos-kit/okxwallet) | 465,510 | 1,965 | 805 |
| [@cosmos-kit/cdcwallet](https://www.npmjs.com/package/@cosmos-kit/cdcwallet) | 458,218 | 5,982 | 1,763 |
| [@cosmos-kit/omni-mobile](https://www.npmjs.com/package/@cosmos-kit/omni-mobile) | 154,666 | 6,668 | 2,327 |
| [@cosmos-kit/omni](https://www.npmjs.com/package/@cosmos-kit/omni) | 150,478 | 6,607 | 2,273 |
| [@cosmos-kit/compass-extension](https://www.npmjs.com/package/@cosmos-kit/compass-extension) | 149,161 | 7,357 | 2,804 |
| [@cosmos-kit/ledger](https://www.npmjs.com/package/@cosmos-kit/ledger) | 146,298 | 7,192 | 2,438 |
| [@cosmos-kit/compass](https://www.npmjs.com/package/@cosmos-kit/compass) | 141,366 | 7,330 | 2,739 |
| [@cosmos-kit/coin98](https://www.npmjs.com/package/@cosmos-kit/coin98) | 135,921 | 6,553 | 2,194 |
| [@cosmos-kit/fin-extension](https://www.npmjs.com/package/@cosmos-kit/fin-extension) | 135,474 | 6,177 | 2,134 |
| [@cosmos-kit/coin98-extension](https://www.npmjs.com/package/@cosmos-kit/coin98-extension) | 134,707 | 6,354 | 2,196 |
| [@cosmos-kit/fin](https://www.npmjs.com/package/@cosmos-kit/fin) | 130,185 | 6,115 | 2,096 |
| [@cosmos-kit/exodus-extension](https://www.npmjs.com/package/@cosmos-kit/exodus-extension) | 129,340 | 6,451 | 2,181 |
| [@cosmos-kit/shell-extension](https://www.npmjs.com/package/@cosmos-kit/shell-extension) | 128,410 | 6,357 | 2,285 |
| [@cosmos-kit/exodus](https://www.npmjs.com/package/@cosmos-kit/exodus) | 127,011 | 6,454 | 2,190 |
| [@cosmos-kit/shell](https://www.npmjs.com/package/@cosmos-kit/shell) | 126,098 | 6,247 | 2,239 |
| [@cosmos-kit/vectis](https://www.npmjs.com/package/@cosmos-kit/vectis) | 117,175 | 3,045 | 1,767 |
| [@cosmos-kit/vectis-extension](https://www.npmjs.com/package/@cosmos-kit/vectis-extension) | 114,141 | 3,052 | 1,781 |
| [@cosmos-kit/owallet](https://www.npmjs.com/package/@cosmos-kit/owallet) | 104,725 | 5,916 | 1,995 |
| [@cosmos-kit/owallet-extension](https://www.npmjs.com/package/@cosmos-kit/owallet-extension) | 104,640 | 5,882 | 1,999 |
| [@cosmos-kit/tailwind-extension](https://www.npmjs.com/package/@cosmos-kit/tailwind-extension) | 99,888 | 5,774 | 1,936 |
| [@cosmos-kit/tailwind](https://www.npmjs.com/package/@cosmos-kit/tailwind) | 99,737 | 5,816 | 1,947 |
| [@cosmos-kit/frontier-extension](https://www.npmjs.com/package/@cosmos-kit/frontier-extension) | 95,488 | 2,994 | 1,741 |
| [@cosmos-kit/frontier](https://www.npmjs.com/package/@cosmos-kit/frontier) | 93,800 | 2,902 | 1,705 |
| [@cosmos-kit/cosmos-extension-metamask](https://www.npmjs.com/package/@cosmos-kit/cosmos-extension-metamask) | 87,540 | 2,050 | 878 |
| [@cosmos-kit/galaxy-station-extension](https://www.npmjs.com/package/@cosmos-kit/galaxy-station-extension) | 75,872 | 5,248 | 1,725 |
| [@cosmos-kit/galaxy-station](https://www.npmjs.com/package/@cosmos-kit/galaxy-station) | 75,738 | 5,213 | 1,666 |
| [@cosmos-kit/owallet-mobile](https://www.npmjs.com/package/@cosmos-kit/owallet-mobile) | 64,631 | 4,354 | 937 |
| [@cosmos-kit/web3auth](https://www.npmjs.com/package/@cosmos-kit/web3auth) | 54,572 | 4,374 | 901 |
| [@cosmos-kit/ctrl-extension](https://www.npmjs.com/package/@cosmos-kit/ctrl-extension) | 51,091 | 4,087 | 750 |
| [@cosmos-kit/ctrl](https://www.npmjs.com/package/@cosmos-kit/ctrl) | 50,736 | 4,036 | 726 |
| [@cosmos-kit/galaxy-station-mobile](https://www.npmjs.com/package/@cosmos-kit/galaxy-station-mobile) | 43,938 | 3,983 | 850 |
| [@cosmos-kit/okto-extension](https://www.npmjs.com/package/@cosmos-kit/okto-extension) | 43,552 | 363 | 246 |
| [@cosmos-kit/bitgetwallet-extension](https://www.npmjs.com/package/@cosmos-kit/bitgetwallet-extension) | 19,374 | 3,589 | 652 |
| [@cosmos-kit/imtoken-extension](https://www.npmjs.com/package/@cosmos-kit/imtoken-extension) | 18,170 | 399 | 268 |
| [@cosmos-kit/ninji-extension](https://www.npmjs.com/package/@cosmos-kit/ninji-extension) | 18,063 | 642 | 360 |
| [@cosmos-kit/imtoken](https://www.npmjs.com/package/@cosmos-kit/imtoken) | 17,889 | 355 | 255 |
| [@cosmos-kit/ninji](https://www.npmjs.com/package/@cosmos-kit/ninji) | 16,797 | 616 | 355 |
| [@cosmos-kit/ins](https://www.npmjs.com/package/@cosmos-kit/ins) | 14,964 | 611 | 405 |
| [@cosmos-kit/leap-capsule-social-login](https://www.npmjs.com/package/@cosmos-kit/leap-capsule-social-login) | 14,180 | 476 | 296 |
| [@cosmos-kit/initia-extension](https://www.npmjs.com/package/@cosmos-kit/initia-extension) | 10,280 | 721 | 407 |
| [@cosmos-kit/initia](https://www.npmjs.com/package/@cosmos-kit/initia) | 9,613 | 722 | 426 |
| [@cosmos-kit/gatewallet-extension](https://www.npmjs.com/package/@cosmos-kit/gatewallet-extension) | 8,328 | 1,911 | 638 |
| [@cosmos-kit/walletconnect-v1](https://www.npmjs.com/package/@cosmos-kit/walletconnect-v1) | 7,987 | 163 | 39 |
| [@cosmos-wallet/react](https://www.npmjs.com/package/@cosmos-wallet/react) | 7,406 | 182 | 23 |
| [@cosmos-wallet/core](https://www.npmjs.com/package/@cosmos-wallet/core) | 6,850 | 221 | 30 |
| [@cosmos-kit/types](https://www.npmjs.com/package/@cosmos-kit/types) | 5,008 | 43 | 14 |
| [@cosmos-wallet/keplr](https://www.npmjs.com/package/@cosmos-wallet/keplr) | 4,734 | 101 | 24 |
| [@cosmos-wallet/registry](https://www.npmjs.com/package/@cosmos-wallet/registry) | 4,662 | 92 | 19 |
| [@cosmos-wallet/types](https://www.npmjs.com/package/@cosmos-wallet/types) | 4,603 | 73 | 17 |
| [@cosmos-kit/registry](https://www.npmjs.com/package/@cosmos-kit/registry) | 4,397 | 150 | 42 |
| [@cosmos-kit/config](https://www.npmjs.com/package/@cosmos-kit/config) | 4,112 | 104 | 46 |
| [@cosmos-kit/arculus-mobile](https://www.npmjs.com/package/@cosmos-kit/arculus-mobile) | 3,791 | 360 | 251 |
| [@cosmos-kit/arculus](https://www.npmjs.com/package/@cosmos-kit/arculus) | 3,699 | 385 | 284 |
| [@cosmos-kit/walletconnect-v2](https://www.npmjs.com/package/@cosmos-kit/walletconnect-v2) | 3,444 | 113 | 20 |
| [@cosmos-kit/aria-extension](https://www.npmjs.com/package/@cosmos-kit/aria-extension) | 3,300 | 392 | 271 |
| [@cosmos-kit/prax-extension](https://www.npmjs.com/package/@cosmos-kit/prax-extension) | 3,221 | 403 | 300 |
| [@cosmos-kit/gatewallet](https://www.npmjs.com/package/@cosmos-kit/gatewallet) | 2,961 | 372 | 277 |
| [@cosmos-kit/wallets](https://www.npmjs.com/package/@cosmos-kit/wallets) | 2,879 | 172 | 19 |
| [@cosmos-kit/terrastation-extension](https://www.npmjs.com/package/@cosmos-kit/terrastation-extension) | 2,494 | 56 | 14 |
| [@cosmos-kit/terrastation](https://www.npmjs.com/package/@cosmos-kit/terrastation) | 2,466 | 58 | 12 |
| [@cosmos-kit/aria-mobile](https://www.npmjs.com/package/@cosmos-kit/aria-mobile) | 2,372 | 347 | 266 |
| [@cosmos-kit/aria](https://www.npmjs.com/package/@cosmos-kit/aria) | 2,270 | 307 | 230 |
| [@cosmos-kit/bitgetwallet](https://www.npmjs.com/package/@cosmos-kit/bitgetwallet) | 2,115 | 349 | 255 |
| [@cosmos-kit/vultisig-extension](https://www.npmjs.com/package/@cosmos-kit/vultisig-extension) | 1,965 | 418 | 295 |
| [@cosmos-kit/foxwallet-extension](https://www.npmjs.com/package/@cosmos-kit/foxwallet-extension) | 1,955 | 409 | 301 |
| [@cosmos-kit/figure-markets-mobile](https://www.npmjs.com/package/@cosmos-kit/figure-markets-mobile) | 1,861 | 316 | 259 |
| [@cosmos-kit/foxwallet](https://www.npmjs.com/package/@cosmos-kit/foxwallet) | 1,758 | 295 | 252 |
| [@cosmos-kit/vultisig](https://www.npmjs.com/package/@cosmos-kit/vultisig) | 1,752 | 394 | 283 |
| [@cosmos-kit/figure-markets](https://www.npmjs.com/package/@cosmos-kit/figure-markets) | 1,751 | 295 | 246 |
| *2 packages hidden (< 1,000 downloads)* | | | |

### telescope

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 15,987,461 | 628,051 | 125,030 |
| [@osmonauts/lcd](https://www.npmjs.com/package/@osmonauts/lcd) | 6,021,374 | 388,839 | 91,547 |
| [@cosmology/types](https://www.npmjs.com/package/@cosmology/types) | 1,302,563 | 44,007 | 3,767 |
| [@cosmology/utils](https://www.npmjs.com/package/@cosmology/utils) | 1,302,147 | 43,972 | 3,626 |
| [@cosmology/proto-parser](https://www.npmjs.com/package/@cosmology/proto-parser) | 1,269,989 | 43,852 | 3,642 |
| [@cosmology/lcd](https://www.npmjs.com/package/@cosmology/lcd) | 1,068,115 | 17,673 | 5,848 |
| [@cosmology/ast](https://www.npmjs.com/package/@cosmology/ast) | 975,949 | 26,833 | 3,212 |
| [@cosmology/telescope](https://www.npmjs.com/package/@cosmology/telescope) | 830,438 | 23,256 | 2,827 |
| [@osmonauts/helpers](https://www.npmjs.com/package/@osmonauts/helpers) | 821,308 | 14,684 | 2,506 |
| [@osmonauts/telescope](https://www.npmjs.com/package/@osmonauts/telescope) | 501,522 | 5,339 | 1,737 |
| [@osmonauts/ast](https://www.npmjs.com/package/@osmonauts/ast) | 484,242 | 5,235 | 1,595 |
| [@osmonauts/proto-parser](https://www.npmjs.com/package/@osmonauts/proto-parser) | 479,762 | 4,723 | 1,500 |
| [@osmonauts/types](https://www.npmjs.com/package/@osmonauts/types) | 475,925 | 4,685 | 1,463 |
| [@osmonauts/utils](https://www.npmjs.com/package/@osmonauts/utils) | 454,127 | 4,953 | 1,760 |

### cosmwasm

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 3,840,316 | 77,505 | 13,325 |
| [@cosmwasm/ts-codegen](https://www.npmjs.com/package/@cosmwasm/ts-codegen) | 1,824,295 | 35,478 | 5,923 |
| [wasm-ast-types](https://www.npmjs.com/package/wasm-ast-types) | 1,675,035 | 29,118 | 4,594 |
| [@cosmwasm/ts-codegen-types](https://www.npmjs.com/package/@cosmwasm/ts-codegen-types) | 153,665 | 5,960 | 1,242 |
| [@cosmwasm/ts-codegen-ast](https://www.npmjs.com/package/@cosmwasm/ts-codegen-ast) | 150,345 | 6,134 | 1,323 |
| [cosmwasm-typescript-gen](https://www.npmjs.com/package/cosmwasm-typescript-gen) | 23,684 | 336 | 138 |
| [@cosmjson/wasmswap](https://www.npmjs.com/package/@cosmjson/wasmswap) | 3,070 | 71 | 12 |
| [@cosmjson/stargaze-minter](https://www.npmjs.com/package/@cosmjson/stargaze-minter) | 1,308 | 34 | 8 |
| [@cosmjson/stargaze-sg721](https://www.npmjs.com/package/@cosmjson/stargaze-sg721) | 1,281 | 34 | 10 |
| *13 packages hidden (< 1,000 downloads)* | | | |

### interchain-js

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 3,818,133 | 244,455 | 51,246 |
| [@interchainjs/auth](https://www.npmjs.com/package/@interchainjs/auth) | 395,081 | 21,958 | 4,273 |
| [@interchainjs/utils](https://www.npmjs.com/package/@interchainjs/utils) | 372,262 | 22,871 | 4,818 |
| [@interchainjs/types](https://www.npmjs.com/package/@interchainjs/types) | 368,586 | 21,432 | 4,054 |
| [@interchainjs/math](https://www.npmjs.com/package/@interchainjs/math) | 336,128 | 21,072 | 3,935 |
| [@interchainjs/crypto](https://www.npmjs.com/package/@interchainjs/crypto) | 331,864 | 20,744 | 3,720 |
| [@interchainjs/encoding](https://www.npmjs.com/package/@interchainjs/encoding) | 330,000 | 20,900 | 3,959 |
| [@interchainjs/cosmos-types](https://www.npmjs.com/package/@interchainjs/cosmos-types) | 327,638 | 21,690 | 3,877 |
| [@interchainjs/cosmos](https://www.npmjs.com/package/@interchainjs/cosmos) | 325,822 | 21,754 | 3,930 |
| [@interchainjs/amino](https://www.npmjs.com/package/@interchainjs/amino) | 293,319 | 20,770 | 3,694 |
| [@interchainjs/pubkey](https://www.npmjs.com/package/@interchainjs/pubkey) | 292,693 | 20,913 | 3,702 |
| [interchainjs](https://www.npmjs.com/package/interchainjs) | 219,742 | 10,651 | 3,276 |
| [@interchainjs/ethereum](https://www.npmjs.com/package/@interchainjs/ethereum) | 88,327 | 10,787 | 3,682 |
| [injectivejs](https://www.npmjs.com/package/injectivejs) | 23,641 | 756 | 265 |
| [@interchainjs/injective](https://www.npmjs.com/package/@interchainjs/injective) | 21,343 | 659 | 329 |
| [@interchainjs/solana](https://www.npmjs.com/package/@interchainjs/solana) | 16,200 | 3,302 | 1,865 |
| [@interchainjs/react](https://www.npmjs.com/package/@interchainjs/react) | 13,691 | 519 | 280 |
| [injective-react](https://www.npmjs.com/package/injective-react) | 12,272 | 505 | 228 |
| [injective-vue](https://www.npmjs.com/package/injective-vue) | 11,089 | 433 | 214 |
| [@interchainjs/vue](https://www.npmjs.com/package/@interchainjs/vue) | 10,767 | 783 | 311 |
| [interchain-rpc](https://www.npmjs.com/package/interchain-rpc) | 8,193 | 196 | 39 |
| [interchain46](https://www.npmjs.com/package/interchain46) | 2,578 | 190 | 38 |
| [interchain-react](https://www.npmjs.com/package/interchain-react) | 1,746 | 91 | 5 |
| [@interchainjs/ethermint](https://www.npmjs.com/package/@interchainjs/ethermint) | 1,719 | 96 | 20 |
| [interchain-vue](https://www.npmjs.com/package/interchain-vue) | 1,261 | 71 | 3 |
| [interchain-registry](https://www.npmjs.com/package/interchain-registry) | 1,180 | 616 | 545 |
| [interchain-lcd](https://www.npmjs.com/package/interchain-lcd) | 1,056 | 36 | 4 |
| *22 packages hidden (< 1,000 downloads)* | | | |

### hyperwebjs

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 66,052 | 4,668 | 842 |
| [@hyperweb/telescope](https://www.npmjs.com/package/@hyperweb/telescope) | 50,768 | 3,973 | 676 |
| [hyperwebjs](https://www.npmjs.com/package/hyperwebjs) | 5,419 | 229 | 46 |
| [@hyperweb/build](https://www.npmjs.com/package/@hyperweb/build) | 3,427 | 120 | 40 |
| [@hyperweb/mcp-server](https://www.npmjs.com/package/@hyperweb/mcp-server) | 1,486 | 103 | 19 |
| [create-hyperweb-app](https://www.npmjs.com/package/create-hyperweb-app) | 1,453 | 66 | 15 |
| [@hyperweb/parse](https://www.npmjs.com/package/@hyperweb/parse) | 1,281 | 42 | 10 |
| *5 packages hidden (< 1,000 downloads)* | | | |

### interchain-kit

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 244,612 | 23,828 | 6,862 |
| [@interchain-kit/core](https://www.npmjs.com/package/@interchain-kit/core) | 154,575 | 14,069 | 3,684 |
| [@interchain-kit/react](https://www.npmjs.com/package/@interchain-kit/react) | 53,854 | 3,636 | 1,906 |
| [@interchain-kit/vue](https://www.npmjs.com/package/@interchain-kit/vue) | 18,714 | 5,553 | 1,046 |
| [interchain-kit](https://www.npmjs.com/package/interchain-kit) | 17,469 | 570 | 226 |

### interchain-kit-wallets

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 557,721 | 33,147 | 14,117 |
| [@interchain-kit/keplr-extension](https://www.npmjs.com/package/@interchain-kit/keplr-extension) | 101,424 | 8,536 | 2,646 |
| [@interchain-kit/leap-extension](https://www.npmjs.com/package/@interchain-kit/leap-extension) | 83,416 | 6,742 | 1,666 |
| [@interchain-kit/okx-extension](https://www.npmjs.com/package/@interchain-kit/okx-extension) | 66,301 | 1,083 | 405 |
| [@interchain-kit/cosmostation-extension](https://www.npmjs.com/package/@interchain-kit/cosmostation-extension) | 27,753 | 1,621 | 855 |
| [@interchain-kit/store](https://www.npmjs.com/package/@interchain-kit/store) | 24,719 | 3,172 | 1,763 |
| [@interchain-kit/keplr-mobile](https://www.npmjs.com/package/@interchain-kit/keplr-mobile) | 19,619 | 731 | 387 |
| [@interchain-kit/coin98-extension](https://www.npmjs.com/package/@interchain-kit/coin98-extension) | 18,323 | 695 | 356 |
| [@interchain-kit/leap-mobile](https://www.npmjs.com/package/@interchain-kit/leap-mobile) | 18,306 | 709 | 348 |
| [@interchain-kit/cosmos-extension-metamask](https://www.npmjs.com/package/@interchain-kit/cosmos-extension-metamask) | 18,222 | 592 | 307 |
| [@interchain-kit/ledger](https://www.npmjs.com/package/@interchain-kit/ledger) | 17,177 | 838 | 362 |
| [@interchain-kit/mock-wallet](https://www.npmjs.com/package/@interchain-kit/mock-wallet) | 15,549 | 715 | 313 |
| [@interchain-kit/frontier-extension](https://www.npmjs.com/package/@interchain-kit/frontier-extension) | 15,260 | 622 | 323 |
| [@interchain-kit/leap-cosmos-extension-metamask](https://www.npmjs.com/package/@interchain-kit/leap-cosmos-extension-metamask) | 15,185 | 755 | 415 |
| [@interchain-kit/station-extension](https://www.npmjs.com/package/@interchain-kit/station-extension) | 15,046 | 628 | 332 |
| [@interchain-kit/galaxy-station-extension](https://www.npmjs.com/package/@interchain-kit/galaxy-station-extension) | 14,733 | 640 | 340 |
| [@interchain-kit/trust-extension](https://www.npmjs.com/package/@interchain-kit/trust-extension) | 13,600 | 629 | 356 |
| [@interchain-kit/xdefi-extension](https://www.npmjs.com/package/@interchain-kit/xdefi-extension) | 11,908 | 483 | 288 |
| [@interchain-kit/compass-extension](https://www.npmjs.com/package/@interchain-kit/compass-extension) | 9,900 | 497 | 289 |
| [@interchain-kit/metamask-extension](https://www.npmjs.com/package/@interchain-kit/metamask-extension) | 9,843 | 585 | 384 |
| [@interchain-kit/fin-extension](https://www.npmjs.com/package/@interchain-kit/fin-extension) | 8,714 | 452 | 278 |
| [@interchain-kit/exodus-extension](https://www.npmjs.com/package/@interchain-kit/exodus-extension) | 8,262 | 451 | 276 |
| [@interchain-kit/ninji-extension](https://www.npmjs.com/package/@interchain-kit/ninji-extension) | 6,950 | 438 | 272 |
| [@interchain-kit/shell-extension](https://www.npmjs.com/package/@interchain-kit/shell-extension) | 6,617 | 388 | 247 |
| [@interchain-kit/phantom-extension](https://www.npmjs.com/package/@interchain-kit/phantom-extension) | 3,568 | 333 | 249 |
| [@interchain-kit/backpack-extension](https://www.npmjs.com/package/@interchain-kit/backpack-extension) | 2,618 | 272 | 213 |
| [@interchain-kit/vultisig-extension](https://www.npmjs.com/package/@interchain-kit/vultisig-extension) | 2,371 | 271 | 226 |
| [@interchain-kit/solflare-extension](https://www.npmjs.com/package/@interchain-kit/solflare-extension) | 2,337 | 269 | 221 |

### interchain-ui

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 618,025 | 30,420 | 7,733 |
| [@interchain-ui/react](https://www.npmjs.com/package/@interchain-ui/react) | 579,416 | 23,966 | 6,303 |
| [@interchain-ui/vue](https://www.npmjs.com/package/@interchain-ui/vue) | 23,089 | 5,657 | 1,055 |
| [@interchain-ui/react-no-ssr](https://www.npmjs.com/package/@interchain-ui/react-no-ssr) | 13,218 | 714 | 349 |
| [@interweb-ui/cli](https://www.npmjs.com/package/@interweb-ui/cli) | 1,086 | 36 | 12 |
| *2 packages hidden (< 1,000 downloads)* | | | |

### osmosis

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 961,309 | 18,720 | 6,085 |
| [osmojs](https://www.npmjs.com/package/osmojs) | 816,668 | 15,524 | 4,834 |
| [osmo-query](https://www.npmjs.com/package/osmo-query) | 63,347 | 1,880 | 1,005 |
| [@osmonauts/math](https://www.npmjs.com/package/@osmonauts/math) | 43,404 | 327 | 77 |
| [@osmosis-labs/math](https://www.npmjs.com/package/@osmosis-labs/math) | 14,804 | 212 | 41 |
| [@osmosis-labs/pools](https://www.npmjs.com/package/@osmosis-labs/pools) | 8,614 | 227 | 34 |
| [@osmosis-labs/stores](https://www.npmjs.com/package/@osmosis-labs/stores) | 5,124 | 209 | 28 |
| [@osmosis-labs/proto-codecs](https://www.npmjs.com/package/@osmosis-labs/proto-codecs) | 5,008 | 70 | 10 |
| [osmojs-rc](https://www.npmjs.com/package/osmojs-rc) | 1,548 | 118 | 22 |
| *6 packages hidden (< 1,000 downloads)* | | | |

### starship

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 167,342 | 7,210 | 1,787 |
| [@starship-ci/client](https://www.npmjs.com/package/@starship-ci/client) | 53,510 | 2,266 | 565 |
| [@starship-ci/cli](https://www.npmjs.com/package/@starship-ci/cli) | 51,463 | 2,220 | 553 |
| [starshipjs](https://www.npmjs.com/package/starshipjs) | 50,274 | 1,899 | 447 |
| [@starship-ci/types](https://www.npmjs.com/package/@starship-ci/types) | 10,861 | 760 | 208 |
| [@starship-ci/generator](https://www.npmjs.com/package/@starship-ci/generator) | 1,234 | 65 | 14 |

### cosmology

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 584,956 | 14,007 | 3,160 |
| [interchain](https://www.npmjs.com/package/interchain) | 106,016 | 1,054 | 252 |
| [@cosmology/core](https://www.npmjs.com/package/@cosmology/core) | 61,206 | 1,435 | 380 |
| [cosmjs-utils](https://www.npmjs.com/package/cosmjs-utils) | 55,241 | 1,274 | 598 |
| [@cosmology/cli](https://www.npmjs.com/package/@cosmology/cli) | 44,419 | 676 | 182 |
| [cosmology](https://www.npmjs.com/package/cosmology) | 42,156 | 1,205 | 177 |
| [@cosmology-ui/react](https://www.npmjs.com/package/@cosmology-ui/react) | 32,969 | 531 | 98 |
| [@cosmology-ui/utils](https://www.npmjs.com/package/@cosmology-ui/utils) | 26,992 | 441 | 71 |
| [interchain-query](https://www.npmjs.com/package/interchain-query) | 23,963 | 328 | 57 |
| [thorchain](https://www.npmjs.com/package/thorchain) | 14,668 | 410 | 76 |
| [@cosmonauts/osmosis](https://www.npmjs.com/package/@cosmonauts/osmosis) | 9,986 | 623 | 151 |
| [@cosmonauts/telescope](https://www.npmjs.com/package/@cosmonauts/telescope) | 9,630 | 260 | 52 |
| [@osmonauts/osmosis](https://www.npmjs.com/package/@osmonauts/osmosis) | 7,201 | 292 | 57 |
| [@osmonauts/babel](https://www.npmjs.com/package/@osmonauts/babel) | 6,517 | 135 | 32 |
| [create-cosmwasm-app](https://www.npmjs.com/package/create-cosmwasm-app) | 6,284 | 102 | 17 |
| [@cosmology/cosmos-registry](https://www.npmjs.com/package/@cosmology/cosmos-registry) | 6,233 | 168 | 49 |
| [@pyramation/crypto-keys](https://www.npmjs.com/package/@pyramation/crypto-keys) | 5,859 | 69 | 20 |
| [@pyramation/crypto-coins](https://www.npmjs.com/package/@pyramation/crypto-coins) | 4,956 | 62 | 20 |
| [@pyramation/crypto-networks](https://www.npmjs.com/package/@pyramation/crypto-networks) | 4,620 | 56 | 19 |
| [stargaze-zone](https://www.npmjs.com/package/stargaze-zone) | 4,440 | 69 | 4 |
| [dydx](https://www.npmjs.com/package/dydx) | 3,540 | 33 | 7 |
| [cosmscript](https://www.npmjs.com/package/cosmscript) | 3,539 | 48 | 7 |
| [@cosmology-ui/chain-dropdown](https://www.npmjs.com/package/@cosmology-ui/chain-dropdown) | 3,335 | 96 | 15 |
| [@cosmology-ui/theme](https://www.npmjs.com/package/@cosmology-ui/theme) | 3,333 | 96 | 18 |
| [@cosmology-ui/connect-modal](https://www.npmjs.com/package/@cosmology-ui/connect-modal) | 3,282 | 102 | 16 |
| [@cosmology-ui/copy-address-button](https://www.npmjs.com/package/@cosmology-ui/copy-address-button) | 3,263 | 104 | 19 |
| [@cosmology-ui/buttons](https://www.npmjs.com/package/@cosmology-ui/buttons) | 3,262 | 99 | 19 |
| [@osmonauts/ast-gen](https://www.npmjs.com/package/@osmonauts/ast-gen) | 3,256 | 61 | 19 |
| [@cosmology-ui/base](https://www.npmjs.com/package/@cosmology-ui/base) | 3,180 | 87 | 16 |
| [@cosmology-ui/animation](https://www.npmjs.com/package/@cosmology-ui/animation) | 3,164 | 98 | 16 |
| [@pyramation/crypto-cli](https://www.npmjs.com/package/@pyramation/crypto-cli) | 2,983 | 71 | 21 |
| [@cosmology-ui/swap](https://www.npmjs.com/package/@cosmology-ui/swap) | 2,901 | 94 | 17 |
| [@cosmonauts/ast-gen](https://www.npmjs.com/package/@cosmonauts/ast-gen) | 2,551 | 87 | 12 |
| [badkidsjs](https://www.npmjs.com/package/badkidsjs) | 2,487 | 68 | 8 |
| [@cosmonauts/protobuf](https://www.npmjs.com/package/@cosmonauts/protobuf) | 2,414 | 88 | 15 |
| [@cosmology/react](https://www.npmjs.com/package/@cosmology/react) | 1,999 | 61 | 18 |
| [@cosmology/protobufs](https://www.npmjs.com/package/@cosmology/protobufs) | 1,942 | 91 | 15 |
| [dexmos](https://www.npmjs.com/package/dexmos) | 1,940 | 36 | 7 |
| [@pyramation/cosmos-registry](https://www.npmjs.com/package/@pyramation/cosmos-registry) | 1,889 | 52 | 14 |
| [@uni-sign/cosmos-msgs](https://www.npmjs.com/package/@uni-sign/cosmos-msgs) | 1,846 | 133 | 17 |
| [@cosmology/ts-codegen-types](https://www.npmjs.com/package/@cosmology/ts-codegen-types) | 1,708 | 57 | 10 |
| [chain-registry-utils](https://www.npmjs.com/package/chain-registry-utils) | 1,620 | 33 | 6 |
| [@uni-sign/types](https://www.npmjs.com/package/@uni-sign/types) | 1,601 | 84 | 13 |
| [@uni-sign/cosmos](https://www.npmjs.com/package/@uni-sign/cosmos) | 1,599 | 119 | 9 |
| [@uni-sign/cosmos-query](https://www.npmjs.com/package/@uni-sign/cosmos-query) | 1,592 | 121 | 13 |
| [@cosmology/cosmjs](https://www.npmjs.com/package/@cosmology/cosmjs) | 1,583 | 92 | 20 |
| [cosmoscript](https://www.npmjs.com/package/cosmoscript) | 1,530 | 87 | 9 |
| [@uni-sign/utils](https://www.npmjs.com/package/@uni-sign/utils) | 1,486 | 88 | 16 |
| [mesh-security](https://www.npmjs.com/package/mesh-security) | 1,448 | 39 | 6 |
| [@cosmonauts/cosmos](https://www.npmjs.com/package/@cosmonauts/cosmos) | 1,410 | 94 | 15 |
| [teslapi](https://www.npmjs.com/package/teslapi) | 1,408 | 46 | 6 |
| [teritorijs](https://www.npmjs.com/package/teritorijs) | 1,324 | 88 | 5 |
| [teritori](https://www.npmjs.com/package/teritori) | 1,172 | 76 | 5 |
| [@uni-sign/auth](https://www.npmjs.com/package/@uni-sign/auth) | 1,119 | 84 | 8 |
| [cpbf](https://www.npmjs.com/package/cpbf) | 1,115 | 29 | 5 |
| [@uni-sign/ethereum](https://www.npmjs.com/package/@uni-sign/ethereum) | 1,098 | 96 | 10 |
| [@cosmonauts/cosmos-msgs](https://www.npmjs.com/package/@cosmonauts/cosmos-msgs) | 1,090 | 115 | 12 |
| [@pyramation/osmojs](https://www.npmjs.com/package/@pyramation/osmojs) | 1,037 | 78 | 6 |
| [connect-interchain](https://www.npmjs.com/package/connect-interchain) | 1,033 | 121 | 46 |
| [cosmos-connect](https://www.npmjs.com/package/cosmos-connect) | 1,001 | 57 | 7 |
| *50 packages hidden (< 1,000 downloads)* | | | |

### stride

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 39,241 | 544 | 93 |
| [stridejs](https://www.npmjs.com/package/stridejs) | 39,241 | 544 | 93 |

### juno

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 48,959 | 784 | 152 |
| [juno-network](https://www.npmjs.com/package/juno-network) | 39,833 | 538 | 109 |
| [@juno-network/assets](https://www.npmjs.com/package/@juno-network/assets) | 9,126 | 246 | 43 |

### stargaze

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 36,159 | 891 | 110 |
| [stargazejs](https://www.npmjs.com/package/stargazejs) | 23,547 | 242 | 34 |
| [@stargaze-zone/contracts](https://www.npmjs.com/package/@stargaze-zone/contracts) | 5,154 | 236 | 37 |
| [@stargaze-zone/chain](https://www.npmjs.com/package/@stargaze-zone/chain) | 4,649 | 157 | 25 |
| [stargaze-query](https://www.npmjs.com/package/stargaze-query) | 2,809 | 256 | 14 |

### dydx

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 4,517,395 | 366,238 | 86,510 |
| [@dydxprotocol/v4-client-js](https://www.npmjs.com/package/@dydxprotocol/v4-client-js) | 4,517,395 | 366,238 | 86,510 |

### chain

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 14,861 | 698 | 338 |
| [@juno-network/swap](https://www.npmjs.com/package/@juno-network/swap) | 5,187 | 187 | 52 |
| [akashjs](https://www.npmjs.com/package/akashjs) | 4,228 | 115 | 41 |
| [autosmosis](https://www.npmjs.com/package/autosmosis) | 1,715 | 33 | 9 |
| [kavajs](https://www.npmjs.com/package/kavajs) | 1,194 | 48 | 10 |
| [eve-network](https://www.npmjs.com/package/eve-network) | 1,045 | 39 | 7 |
| *3 packages hidden (< 1,000 downloads)* | | | |

### create-cosmos-app

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 22,571 | 569 | 49 |
| [create-cosmos-app](https://www.npmjs.com/package/create-cosmos-app) | 19,318 | 420 | 30 |
| [create-interchain-app](https://www.npmjs.com/package/create-interchain-app) | 3,253 | 149 | 19 |



---

### Thank You 💖

To the amazing Constructive community: thank you for being part of our journey. We're taking everything you love to the next level—and we're thrilled to have you with us.

Let's build the future, together. 🚀

## Understanding Downloads

Download statistics represent far more than direct end-user adoption. Our numbers reflect infrastructure integration, CI/CD pipelines, and a multi-layered software distribution chain. Major platforms like Supabase and enterprise frameworks build systems on top of our tools, driving millions of downloads. Additionally, since some of our npm modules depend on each other, some downloads compound across the ecosystem—when one package is pulled as a dependency, both the parent and child can contribute to the count.

This means download figures represent cumulative usage across many layers. Since we're many layers up the software distribution chain, individual developers may be entirely unaware our software powers their experience. Yet despite this complexity, these numbers serve as a meaningful signal of genuine interest and adoption. They tell us which tools developers and platforms value most, and which areas are garnering real traction—the kind of validation that motivates us to keep building.## Credits

**🛠 Built by the [Constructive](https://constructive.io) team — creators of modular Postgres tooling for secure, composable backends. If you like our work, contribute on [GitHub](https://github.com/constructive-io).**

## Disclaimer

AS DESCRIBED IN THE LICENSES, THE SOFTWARE IS PROVIDED "AS IS", AT YOUR OWN RISK, AND WITHOUT WARRANTIES OF ANY KIND.

No developer or entity involved in creating this software will be liable for any claims or damages whatsoever associated with your use, inability to use, or your interaction with other users of the code, including any direct, indirect, incidental, special, exemplary, punitive or consequential damages, or loss of profits, cryptocurrencies, tokens, or anything else of value.


<!-- README.md automatically generated on 2026-12-03T09:38:22.624Z from lib-count repository with latest download stats -->
