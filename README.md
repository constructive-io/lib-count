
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
| **Total** | 412,799,234 | 87,061,773 | 21,373,694 |
| Database | 300,945,069 | 79,286,296 | 20,089,858 |
| Chain | 77,206,109 | 2,385,333 | 456,524 |
| Utilities | 34,648,056 | 5,390,144 | 827,312 |

_Weekly and monthly are the last 7 and 30 days of npm data, through 2026-12-13._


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
| _Total_ | 246,594,094 | 66,971,069 | 17,467,161 |
| [@pgsql/types](https://www.npmjs.com/package/@pgsql/types) | 66,989,177 | 23,974,074 | 6,685,021 |
| [libpg-query](https://www.npmjs.com/package/libpg-query) | 58,015,220 | 20,260,385 | 5,837,767 |
| [pgsql-deparser](https://www.npmjs.com/package/pgsql-deparser) | 27,861,559 | 4,958,466 | 1,229,628 |
| [pgsql-parser](https://www.npmjs.com/package/pgsql-parser) | 18,225,343 | 2,556,707 | 699,814 |
| [@libpg-query/parser](https://www.npmjs.com/package/@libpg-query/parser) | 14,335,517 | 4,038,570 | 956,173 |
| [@launchql/protobufjs](https://www.npmjs.com/package/@launchql/protobufjs) | 13,763,214 | 2,958,848 | 600,770 |
| [@pgsql/traverse](https://www.npmjs.com/package/@pgsql/traverse) | 10,257,069 | 2,269,708 | 494,781 |
| [pg-proto-parser](https://www.npmjs.com/package/pg-proto-parser) | 10,122,982 | 2,021,200 | 337,492 |
| [pgsql-enums](https://www.npmjs.com/package/pgsql-enums) | 7,662,993 | 24,755 | 5,852 |
| [@pgsql/enums](https://www.npmjs.com/package/@pgsql/enums) | 1,100,240 | 129,837 | 50,755 |
| [@pgsql/utils](https://www.npmjs.com/package/@pgsql/utils) | 920,328 | 101,839 | 16,989 |
| [pg-env](https://www.npmjs.com/package/pg-env) | 797,575 | 122,588 | 17,202 |
| [pg-cache](https://www.npmjs.com/package/pg-cache) | 715,042 | 98,849 | 15,850 |
| [csv-to-pg](https://www.npmjs.com/package/csv-to-pg) | 624,380 | 81,485 | 11,854 |
| [graphile-settings](https://www.npmjs.com/package/graphile-settings) | 521,566 | 101,851 | 15,965 |
| [graphile-postgis](https://www.npmjs.com/package/graphile-postgis) | 463,695 | 96,159 | 16,274 |
| [graphile-i18n](https://www.npmjs.com/package/graphile-i18n) | 440,373 | 94,910 | 15,636 |
| [gql-ast](https://www.npmjs.com/package/gql-ast) | 422,415 | 79,281 | 11,608 |
| [graphile-cache](https://www.npmjs.com/package/graphile-cache) | 403,311 | 68,993 | 10,705 |
| [pg-query-context](https://www.npmjs.com/package/pg-query-context) | 393,143 | 80,187 | 11,860 |
| [@pgpmjs/transform](https://www.npmjs.com/package/@pgpmjs/transform) | 371,403 | 100,309 | 15,086 |
| [pg-ast](https://www.npmjs.com/package/pg-ast) | 366,519 | 69,285 | 7,127 |
| [@pgpmjs/ast](https://www.npmjs.com/package/@pgpmjs/ast) | 355,503 | 103,861 | 14,909 |
| [@constructive-io/errors](https://www.npmjs.com/package/@constructive-io/errors) | 349,341 | 104,140 | 17,980 |
| [pgsql-test](https://www.npmjs.com/package/pgsql-test) | 341,706 | 65,012 | 10,048 |
| [@agentic-kit/ollama](https://www.npmjs.com/package/@agentic-kit/ollama) | 338,134 | 50,053 | 4,144 |
| [graphile-plugin-utils](https://www.npmjs.com/package/graphile-plugin-utils) | 328,487 | 81,292 | 11,846 |
| [graphile-history](https://www.npmjs.com/package/graphile-history) | 313,895 | 92,442 | 15,210 |
| [graphile-upload-plugin](https://www.npmjs.com/package/graphile-upload-plugin) | 310,248 | 3,501 | 840 |
| [@pgpmjs/naming-spec](https://www.npmjs.com/package/@pgpmjs/naming-spec) | 307,677 | 83,965 | 9,858 |
| [@pgpmjs/slice](https://www.npmjs.com/package/@pgpmjs/slice) | 304,343 | 86,352 | 13,357 |
| [@agentic-kit/protocol](https://www.npmjs.com/package/@agentic-kit/protocol) | 303,867 | 49,597 | 4,156 |
| [@pgsql/parser](https://www.npmjs.com/package/@pgsql/parser) | 299,713 | 66,051 | 15,009 |
| [@pyramation/postgraphile-plugin-fulltext-filter](https://www.npmjs.com/package/@pyramation/postgraphile-plugin-fulltext-filter) | 297,391 | 10,069 | 2,596 |
| [graphile-meta](https://www.npmjs.com/package/graphile-meta) | 295,626 | 82,782 | 11,674 |
| [@pgsql/transform](https://www.npmjs.com/package/@pgsql/transform) | 287,885 | 80,470 | 10,762 |
| [@pgsql/semantics](https://www.npmjs.com/package/@pgsql/semantics) | 282,860 | 83,487 | 10,575 |
| [@constructive-io/coerce](https://www.npmjs.com/package/@constructive-io/coerce) | 280,011 | 93,102 | 13,403 |
| [@pgpmjs/bundle](https://www.npmjs.com/package/@pgpmjs/bundle) | 279,142 | 75,975 | 11,893 |
| [@pgpmjs/traverse](https://www.npmjs.com/package/@pgpmjs/traverse) | 278,858 | 75,780 | 11,837 |
| [@pgpmjs/diff](https://www.npmjs.com/package/@pgpmjs/diff) | 278,356 | 86,508 | 13,484 |
| [query-spec](https://www.npmjs.com/package/query-spec) | 273,672 | 69,700 | 8,339 |
| [@pgsql/scripts](https://www.npmjs.com/package/@pgsql/scripts) | 252,100 | 77,439 | 9,806 |
| [skitch-utils](https://www.npmjs.com/package/skitch-utils) | 214,371 | 10,326 | 2,802 |
| [graphile-storage-registry](https://www.npmjs.com/package/graphile-storage-registry) | 205,399 | 79,201 | 11,311 |
| [@pgql/parse](https://www.npmjs.com/package/@pgql/parse) | 190,986 | 322 | 42 |
| [graphile-function-bindings](https://www.npmjs.com/package/graphile-function-bindings) | 179,211 | 57,035 | 7,419 |
| [graphile-test](https://www.npmjs.com/package/graphile-test) | 152,719 | 28,109 | 4,636 |
| [skitch](https://www.npmjs.com/package/skitch) | 137,210 | 3,590 | 2,116 |
| [introspectron](https://www.npmjs.com/package/introspectron) | 134,814 | 23,983 | 5,240 |
| [safegres](https://www.npmjs.com/package/safegres) | 134,724 | 47,322 | 6,436 |
| [@pgsql/lint](https://www.npmjs.com/package/@pgsql/lint) | 120,808 | 45,969 | 4,445 |
| [@launchql/mjml](https://www.npmjs.com/package/@launchql/mjml) | 118,251 | 309 | 62 |
| [@launchql/styled-email](https://www.npmjs.com/package/@launchql/styled-email) | 118,017 | 303 | 55 |
| [graphile-scoped-introspection](https://www.npmjs.com/package/graphile-scoped-introspection) | 112,898 | 56,555 | 7,463 |
| [@agentic-kit/metering](https://www.npmjs.com/package/@agentic-kit/metering) | 107,375 | 77,861 | 11,210 |
| [agentic-server](https://www.npmjs.com/package/agentic-server) | 98,316 | 32,206 | 3,175 |
| [@constructive-io/eslint-config](https://www.npmjs.com/package/@constructive-io/eslint-config) | 97,581 | 37,075 | 2,477 |
| [graphile-query](https://www.npmjs.com/package/graphile-query) | 97,010 | 10,638 | 1,321 |
| [@launchql/cli](https://www.npmjs.com/package/@launchql/cli) | 92,296 | 3,713 | 2,218 |
| [pg-codegen](https://www.npmjs.com/package/pg-codegen) | 90,076 | 22,683 | 5,164 |
| [@agentic-kit/pi](https://www.npmjs.com/package/@agentic-kit/pi) | 80,425 | 34,050 | 5,290 |
| [supabase-test](https://www.npmjs.com/package/supabase-test) | 74,526 | 10,811 | 1,735 |
| [@agentic-kit/db-tools](https://www.npmjs.com/package/@agentic-kit/db-tools) | 71,666 | 36,328 | 6,989 |
| [@pgpmjs/import](https://www.npmjs.com/package/@pgpmjs/import) | 67,759 | 22,946 | 4,953 |
| [@agentic-kit/run-log](https://www.npmjs.com/package/@agentic-kit/run-log) | 66,236 | 26,272 | 2,170 |
| [@launchql/graphql-testing](https://www.npmjs.com/package/@launchql/graphql-testing) | 62,297 | 1,963 | 1,171 |
| [drizzle-orm-test](https://www.npmjs.com/package/drizzle-orm-test) | 60,933 | 9,842 | 2,468 |
| [graphile-search-plugin](https://www.npmjs.com/package/graphile-search-plugin) | 60,147 | 1,312 | 811 |
| [@agentic-kit/anthropic](https://www.npmjs.com/package/@agentic-kit/anthropic) | 56,853 | 20,786 | 1,081 |
| [@agentic-kit/openai](https://www.npmjs.com/package/@agentic-kit/openai) | 56,283 | 20,841 | 1,747 |
| [graphile-simple-inflector](https://www.npmjs.com/package/graphile-simple-inflector) | 54,922 | 1,042 | 587 |
| [graphile-meta-schema](https://www.npmjs.com/package/graphile-meta-schema) | 54,920 | 1,134 | 619 |
| [@agentic-kit/harness](https://www.npmjs.com/package/@agentic-kit/harness) | 52,057 | 23,278 | 3,491 |
| [@agentic-kit/pi-host](https://www.npmjs.com/package/@agentic-kit/pi-host) | 50,054 | 31,555 | 5,001 |
| [pg-query-string](https://www.npmjs.com/package/pg-query-string) | 48,746 | 2,322 | 318 |
| [skitch-templates](https://www.npmjs.com/package/skitch-templates) | 47,909 | 1,454 | 953 |
| [@launchql/types](https://www.npmjs.com/package/@launchql/types) | 47,857 | 1,212 | 583 |
| [@decryption/hashes](https://www.npmjs.com/package/@decryption/hashes) | 47,018 | 18,066 | 685 |
| [@launchql/server-utils](https://www.npmjs.com/package/@launchql/server-utils) | 45,690 | 991 | 458 |
| [@launchql/server](https://www.npmjs.com/package/@launchql/server) | 45,381 | 1,613 | 878 |
| [@agentic-kit/run-log-client](https://www.npmjs.com/package/@agentic-kit/run-log-client) | 45,245 | 23,500 | 1,728 |
| [@agentic-kit/agent](https://www.npmjs.com/package/@agentic-kit/agent) | 44,335 | 17,486 | 734 |
| [@constructive-db/machine-protocol](https://www.npmjs.com/package/@constructive-db/machine-protocol) | 42,118 | 22,565 | 1,543 |
| [@pgpmjs/pglite-adapter](https://www.npmjs.com/package/@pgpmjs/pglite-adapter) | 41,521 | 12,302 | 2,825 |
| [@launchql/explorer](https://www.npmjs.com/package/@launchql/explorer) | 40,894 | 2,065 | 1,087 |
| [@launchql/core](https://www.npmjs.com/package/@launchql/core) | 40,451 | 912 | 484 |
| [@agentic-kit/chat](https://www.npmjs.com/package/@agentic-kit/chat) | 40,150 | 17,141 | 674 |
| [@launchql/env](https://www.npmjs.com/package/@launchql/env) | 40,003 | 584 | 300 |
| [pglite-test](https://www.npmjs.com/package/pglite-test) | 37,673 | 10,798 | 2,251 |
| [@launchql/db-testing](https://www.npmjs.com/package/@launchql/db-testing) | 35,722 | 1,012 | 549 |
| [@agentic-kit/cli](https://www.npmjs.com/package/@agentic-kit/cli) | 35,314 | 11,496 | 1,692 |
| [@launchql/logger](https://www.npmjs.com/package/@launchql/logger) | 35,163 | 432 | 222 |
| [@constructive-io/graphql-dev-server](https://www.npmjs.com/package/@constructive-io/graphql-dev-server) | 34,999 | 10,564 | 1,246 |
| [skitch-testing](https://www.npmjs.com/package/skitch-testing) | 34,923 | 1,141 | 752 |
| [graphile-plugin-connection-filter-postgis](https://www.npmjs.com/package/graphile-plugin-connection-filter-postgis) | 34,085 | 1,188 | 713 |
| [@launchql/postmaster](https://www.npmjs.com/package/@launchql/postmaster) | 31,922 | 226 | 66 |
| [graphile-plugin-connection-filter](https://www.npmjs.com/package/graphile-plugin-connection-filter) | 31,508 | 1,010 | 567 |
| [@launchql/templatizer](https://www.npmjs.com/package/@launchql/templatizer) | 31,223 | 607 | 326 |
| [graphile-plugin-fulltext-filter](https://www.npmjs.com/package/graphile-plugin-fulltext-filter) | 29,586 | 1,001 | 558 |
| [graphile-pg-type-mappings](https://www.npmjs.com/package/graphile-pg-type-mappings) | 29,269 | 1,119 | 728 |
| [@launchql/db-utils](https://www.npmjs.com/package/@launchql/db-utils) | 28,504 | 876 | 515 |
| [@agentic-kit/run-log-gate](https://www.npmjs.com/package/@agentic-kit/run-log-gate) | 27,249 | 19,815 | 2,753 |
| [pg-query-native-latest](https://www.npmjs.com/package/pg-query-native-latest) | 26,994 | 106 | 28 |
| [@launchql/s3-streamer](https://www.npmjs.com/package/@launchql/s3-streamer) | 26,124 | 932 | 344 |
| [@constructive-io/site-deploy](https://www.npmjs.com/package/@constructive-io/site-deploy) | 26,086 | 16,089 | 456 |
| [@agentic-kit/dsh](https://www.npmjs.com/package/@agentic-kit/dsh) | 26,044 | 11,110 | 1,894 |
| [@launchql/db-migrate](https://www.npmjs.com/package/@launchql/db-migrate) | 25,899 | 924 | 559 |
| [@pgpm/errors](https://www.npmjs.com/package/@pgpm/errors) | 25,086 | 10,927 | 960 |
| [@agentic-kit/agent-conversation](https://www.npmjs.com/package/@agentic-kit/agent-conversation) | 24,523 | 16,927 | 684 |
| [@agentic-kit/permissions](https://www.npmjs.com/package/@agentic-kit/permissions) | 24,425 | 19,712 | 1,376 |
| [@launchql/db-templates](https://www.npmjs.com/package/@launchql/db-templates) | 23,560 | 886 | 485 |
| [@launchql/content-type-stream](https://www.npmjs.com/package/@launchql/content-type-stream) | 23,152 | 601 | 222 |
| [@launchql/upload-names](https://www.npmjs.com/package/@launchql/upload-names) | 22,005 | 434 | 200 |
| [postgraphile-derived-upload-field](https://www.npmjs.com/package/postgraphile-derived-upload-field) | 20,238 | 147 | 53 |
| [@pgpm/function-resolution](https://www.npmjs.com/package/@pgpm/function-resolution) | 17,706 | 4,347 | 384 |
| [@pgpm/app-scope](https://www.npmjs.com/package/@pgpm/app-scope) | 17,305 | 4,198 | 353 |
| [@launchql/url-domains](https://www.npmjs.com/package/@launchql/url-domains) | 17,240 | 490 | 277 |
| [@pgpmjs/portability](https://www.npmjs.com/package/@pgpmjs/portability) | 17,085 | 5,403 | 893 |
| [@constructive-db/catalog](https://www.npmjs.com/package/@constructive-db/catalog) | 17,016 | 3,755 | 401 |
| [@constructive-db/routing](https://www.npmjs.com/package/@constructive-db/routing) | 16,264 | 3,704 | 347 |
| [@constructive-db/routing-platform](https://www.npmjs.com/package/@constructive-db/routing-platform) | 16,055 | 3,708 | 365 |
| [skitch-template](https://www.npmjs.com/package/skitch-template) | 15,749 | 487 | 323 |
| [@launchql/db-transform](https://www.npmjs.com/package/@launchql/db-transform) | 15,355 | 366 | 178 |
| [@launchql/ext-verify](https://www.npmjs.com/package/@launchql/ext-verify) | 15,044 | 531 | 316 |
| [@launchql/ext-types](https://www.npmjs.com/package/@launchql/ext-types) | 15,004 | 580 | 365 |
| [@launchql/ext-defaults](https://www.npmjs.com/package/@launchql/ext-defaults) | 14,744 | 528 | 315 |
| [@launchql/ext-default-roles](https://www.npmjs.com/package/@launchql/ext-default-roles) | 14,742 | 586 | 369 |
| [@launchql/graphile-settings](https://www.npmjs.com/package/@launchql/graphile-settings) | 14,424 | 1,065 | 613 |
| [@launchql/ext-measurements](https://www.npmjs.com/package/@launchql/ext-measurements) | 14,334 | 476 | 262 |
| [@launchql/ext-jobs](https://www.npmjs.com/package/@launchql/ext-jobs) | 14,105 | 519 | 314 |
| [@launchql/base32](https://www.npmjs.com/package/@launchql/base32) | 13,695 | 576 | 338 |
| [@launchql/inflection](https://www.npmjs.com/package/@launchql/inflection) | 13,565 | 551 | 343 |
| [graphile-column-privileges-mutations](https://www.npmjs.com/package/graphile-column-privileges-mutations) | 13,559 | 335 | 153 |
| [@launchql/totp](https://www.npmjs.com/package/@launchql/totp) | 13,236 | 473 | 282 |
| [@launchql/codegen](https://www.npmjs.com/package/@launchql/codegen) | 13,102 | 1,127 | 641 |
| [@constructive-db/apps](https://www.npmjs.com/package/@constructive-db/apps) | 12,963 | 2,838 | 296 |
| [@launchql/faker](https://www.npmjs.com/package/@launchql/faker) | 12,910 | 541 | 338 |
| [agentic-kit](https://www.npmjs.com/package/agentic-kit) | 12,795 | 2,949 | 754 |
| [@launchql/db-template](https://www.npmjs.com/package/@launchql/db-template) | 12,396 | 287 | 126 |
| [@launchql/ext-jobs-queue](https://www.npmjs.com/package/@launchql/ext-jobs-queue) | 12,163 | 457 | 271 |
| [@launchql/react](https://www.npmjs.com/package/@launchql/react) | 12,114 | 1,036 | 660 |
| [@launchql/ext-jwt-claims](https://www.npmjs.com/package/@launchql/ext-jwt-claims) | 12,067 | 497 | 316 |
| [@launchql/ext-achievements](https://www.npmjs.com/package/@launchql/ext-achievements) | 11,586 | 437 | 260 |
| [@launchql/proto-cli](https://www.npmjs.com/package/@launchql/proto-cli) | 9,653 | 792 | 511 |
| [skitch-transform](https://www.npmjs.com/package/skitch-transform) | 9,450 | 318 | 209 |
| [@launchql/ext-stamps](https://www.npmjs.com/package/@launchql/ext-stamps) | 9,271 | 347 | 203 |
| [@launchql/ext-uuid](https://www.npmjs.com/package/@launchql/ext-uuid) | 9,234 | 357 | 209 |
| [@launchql/db-env](https://www.npmjs.com/package/@launchql/db-env) | 8,987 | 192 | 70 |
| [pg-utils](https://www.npmjs.com/package/pg-utils) | 8,921 | 223 | 152 |
| [graphile-gen](https://www.npmjs.com/package/graphile-gen) | 8,692 | 375 | 231 |
| [@launchql/protobufjs-cli](https://www.npmjs.com/package/@launchql/protobufjs-cli) | 8,446 | 810 | 196 |
| [@constructive-db/machine-runner](https://www.npmjs.com/package/@constructive-db/machine-runner) | 8,416 | 5,902 | 267 |
| [@launchql/s3-utils](https://www.npmjs.com/package/@launchql/s3-utils) | 8,324 | 327 | 177 |
| [@agentic-kit/session](https://www.npmjs.com/package/@agentic-kit/session) | 8,296 | 8,296 | 4,251 |
| [@constructive-db/agent-cli](https://www.npmjs.com/package/@constructive-db/agent-cli) | 7,880 | 5,826 | 219 |
| [@agentic-kit/react](https://www.npmjs.com/package/@agentic-kit/react) | 7,873 | 1,207 | 129 |
| [@launchql/ext-utils](https://www.npmjs.com/package/@launchql/ext-utils) | 7,766 | 266 | 155 |
| [skitch-types](https://www.npmjs.com/package/skitch-types) | 7,669 | 271 | 182 |
| [@pgsql/transform-ast](https://www.npmjs.com/package/@pgsql/transform-ast) | 7,650 | 3,153 | 834 |
| [@launchql/utils](https://www.npmjs.com/package/@launchql/utils) | 7,613 | 347 | 196 |
| [@constructive-io/data](https://www.npmjs.com/package/@constructive-io/data) | 7,486 | 2,996 | 490 |
| [@launchql/openfaas-job-worker](https://www.npmjs.com/package/@launchql/openfaas-job-worker) | 7,197 | 240 | 134 |
| [skitch-path](https://www.npmjs.com/package/skitch-path) | 6,914 | 203 | 118 |
| [@launchql/migrate](https://www.npmjs.com/package/@launchql/migrate) | 5,024 | 481 | 203 |
| [@constructive-io/schema-builder](https://www.npmjs.com/package/@constructive-io/schema-builder) | 4,942 | 1,993 | 149 |
| [@launchql/query](https://www.npmjs.com/package/@launchql/query) | 4,791 | 367 | 228 |
| [@constructive-io/protobufjs](https://www.npmjs.com/package/@constructive-io/protobufjs) | 4,668 | 4,668 | 649 |
| [@launchql/graphile-query](https://www.npmjs.com/package/@launchql/graphile-query) | 4,608 | 291 | 164 |
| [@agentic-kit/mcp](https://www.npmjs.com/package/@agentic-kit/mcp) | 4,541 | 4,541 | 2,402 |
| [@constructive-db/infra-platform](https://www.npmjs.com/package/@constructive-db/infra-platform) | 4,493 | 204 | 62 |
| [@agentic-kit/command](https://www.npmjs.com/package/@agentic-kit/command) | 4,471 | 4,471 | 2,344 |
| [@constructive-db/compute](https://www.npmjs.com/package/@constructive-db/compute) | 4,361 | 235 | 78 |
| [skitch-prompt](https://www.npmjs.com/package/skitch-prompt) | 4,361 | 164 | 99 |
| [skitch-env](https://www.npmjs.com/package/skitch-env) | 4,330 | 160 | 90 |
| [@constructive-db/compute-platform](https://www.npmjs.com/package/@constructive-db/compute-platform) | 4,277 | 234 | 93 |
| [@constructive-db/platform-schema](https://www.npmjs.com/package/@constructive-db/platform-schema) | 4,241 | 233 | 56 |
| [skitch-ext-utilities](https://www.npmjs.com/package/skitch-ext-utilities) | 4,238 | 49 | 24 |
| [@constructive-db/infra](https://www.npmjs.com/package/@constructive-db/infra) | 4,204 | 221 | 75 |
| [skitch-ext-verify](https://www.npmjs.com/package/skitch-ext-verify) | 4,153 | 49 | 25 |
| [@launchql/openfaas-job-fn](https://www.npmjs.com/package/@launchql/openfaas-job-fn) | 4,131 | 150 | 89 |
| [skitch-ext-defaults](https://www.npmjs.com/package/skitch-ext-defaults) | 4,070 | 48 | 26 |
| [@launchql/client](https://www.npmjs.com/package/@launchql/client) | 4,040 | 372 | 239 |
| [@launchql/orm](https://www.npmjs.com/package/@launchql/orm) | 3,866 | 398 | 280 |
| [graphile-gen-js](https://www.npmjs.com/package/graphile-gen-js) | 3,846 | 182 | 104 |
| [launchql-test](https://www.npmjs.com/package/launchql-test) | 3,827 | 313 | 205 |
| [@launchql/query-builder](https://www.npmjs.com/package/@launchql/query-builder) | 3,759 | 442 | 308 |
| [@launchql/job-utils](https://www.npmjs.com/package/@launchql/job-utils) | 3,677 | 146 | 75 |
| [skitch-extension-verify](https://www.npmjs.com/package/skitch-extension-verify) | 3,538 | 93 | 54 |
| [@launchql/openfaas-job-service](https://www.npmjs.com/package/@launchql/openfaas-job-service) | 3,471 | 124 | 70 |
| [@launchql/job-worker](https://www.npmjs.com/package/@launchql/job-worker) | 3,470 | 168 | 98 |
| [@launchql/job-scheduler](https://www.npmjs.com/package/@launchql/job-scheduler) | 3,302 | 196 | 131 |
| [skitch-install](https://www.npmjs.com/package/skitch-install) | 3,242 | 109 | 66 |
| [skitch-extension-utils](https://www.npmjs.com/package/skitch-extension-utils) | 3,228 | 94 | 53 |
| [@launchql/job-pg](https://www.npmjs.com/package/@launchql/job-pg) | 3,038 | 146 | 92 |
| [agentic-db](https://www.npmjs.com/package/agentic-db) | 2,990 | 335 | 179 |
| [skitch-extension-defaults](https://www.npmjs.com/package/skitch-extension-defaults) | 2,867 | 81 | 45 |
| [skitch-extension-jobs](https://www.npmjs.com/package/skitch-extension-jobs) | 2,778 | 92 | 52 |
| [@agentic-db/sdk](https://www.npmjs.com/package/@agentic-db/sdk) | 2,716 | 220 | 110 |
| [@decryption/cli](https://www.npmjs.com/package/@decryption/cli) | 2,546 | 1,647 | 94 |
| [launchql-client](https://www.npmjs.com/package/launchql-client) | 2,537 | 114 | 64 |
| [skitch-extension-default-roles](https://www.npmjs.com/package/skitch-extension-default-roles) | 2,497 | 79 | 49 |
| [@agentic-kit/pi-embed](https://www.npmjs.com/package/@agentic-kit/pi-embed) | 2,409 | 97 | 31 |
| [@decryption/wallet](https://www.npmjs.com/package/@decryption/wallet) | 2,340 | 1,157 | 90 |
| [@constructive-db/scope](https://www.npmjs.com/package/@constructive-db/scope) | 2,313 | 187 | 63 |
| [@agentic-db/services](https://www.npmjs.com/package/@agentic-db/services) | 2,246 | 220 | 122 |
| [@decryption/bip39](https://www.npmjs.com/package/@decryption/bip39) | 2,213 | 1,103 | 117 |
| [@agentic-kit/pi-ext-run-log](https://www.npmjs.com/package/@agentic-kit/pi-ext-run-log) | 2,188 | 82 | 27 |
| [@decryption/core](https://www.npmjs.com/package/@decryption/core) | 2,107 | 1,629 | 58 |
| [@constructive-db/remote](https://www.npmjs.com/package/@constructive-db/remote) | 2,071 | 156 | 50 |
| [@decryption/base](https://www.npmjs.com/package/@decryption/base) | 2,008 | 1,440 | 75 |
| [launchql-gen](https://www.npmjs.com/package/launchql-gen) | 1,978 | 204 | 141 |
| [@launchql/openfaas-job-util-jobs](https://www.npmjs.com/package/@launchql/openfaas-job-util-jobs) | 1,948 | 76 | 43 |
| [@agentic-kit/pi-ext-metered-model](https://www.npmjs.com/package/@agentic-kit/pi-ext-metered-model) | 1,906 | 51 | 17 |
| [@agentic-kit/pi-ext-gate](https://www.npmjs.com/package/@agentic-kit/pi-ext-gate) | 1,896 | 54 | 18 |
| [@agentic-kit/pi-ext-usage-report](https://www.npmjs.com/package/@agentic-kit/pi-ext-usage-report) | 1,894 | 51 | 17 |
| [@decryption/ciphers](https://www.npmjs.com/package/@decryption/ciphers) | 1,820 | 1,273 | 67 |
| [@launchql/geo-types](https://www.npmjs.com/package/@launchql/geo-types) | 1,816 | 67 | 37 |
| [@decryption/keys](https://www.npmjs.com/package/@decryption/keys) | 1,772 | 1,326 | 57 |
| [@webql/base32](https://www.npmjs.com/package/@webql/base32) | 1,754 | 108 | 58 |
| [@decryption/curves](https://www.npmjs.com/package/@decryption/curves) | 1,713 | 1,149 | 65 |
| [@launchql/openfaas-job-server](https://www.npmjs.com/package/@launchql/openfaas-job-server) | 1,696 | 62 | 35 |
| [@launchql/ast](https://www.npmjs.com/package/@launchql/ast) | 1,694 | 71 | 37 |
| [@decryption/bip32](https://www.npmjs.com/package/@decryption/bip32) | 1,681 | 920 | 72 |
| [@decryption/shamir](https://www.npmjs.com/package/@decryption/shamir) | 1,657 | 1,133 | 64 |
| [graphile-client](https://www.npmjs.com/package/graphile-client) | 1,618 | 92 | 58 |
| [@decryption/secrets](https://www.npmjs.com/package/@decryption/secrets) | 1,616 | 1,162 | 67 |
| [@launchql/mmmagic](https://www.npmjs.com/package/@launchql/mmmagic) | 1,608 | 57 | 19 |
| [graphile-gen-sql](https://www.npmjs.com/package/graphile-gen-sql) | 1,599 | 98 | 63 |
| [@decryption/vault](https://www.npmjs.com/package/@decryption/vault) | 1,573 | 1,341 | 73 |
| [@launchql/pg-query-context](https://www.npmjs.com/package/@launchql/pg-query-context) | 1,518 | 137 | 82 |
| [@agentic-db/cli](https://www.npmjs.com/package/@agentic-db/cli) | 1,512 | 174 | 79 |
| [@agentic-kit/bradie](https://www.npmjs.com/package/@agentic-kit/bradie) | 1,489 | 106 | 45 |
| [@decryption/cosmology-compat](https://www.npmjs.com/package/@decryption/cosmology-compat) | 1,483 | 1,228 | 64 |
| [@launchql/openfaas-env](https://www.npmjs.com/package/@launchql/openfaas-env) | 1,470 | 59 | 32 |
| [csv-to-gql](https://www.npmjs.com/package/csv-to-gql) | 1,381 | 65 | 33 |
| [@launchql/job-api-server](https://www.npmjs.com/package/@launchql/job-api-server) | 1,375 | 55 | 27 |
| [@launchql/ext-status](https://www.npmjs.com/package/@launchql/ext-status) | 1,302 | 50 | 28 |
| [@launchql/ast-deparser](https://www.npmjs.com/package/@launchql/ast-deparser) | 1,238 | 115 | 65 |
| [@webql/utils](https://www.npmjs.com/package/@webql/utils) | 1,162 | 39 | 23 |
| [skitch-extension-utilities](https://www.npmjs.com/package/skitch-extension-utilities) | 1,100 | 28 | 13 |
| [@launchql/openfaas-job-req](https://www.npmjs.com/package/@launchql/openfaas-job-req) | 1,085 | 42 | 22 |
| [@pgsql/protobufjs-cli](https://www.npmjs.com/package/@pgsql/protobufjs-cli) | 1,058 | 80 | 44 |
| [skitch-ext-jobs](https://www.npmjs.com/package/skitch-ext-jobs) | 1,057 | 39 | 22 |
| *51 packages hidden (< 1,000 downloads)* | | | |

### utils

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 34,648,056 | 5,390,144 | 827,312 |
| [nested-obj](https://www.npmjs.com/package/nested-obj) | 10,970,541 | 2,095,937 | 345,918 |
| [strfy-js](https://www.npmjs.com/package/strfy-js) | 10,125,471 | 2,019,902 | 336,579 |
| [inquirerer](https://www.npmjs.com/package/inquirerer) | 2,459,714 | 135,871 | 17,956 |
| [ast-stringify](https://www.npmjs.com/package/ast-stringify) | 1,638,754 | 24,348 | 3,844 |
| [@pyramation/json-schema-ref-parser](https://www.npmjs.com/package/@pyramation/json-schema-ref-parser) | 1,611,929 | 23,309 | 3,587 |
| [@pyramation/json-schema-to-typescript](https://www.npmjs.com/package/@pyramation/json-schema-to-typescript) | 1,600,042 | 23,343 | 3,587 |
| [appstash](https://www.npmjs.com/package/appstash) | 720,533 | 113,153 | 15,415 |
| [yanse](https://www.npmjs.com/package/yanse) | 671,806 | 100,828 | 11,267 |
| [genomic](https://www.npmjs.com/package/genomic) | 610,004 | 97,080 | 12,430 |
| [komoji](https://www.npmjs.com/package/komoji) | 505,613 | 78,502 | 8,089 |
| [12factor-env](https://www.npmjs.com/package/12factor-env) | 440,420 | 94,600 | 13,717 |
| [etag-hash](https://www.npmjs.com/package/etag-hash) | 424,157 | 6,504 | 1,282 |
| [mime-bytes](https://www.npmjs.com/package/mime-bytes) | 418,500 | 84,039 | 11,897 |
| [uuid-hash](https://www.npmjs.com/package/uuid-hash) | 384,973 | 9,438 | 896 |
| [inflekt](https://www.npmjs.com/package/inflekt) | 376,266 | 68,918 | 6,521 |
| [makage](https://www.npmjs.com/package/makage) | 339,639 | 41,298 | 3,580 |
| [git-changed](https://www.npmjs.com/package/git-changed) | 282,211 | 95,852 | 8,032 |
| [schema-typescript](https://www.npmjs.com/package/schema-typescript) | 147,814 | 23,177 | 1,850 |
| [clean-ansi](https://www.npmjs.com/package/clean-ansi) | 109,905 | 5,723 | 390 |
| [yamlize](https://www.npmjs.com/package/yamlize) | 104,815 | 38,460 | 2,993 |
| [confstash](https://www.npmjs.com/package/confstash) | 103,045 | 38,236 | 2,680 |
| [@constructive-io/pnpm-policy](https://www.npmjs.com/package/@constructive-io/pnpm-policy) | 102,590 | 40,278 | 2,683 |
| [pnpm-policy](https://www.npmjs.com/package/pnpm-policy) | 100,883 | 38,296 | 2,658 |
| [create-gen-app](https://www.npmjs.com/package/create-gen-app) | 42,690 | 735 | 215 |
| [promql-ast](https://www.npmjs.com/package/promql-ast) | 39,244 | 12,264 | 426 |
| [publish-scripts](https://www.npmjs.com/package/publish-scripts) | 35,799 | 770 | 303 |
| [@pyramation/babel-preset-env](https://www.npmjs.com/package/@pyramation/babel-preset-env) | 34,664 | 733 | 264 |
| [symlink-workspace](https://www.npmjs.com/package/symlink-workspace) | 31,792 | 1,441 | 242 |
| [json-schema-patch](https://www.npmjs.com/package/json-schema-patch) | 24,392 | 564 | 191 |
| [file-ts](https://www.npmjs.com/package/file-ts) | 23,773 | 406 | 113 |
| [etag-stream](https://www.npmjs.com/package/etag-stream) | 13,114 | 1,093 | 123 |
| [uuid-stream](https://www.npmjs.com/package/uuid-stream) | 12,972 | 1,368 | 280 |
| [@constructive-io/pnpm-policy-graphile](https://www.npmjs.com/package/@constructive-io/pnpm-policy-graphile) | 12,450 | 8,885 | 379 |
| [schema-sdk](https://www.npmjs.com/package/schema-sdk) | 9,051 | 892 | 120 |
| [storybook-addon-chakra-theme](https://www.npmjs.com/package/storybook-addon-chakra-theme) | 7,025 | 74 | 42 |
| [@yamlize/cli](https://www.npmjs.com/package/@yamlize/cli) | 6,021 | 1,769 | 361 |
| [jsonldjs](https://www.npmjs.com/package/jsonldjs) | 4,843 | 1,290 | 125 |
| [@schema-typescript/cli](https://www.npmjs.com/package/@schema-typescript/cli) | 4,254 | 855 | 267 |
| [@wavegrid/layout](https://www.npmjs.com/package/@wavegrid/layout) | 3,450 | 1,680 | 219 |
| [@wavegrid/cli](https://www.npmjs.com/package/@wavegrid/cli) | 3,329 | 1,359 | 156 |
| [@wavegrid/server](https://www.npmjs.com/package/@wavegrid/server) | 3,021 | 1,505 | 161 |
| [@wavegrid/animations](https://www.npmjs.com/package/@wavegrid/animations) | 3,001 | 1,405 | 197 |
| [@wavegrid/receiver](https://www.npmjs.com/package/@wavegrid/receiver) | 2,873 | 1,415 | 151 |
| [@wavegrid/settings](https://www.npmjs.com/package/@wavegrid/settings) | 2,838 | 1,484 | 159 |
| [backoff-script](https://www.npmjs.com/package/backoff-script) | 2,608 | 87 | 48 |
| [niftymagick](https://www.npmjs.com/package/niftymagick) | 2,548 | 170 | 93 |
| [@wavegrid/osc](https://www.npmjs.com/package/@wavegrid/osc) | 2,207 | 1,030 | 106 |
| [latex-kit](https://www.npmjs.com/package/latex-kit) | 2,178 | 2,178 | 85 |
| [@latex-kit/template](https://www.npmjs.com/package/@latex-kit/template) | 2,162 | 2,162 | 93 |
| [@wavegrid/ui](https://www.npmjs.com/package/@wavegrid/ui) | 2,119 | 1,446 | 166 |
| [gen-llm-md](https://www.npmjs.com/package/gen-llm-md) | 2,023 | 2,023 | 57 |
| [json-stringify-simple](https://www.npmjs.com/package/json-stringify-simple) | 1,997 | 40 | 25 |
| [@wavegrid/doctor](https://www.npmjs.com/package/@wavegrid/doctor) | 1,772 | 1,312 | 146 |
| [@latex-kit/render](https://www.npmjs.com/package/@latex-kit/render) | 1,758 | 1,758 | 46 |
| [@latex-kit/components](https://www.npmjs.com/package/@latex-kit/components) | 1,709 | 1,709 | 88 |
| [airpage-cli](https://www.npmjs.com/package/airpage-cli) | 1,662 | 52 | 28 |
| [@wavegrid/extensions](https://www.npmjs.com/package/@wavegrid/extensions) | 1,630 | 1,630 | 180 |
| [@wavegrid/fixture-bindings](https://www.npmjs.com/package/@wavegrid/fixture-bindings) | 1,601 | 1,601 | 172 |
| [@wavegrid/aircraft-lockout](https://www.npmjs.com/package/@wavegrid/aircraft-lockout) | 1,591 | 1,591 | 163 |
| [@wavegrid/aircraft-notifications](https://www.npmjs.com/package/@wavegrid/aircraft-notifications) | 1,589 | 1,589 | 174 |
| [@latex-kit/escape](https://www.npmjs.com/package/@latex-kit/escape) | 1,580 | 1,580 | 65 |
| [airpage](https://www.npmjs.com/package/airpage) | 1,562 | 51 | 25 |
| [toml-ast](https://www.npmjs.com/package/toml-ast) | 1,561 | 942 | 182 |
| [@pyramation/storybook-addon-chakra-theme](https://www.npmjs.com/package/@pyramation/storybook-addon-chakra-theme) | 1,541 | 96 | 57 |
| [ws-changed](https://www.npmjs.com/package/ws-changed) | 1,486 | 1,062 | 281 |
| [@latex-kit/schema](https://www.npmjs.com/package/@latex-kit/schema) | 1,451 | 1,451 | 45 |
| [@wavegrid/stations](https://www.npmjs.com/package/@wavegrid/stations) | 1,430 | 1,430 | 173 |
| [decryption](https://www.npmjs.com/package/decryption) | 1,411 | 1,411 | 76 |
| [@wavegrid/pool](https://www.npmjs.com/package/@wavegrid/pool) | 1,378 | 1,142 | 117 |
| [@decryption/webauthn](https://www.npmjs.com/package/@decryption/webauthn) | 1,307 | 1,307 | 51 |
| [@decryption/accounts](https://www.npmjs.com/package/@decryption/accounts) | 1,294 | 1,294 | 62 |
| [@wavegrid/debug](https://www.npmjs.com/package/@wavegrid/debug) | 1,289 | 684 | 97 |
| [@wavegrid/discovery](https://www.npmjs.com/package/@wavegrid/discovery) | 1,160 | 849 | 90 |
| [@wavegrid/blocks-scene](https://www.npmjs.com/package/@wavegrid/blocks-scene) | 1,131 | 1,131 | 132 |
| [@wavegrid/scene](https://www.npmjs.com/package/@wavegrid/scene) | 1,129 | 1,129 | 137 |
| [babel-slim](https://www.npmjs.com/package/babel-slim) | 1,128 | 45 | 21 |
| [@wavegrid/shelly](https://www.npmjs.com/package/@wavegrid/shelly) | 1,091 | 1,091 | 113 |
| [airdb](https://www.npmjs.com/package/airdb) | 1,041 | 25 | 11 |
| [@wavegrid/vim3d](https://www.npmjs.com/package/@wavegrid/vim3d) | 1,035 | 1,035 | 144 |
| [babel-plugin-icon-property-package-name](https://www.npmjs.com/package/babel-plugin-icon-property-package-name) | 1,032 | 26 | 12 |
| [@wavegrid/canvas](https://www.npmjs.com/package/@wavegrid/canvas) | 1,028 | 66 | 31 |
| [@latex-kit/sign-web](https://www.npmjs.com/package/@latex-kit/sign-web) | 1,023 | 1,023 | 47 |
| [@wavegrid/tablet-controller](https://www.npmjs.com/package/@wavegrid/tablet-controller) | 1,022 | 1,022 | 86 |
| [@latex-kit/sign](https://www.npmjs.com/package/@latex-kit/sign) | 1,001 | 1,001 | 24 |
| *27 packages hidden (< 1,000 downloads)* | | | |

### cloud

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 2,274,668 | 601,529 | 136,551 |
| [graphile-pg-aggregates](https://www.npmjs.com/package/graphile-pg-aggregates) | 400,441 | 94,054 | 15,716 |
| [graphile-bulk-mutations](https://www.npmjs.com/package/graphile-bulk-mutations) | 400,069 | 98,171 | 19,384 |
| [graphile-realtime-subscriptions](https://www.npmjs.com/package/graphile-realtime-subscriptions) | 352,963 | 82,304 | 12,491 |
| [@constructive-io/llm-env](https://www.npmjs.com/package/@constructive-io/llm-env) | 348,941 | 83,977 | 12,242 |
| [@constructive-io/express-context](https://www.npmjs.com/package/@constructive-io/express-context) | 340,645 | 57,463 | 7,574 |
| [graphile-realtime-test](https://www.npmjs.com/package/graphile-realtime-test) | 60,738 | 15,137 | 3,722 |
| [@constructive-io/graphql-realtime-test](https://www.npmjs.com/package/@constructive-io/graphql-realtime-test) | 45,010 | 10,747 | 1,567 |
| [blocks-schema](https://www.npmjs.com/package/blocks-schema) | 37,648 | 23,154 | 4,207 |
| [json-renderer](https://www.npmjs.com/package/json-renderer) | 37,314 | 22,999 | 4,131 |
| [blocks-renderer](https://www.npmjs.com/package/blocks-renderer) | 33,511 | 19,122 | 3,200 |
| [@fbp/spec](https://www.npmjs.com/package/@fbp/spec) | 11,903 | 7,523 | 4,004 |
| [@fbp/types](https://www.npmjs.com/package/@fbp/types) | 11,900 | 5,904 | 3,381 |
| [@pgpm/inflection-db](https://www.npmjs.com/package/@pgpm/inflection-db) | 11,038 | 4,166 | 556 |
| [@constructive-io/noble-hashes](https://www.npmjs.com/package/@constructive-io/noble-hashes) | 10,882 | 239 | 58 |
| [@constructive-io/send-verification-link-fn](https://www.npmjs.com/package/@constructive-io/send-verification-link-fn) | 9,454 | 220 | 80 |
| [@constructive-io/send-email-fn](https://www.npmjs.com/package/@constructive-io/send-email-fn) | 9,416 | 181 | 42 |
| [@pgpm/object-store](https://www.npmjs.com/package/@pgpm/object-store) | 9,414 | 1,263 | 148 |
| [@fbp/evaluator](https://www.npmjs.com/package/@fbp/evaluator) | 8,256 | 6,969 | 3,801 |
| [@constructive-io/sheets](https://www.npmjs.com/package/@constructive-io/sheets) | 7,628 | 3,597 | 425 |
| [@pgpm/object-tree](https://www.npmjs.com/package/@pgpm/object-tree) | 7,152 | 1,084 | 125 |
| [@interweb-utils/casing](https://www.npmjs.com/package/@interweb-utils/casing) | 7,022 | 121 | 41 |
| [@pgpm/partman](https://www.npmjs.com/package/@pgpm/partman) | 6,376 | 1,096 | 131 |
| [@fbp/examples](https://www.npmjs.com/package/@fbp/examples) | 6,299 | 5,899 | 3,354 |
| [@interweb/casing](https://www.npmjs.com/package/@interweb/casing) | 6,267 | 156 | 69 |
| [@fbp/tree](https://www.npmjs.com/package/@fbp/tree) | 5,004 | 5,004 | 3,312 |
| [@fbp/core](https://www.npmjs.com/package/@fbp/core) | 4,551 | 4,083 | 3,038 |
| [@fbp/nodes](https://www.npmjs.com/package/@fbp/nodes) | 4,546 | 4,133 | 3,055 |
| [@fbp/flow](https://www.npmjs.com/package/@fbp/flow) | 4,503 | 4,088 | 3,053 |
| [@fbp/json](https://www.npmjs.com/package/@fbp/json) | 4,407 | 3,975 | 3,019 |
| [@fbp/math](https://www.npmjs.com/package/@fbp/math) | 4,393 | 3,979 | 3,036 |
| [@fbp/string](https://www.npmjs.com/package/@fbp/string) | 4,387 | 3,967 | 3,023 |
| [@fbp/graph](https://www.npmjs.com/package/@fbp/graph) | 4,383 | 3,976 | 3,040 |
| [@fbp/ctx](https://www.npmjs.com/package/@fbp/ctx) | 4,378 | 3,973 | 3,023 |
| [@fbp/const](https://www.npmjs.com/package/@fbp/const) | 4,377 | 3,966 | 3,017 |
| [@interweb/fetch-api-client](https://www.npmjs.com/package/@interweb/fetch-api-client) | 4,362 | 261 | 140 |
| [@fbp/text](https://www.npmjs.com/package/@fbp/text) | 4,360 | 3,975 | 3,024 |
| [@interweb/http-errors](https://www.npmjs.com/package/@interweb/http-errors) | 3,895 | 198 | 100 |
| [@interweb/node-api-client](https://www.npmjs.com/package/@interweb/node-api-client) | 3,441 | 222 | 128 |
| [json-schema-to-blocks](https://www.npmjs.com/package/json-schema-to-blocks) | 2,978 | 1,266 | 214 |
| [@fbp/graph-editor](https://www.npmjs.com/package/@fbp/graph-editor) | 2,917 | 1,826 | 445 |
| [flow-to-blocks](https://www.npmjs.com/package/flow-to-blocks) | 2,724 | 1,147 | 99 |
| [@constructive-io/blocks-ui](https://www.npmjs.com/package/@constructive-io/blocks-ui) | 2,579 | 1,541 | 122 |
| [meta-to-blocks](https://www.npmjs.com/package/meta-to-blocks) | 2,405 | 778 | 52 |
| [@interweb/find-pkg](https://www.npmjs.com/package/@interweb/find-pkg) | 1,989 | 128 | 70 |
| [@san-francisco/sf-docs-embeddings](https://www.npmjs.com/package/@san-francisco/sf-docs-embeddings) | 1,133 | 135 | 65 |
| [@sf-bot/rag-core](https://www.npmjs.com/package/@sf-bot/rag-core) | 1,128 | 133 | 71 |
| *28 packages hidden (< 1,000 downloads)* | | | |

### kubernetesjs

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 147,384 | 41,452 | 2,363 |
| [@kubernetesjs/ops](https://www.npmjs.com/package/@kubernetesjs/ops) | 51,470 | 12,671 | 494 |
| [kubernetesjs](https://www.npmjs.com/package/kubernetesjs) | 50,914 | 15,436 | 1,050 |
| [@kubernetesjs/manifests](https://www.npmjs.com/package/@kubernetesjs/manifests) | 34,612 | 12,722 | 532 |
| [@kubernetesjs/client](https://www.npmjs.com/package/@kubernetesjs/client) | 2,850 | 115 | 49 |
| [@kubernetesjs/cli](https://www.npmjs.com/package/@kubernetesjs/cli) | 2,719 | 233 | 101 |
| [@kubernetesjs/ops-cli](https://www.npmjs.com/package/@kubernetesjs/ops-cli) | 2,621 | 121 | 48 |
| [@kubernetesjs/react](https://www.npmjs.com/package/@kubernetesjs/react) | 2,198 | 154 | 89 |

### pgpm

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 51,928,923 | 11,672,246 | 2,483,783 |
| [@pgsql/quotes](https://www.npmjs.com/package/@pgsql/quotes) | 16,585,349 | 4,366,434 | 1,085,456 |
| [plpgsql-deparser](https://www.npmjs.com/package/plpgsql-deparser) | 9,033,718 | 2,142,708 | 468,311 |
| [plpgsql-parser](https://www.npmjs.com/package/plpgsql-parser) | 8,975,946 | 2,112,644 | 458,553 |
| [@pgpmjs/types](https://www.npmjs.com/package/@pgpmjs/types) | 806,838 | 130,385 | 20,419 |
| [@pgpmjs/env](https://www.npmjs.com/package/@pgpmjs/env) | 704,420 | 107,295 | 18,581 |
| [@pgpmjs/server-utils](https://www.npmjs.com/package/@pgpmjs/server-utils) | 660,646 | 95,482 | 15,513 |
| [@pgpmjs/logger](https://www.npmjs.com/package/@pgpmjs/logger) | 655,557 | 97,277 | 15,105 |
| [@pgpmjs/core](https://www.npmjs.com/package/@pgpmjs/core) | 646,320 | 91,380 | 16,279 |
| [find-and-require-package-json](https://www.npmjs.com/package/find-and-require-package-json) | 570,817 | 88,915 | 11,212 |
| [@constructive-io/graphql-types](https://www.npmjs.com/package/@constructive-io/graphql-types) | 468,094 | 92,535 | 15,809 |
| [graphile-search](https://www.npmjs.com/package/graphile-search) | 447,286 | 97,155 | 15,853 |
| [graphile-connection-filter](https://www.npmjs.com/package/graphile-connection-filter) | 437,737 | 94,973 | 15,695 |
| [@constructive-io/graphql-env](https://www.npmjs.com/package/@constructive-io/graphql-env) | 431,945 | 92,159 | 15,839 |
| [graphile-llm](https://www.npmjs.com/package/graphile-llm) | 414,349 | 101,990 | 16,684 |
| [@inquirerer/utils](https://www.npmjs.com/package/@inquirerer/utils) | 410,950 | 64,003 | 7,898 |
| [graphile-ltree](https://www.npmjs.com/package/graphile-ltree) | 404,734 | 93,991 | 15,549 |
| [graphile-presigned-url-plugin](https://www.npmjs.com/package/graphile-presigned-url-plugin) | 397,522 | 92,800 | 15,435 |
| [@constructive-io/upload-names](https://www.npmjs.com/package/@constructive-io/upload-names) | 381,866 | 79,392 | 11,429 |
| [@constructive-io/s3-utils](https://www.npmjs.com/package/@constructive-io/s3-utils) | 379,513 | 80,448 | 11,540 |
| [graphile-bucket-provisioner-plugin](https://www.npmjs.com/package/graphile-bucket-provisioner-plugin) | 374,578 | 83,102 | 12,654 |
| [@constructive-io/bucket-provisioner](https://www.npmjs.com/package/@constructive-io/bucket-provisioner) | 363,963 | 80,626 | 11,589 |
| [@constructive-io/graphql-query](https://www.npmjs.com/package/@constructive-io/graphql-query) | 345,855 | 65,328 | 11,401 |
| [@constructive-io/url-domains](https://www.npmjs.com/package/@constructive-io/url-domains) | 330,674 | 48,849 | 4,051 |
| [@constructive-io/s3-streamer](https://www.npmjs.com/package/@constructive-io/s3-streamer) | 327,244 | 7,050 | 1,261 |
| [pgsql-seed](https://www.npmjs.com/package/pgsql-seed) | 312,965 | 71,727 | 13,111 |
| [pgsql-client](https://www.npmjs.com/package/pgsql-client) | 312,625 | 72,400 | 13,471 |
| [@pgpmjs/migrate-client](https://www.npmjs.com/package/@pgpmjs/migrate-client) | 310,585 | 47,688 | 6,656 |
| [@constructive-io/query-builder](https://www.npmjs.com/package/@constructive-io/query-builder) | 303,729 | 74,535 | 9,532 |
| [@constructive-io/content-type-stream](https://www.npmjs.com/package/@constructive-io/content-type-stream) | 296,418 | 3,935 | 575 |
| [@pgpmjs/export](https://www.npmjs.com/package/@pgpmjs/export) | 274,207 | 47,184 | 6,514 |
| [pg-seed](https://www.npmjs.com/package/pg-seed) | 270,867 | 60,600 | 9,429 |
| [@constructive-io/graphql-server](https://www.npmjs.com/package/@constructive-io/graphql-server) | 268,848 | 66,519 | 8,474 |
| [pgpm](https://www.npmjs.com/package/pgpm) | 210,574 | 32,882 | 6,293 |
| [@constructive-io/graphql-codegen](https://www.npmjs.com/package/@constructive-io/graphql-codegen) | 189,543 | 43,805 | 9,186 |
| [@pgpm/verify](https://www.npmjs.com/package/@pgpm/verify) | 188,756 | 12,493 | 1,056 |
| [@constructive-io/fetch](https://www.npmjs.com/package/@constructive-io/fetch) | 184,135 | 45,771 | 4,951 |
| [@pgpm/inflection](https://www.npmjs.com/package/@pgpm/inflection) | 162,554 | 7,089 | 688 |
| [@constructive-io/csrf](https://www.npmjs.com/package/@constructive-io/csrf) | 161,343 | 46,581 | 3,691 |
| [@pgpm/types](https://www.npmjs.com/package/@pgpm/types) | 160,212 | 10,036 | 1,232 |
| [@constructive-io/graphql-test](https://www.npmjs.com/package/@constructive-io/graphql-test) | 156,896 | 34,255 | 5,438 |
| [graphile-schema](https://www.npmjs.com/package/graphile-schema) | 151,783 | 41,045 | 8,180 |
| [@pgpm/database-jobs](https://www.npmjs.com/package/@pgpm/database-jobs) | 150,568 | 7,620 | 868 |
| [@constructive-io/cli](https://www.npmjs.com/package/@constructive-io/cli) | 142,325 | 24,458 | 5,088 |
| [constructive-test](https://www.npmjs.com/package/constructive-test) | 130,827 | 45,061 | 5,647 |
| [@constructive-io/job-utils](https://www.npmjs.com/package/@constructive-io/job-utils) | 126,291 | 21,987 | 1,700 |
| [@constructive-io/graphql-explorer](https://www.npmjs.com/package/@constructive-io/graphql-explorer) | 125,198 | 22,566 | 4,594 |
| [@constructive-io/job-pg](https://www.npmjs.com/package/@constructive-io/job-pg) | 124,670 | 21,967 | 1,916 |
| [@constructive-io/sdk](https://www.npmjs.com/package/@constructive-io/sdk) | 124,414 | 37,831 | 6,565 |
| [@pgpm/metaschema-schema](https://www.npmjs.com/package/@pgpm/metaschema-schema) | 120,938 | 7,479 | 891 |
| [@pgpm/metaschema-modules](https://www.npmjs.com/package/@pgpm/metaschema-modules) | 101,873 | 5,188 | 639 |
| [@inquirerer/test](https://www.npmjs.com/package/@inquirerer/test) | 99,174 | 6,329 | 411 |
| [simple-smtp-server](https://www.npmjs.com/package/simple-smtp-server) | 89,026 | 22,144 | 3,745 |
| [graphile-function-source](https://www.npmjs.com/package/graphile-function-source) | 86,460 | 56,063 | 7,134 |
| [@pgpm/services](https://www.npmjs.com/package/@pgpm/services) | 84,607 | 637 | 195 |
| [node-type-registry](https://www.npmjs.com/package/node-type-registry) | 77,232 | 25,946 | 3,360 |
| [@constructive-io/react](https://www.npmjs.com/package/@constructive-io/react) | 75,715 | 12,803 | 2,088 |
| [graphql-server-test](https://www.npmjs.com/package/graphql-server-test) | 72,638 | 12,728 | 2,267 |
| [@constructive-io/playwright-test](https://www.npmjs.com/package/@constructive-io/playwright-test) | 71,961 | 13,202 | 2,075 |
| [@pgpm/jwt-claims](https://www.npmjs.com/package/@pgpm/jwt-claims) | 71,186 | 11,828 | 1,124 |
| [@constructive-sdk/cli](https://www.npmjs.com/package/@constructive-sdk/cli) | 69,084 | 12,888 | 2,080 |
| [@pgpm/stamps](https://www.npmjs.com/package/@pgpm/stamps) | 63,601 | 9,060 | 842 |
| [@pyramation/args](https://www.npmjs.com/package/@pyramation/args) | 62,549 | 463 | 127 |
| [@pyramation/prompt](https://www.npmjs.com/package/@pyramation/prompt) | 62,317 | 459 | 104 |
| [docker-parser](https://www.npmjs.com/package/docker-parser) | 56,706 | 19,282 | 1,480 |
| [bash-ast](https://www.npmjs.com/package/bash-ast) | 56,680 | 19,318 | 1,446 |
| [@constructive-io/upload-client](https://www.npmjs.com/package/@constructive-io/upload-client) | 56,302 | 16,617 | 644 |
| [@constructive-io/knative-job-service](https://www.npmjs.com/package/@constructive-io/knative-job-service) | 55,281 | 1,744 | 483 |
| [insforge-test](https://www.npmjs.com/package/insforge-test) | 54,883 | 8,487 | 1,812 |
| [@constructive-io/job-scheduler](https://www.npmjs.com/package/@constructive-io/job-scheduler) | 51,561 | 637 | 273 |
| [@constructive-io/graphql-react](https://www.npmjs.com/package/@constructive-io/graphql-react) | 50,801 | 2,167 | 695 |
| [@pgpm/uuid](https://www.npmjs.com/package/@pgpm/uuid) | 48,015 | 4,200 | 508 |
| [@pgpm/base32](https://www.npmjs.com/package/@pgpm/base32) | 43,636 | 1,907 | 213 |
| [@constructive-io/knative-job-worker](https://www.npmjs.com/package/@constructive-io/knative-job-worker) | 42,035 | 1,499 | 689 |
| [graphile-sql-expression-validator](https://www.npmjs.com/package/graphile-sql-expression-validator) | 41,324 | 3,406 | 703 |
| [@pgpm/utils](https://www.npmjs.com/package/@pgpm/utils) | 39,433 | 1,529 | 258 |
| [@pgpm/totp](https://www.npmjs.com/package/@pgpm/totp) | 38,813 | 1,505 | 169 |
| [@constructive-io/postmaster](https://www.npmjs.com/package/@constructive-io/postmaster) | 36,875 | 1,429 | 244 |
| [@pgpm/faker](https://www.npmjs.com/package/@pgpm/faker) | 36,753 | 1,620 | 208 |
| [@constructive-io/ui](https://www.npmjs.com/package/@constructive-io/ui) | 35,394 | 11,085 | 3,297 |
| [@pgpm/defaults](https://www.npmjs.com/package/@pgpm/defaults) | 30,539 | 7,065 | 516 |
| [@constructive-io/knative-job-server](https://www.npmjs.com/package/@constructive-io/knative-job-server) | 26,399 | 468 | 111 |
| [@constructive-io/knative-job-fn](https://www.npmjs.com/package/@constructive-io/knative-job-fn) | 23,363 | 318 | 110 |
| [@pgpm-testing/verify](https://www.npmjs.com/package/@pgpm-testing/verify) | 23,078 | 2,178 | 213 |
| [@pgpm-testing/base32](https://www.npmjs.com/package/@pgpm-testing/base32) | 22,723 | 2,168 | 212 |
| [@pyramation/postgis](https://www.npmjs.com/package/@pyramation/postgis) | 19,101 | 91 | 20 |
| [@constructive-io/send-email-link-fn](https://www.npmjs.com/package/@constructive-io/send-email-link-fn) | 15,799 | 328 | 158 |
| [@pgsql/cli](https://www.npmjs.com/package/@pgsql/cli) | 15,296 | 3,677 | 979 |
| [@constructive-io/node](https://www.npmjs.com/package/@constructive-io/node) | 15,261 | 1,116 | 598 |
| [@constructive-io/simple-email-fn](https://www.npmjs.com/package/@constructive-io/simple-email-fn) | 15,052 | 284 | 140 |
| [pgsql-parse](https://www.npmjs.com/package/pgsql-parse) | 13,695 | 3,251 | 623 |
| [stream-to-etag](https://www.npmjs.com/package/stream-to-etag) | 12,785 | 1,186 | 139 |
| [graphile-many-to-many](https://www.npmjs.com/package/graphile-many-to-many) | 12,399 | 796 | 474 |
| [@pgpm/geotypes](https://www.npmjs.com/package/@pgpm/geotypes) | 12,026 | 1,608 | 215 |
| [@pgpm/db-meta-schema](https://www.npmjs.com/package/@pgpm/db-meta-schema) | 11,629 | 189 | 119 |
| [@pgpm/db-meta-modules](https://www.npmjs.com/package/@pgpm/db-meta-modules) | 11,478 | 178 | 103 |
| [@pgpm/achievements](https://www.npmjs.com/package/@pgpm/achievements) | 11,420 | 665 | 221 |
| [@pgpm/encrypted-secrets-table](https://www.npmjs.com/package/@pgpm/encrypted-secrets-table) | 10,932 | 400 | 97 |
| [@pgpm/measurements](https://www.npmjs.com/package/@pgpm/measurements) | 10,709 | 1,275 | 106 |
| [@pgpm/jobs](https://www.npmjs.com/package/@pgpm/jobs) | 10,658 | 574 | 242 |
| [@pgpm/encrypted-secrets](https://www.npmjs.com/package/@pgpm/encrypted-secrets) | 10,055 | 445 | 164 |
| [@constructive-io/job-worker](https://www.npmjs.com/package/@constructive-io/job-worker) | 9,969 | 594 | 284 |
| [@constructive-io/captcha](https://www.npmjs.com/package/@constructive-io/captcha) | 9,126 | 9,126 | 3,523 |
| [pgsql-types](https://www.npmjs.com/package/pgsql-types) | 9,039 | 2,713 | 517 |
| [@constructive-io/client](https://www.npmjs.com/package/@constructive-io/client) | 8,701 | 1,107 | 177 |
| [@constructive-io/orm](https://www.npmjs.com/package/@constructive-io/orm) | 8,544 | 1,286 | 361 |
| [plpgsql-parse](https://www.npmjs.com/package/plpgsql-parse) | 8,411 | 2,775 | 441 |
| [@pyramation/postgraphile](https://www.npmjs.com/package/@pyramation/postgraphile) | 8,025 | 193 | 117 |
| [@constructive-io/oauth](https://www.npmjs.com/package/@constructive-io/oauth) | 7,621 | 1,029 | 189 |
| [@pgpm-testing/totp](https://www.npmjs.com/package/@pgpm-testing/totp) | 7,606 | 1,808 | 174 |
| [@pyramation/url-domains](https://www.npmjs.com/package/@pyramation/url-domains) | 7,076 | 124 | 48 |
| [@pgpm/ltree-helpers](https://www.npmjs.com/package/@pgpm/ltree-helpers) | 6,807 | 1,166 | 105 |
| [@pgpm/default-roles](https://www.npmjs.com/package/@pgpm/default-roles) | 6,232 | 189 | 102 |
| [@pgpm-testing/utils](https://www.npmjs.com/package/@pgpm-testing/utils) | 5,249 | 358 | 50 |
| [@pyramation/upload-names](https://www.npmjs.com/package/@pyramation/upload-names) | 5,068 | 122 | 44 |
| [@pyramation/content-type-stream](https://www.npmjs.com/package/@pyramation/content-type-stream) | 5,023 | 133 | 51 |
| [@pyramation/s3-streamer](https://www.npmjs.com/package/@pyramation/s3-streamer) | 4,690 | 122 | 47 |
| [coolir](https://www.npmjs.com/package/coolir) | 4,453 | 229 | 127 |
| [@pyramation/pg-query-context](https://www.npmjs.com/package/@pyramation/pg-query-context) | 4,420 | 50 | 13 |
| [graphile-misc-plugins](https://www.npmjs.com/package/graphile-misc-plugins) | 4,140 | 120 | 82 |
| [webql-cli](https://www.npmjs.com/package/webql-cli) | 4,004 | 185 | 102 |
| [@pyramation/webql](https://www.npmjs.com/package/@pyramation/webql) | 3,629 | 139 | 79 |
| [@pgpm/meta-db](https://www.npmjs.com/package/@pgpm/meta-db) | 3,577 | 126 | 81 |
| [rego-deparser](https://www.npmjs.com/package/rego-deparser) | 3,558 | 545 | 44 |
| [@pgpm/meta-db-modules](https://www.npmjs.com/package/@pgpm/meta-db-modules) | 3,537 | 110 | 65 |
| [@pyramation/graphql-ast](https://www.npmjs.com/package/@pyramation/graphql-ast) | 3,455 | 90 | 47 |
| [@constructive-io/static-site-deploy](https://www.npmjs.com/package/@constructive-io/static-site-deploy) | 3,413 | 3,413 | 340 |
| [@pyramation/stream-to-s3](https://www.npmjs.com/package/@pyramation/stream-to-s3) | 3,392 | 166 | 81 |
| [webql-db](https://www.npmjs.com/package/webql-db) | 3,279 | 149 | 82 |
| [@constructive-io/command-palette](https://www.npmjs.com/package/@constructive-io/command-palette) | 3,162 | 842 | 163 |
| [@pgpm/db-utils](https://www.npmjs.com/package/@pgpm/db-utils) | 2,550 | 1,355 | 89 |
| [@pgpm/infra-utils](https://www.npmjs.com/package/@pgpm/infra-utils) | 2,483 | 1,312 | 98 |
| [graphile-pgvector-plugin](https://www.npmjs.com/package/graphile-pgvector-plugin) | 2,284 | 120 | 85 |
| [standalone-module](https://www.npmjs.com/package/standalone-module) | 2,104 | 79 | 40 |
| [@pyramation/rpc-server](https://www.npmjs.com/package/@pyramation/rpc-server) | 2,076 | 114 | 76 |
| [postgraphile-plugin-pgvector](https://www.npmjs.com/package/postgraphile-plugin-pgvector) | 1,957 | 234 | 183 |
| [cel-proto-parser](https://www.npmjs.com/package/cel-proto-parser) | 1,824 | 748 | 78 |
| [@pyramation/postgraphile-upload-field](https://www.npmjs.com/package/@pyramation/postgraphile-upload-field) | 1,811 | 113 | 61 |
| [graphile-pg-textsearch-plugin](https://www.npmjs.com/package/graphile-pg-textsearch-plugin) | 1,796 | 117 | 72 |
| [@pgpm/supabase](https://www.npmjs.com/package/@pgpm/supabase) | 1,763 | 1,158 | 78 |
| [@launchql/knative-job-worker](https://www.npmjs.com/package/@launchql/knative-job-worker) | 1,726 | 136 | 72 |
| [@constructive-io/http-errors](https://www.npmjs.com/package/@constructive-io/http-errors) | 1,701 | 624 | 43 |
| [@constructive-io/fetch-api-client](https://www.npmjs.com/package/@constructive-io/fetch-api-client) | 1,667 | 575 | 37 |
| [@launchql/knative-job-service](https://www.npmjs.com/package/@launchql/knative-job-service) | 1,637 | 121 | 70 |
| [@constructive-io/seeder](https://www.npmjs.com/package/@constructive-io/seeder) | 1,517 | 91 | 33 |
| [tpsql](https://www.npmjs.com/package/tpsql) | 1,440 | 53 | 28 |
| [kubernetes-test](https://www.npmjs.com/package/kubernetes-test) | 1,431 | 511 | 35 |
| [@launchql/knative-job-server](https://www.npmjs.com/package/@launchql/knative-job-server) | 1,422 | 118 | 65 |
| [airscript](https://www.npmjs.com/package/airscript) | 1,403 | 38 | 17 |
| [@constructive-io/visual-diff](https://www.npmjs.com/package/@constructive-io/visual-diff) | 1,395 | 525 | 39 |
| [@pgpm/meta-db-test](https://www.npmjs.com/package/@pgpm/meta-db-test) | 1,369 | 107 | 64 |
| [coolir-commander-utils](https://www.npmjs.com/package/coolir-commander-utils) | 1,297 | 60 | 32 |
| [@constructive-io/node-api-client](https://www.npmjs.com/package/@constructive-io/node-api-client) | 1,289 | 501 | 31 |
| [@pyramation/docker-env](https://www.npmjs.com/package/@pyramation/docker-env) | 1,272 | 73 | 31 |
| [coolir-commander](https://www.npmjs.com/package/coolir-commander) | 1,272 | 63 | 29 |
| [@pyramation/s3-utils](https://www.npmjs.com/package/@pyramation/s3-utils) | 1,254 | 62 | 29 |
| [@pyramation/dotenv](https://www.npmjs.com/package/@pyramation/dotenv) | 1,110 | 100 | 30 |
| [@safegres/test](https://www.npmjs.com/package/@safegres/test) | 1,079 | 128 | 55 |
| *62 packages hidden (< 1,000 downloads)* | | | |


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
| _Total_ | 6,032,633 | 73,672 | 13,261 |
| [@cosmology/protobufjs](https://www.npmjs.com/package/@cosmology/protobufjs) | 1,491,737 | 25,227 | 2,777 |
| [@protobufs/google](https://www.npmjs.com/package/@protobufs/google) | 630,448 | 6,436 | 1,214 |
| [@protobufs/gogoproto](https://www.npmjs.com/package/@protobufs/gogoproto) | 630,229 | 6,418 | 1,227 |
| [@protobufs/cosmos](https://www.npmjs.com/package/@protobufs/cosmos) | 612,358 | 6,453 | 1,285 |
| [@protobufs/cosmos_proto](https://www.npmjs.com/package/@protobufs/cosmos_proto) | 610,940 | 6,137 | 1,197 |
| [@protobufs/tendermint](https://www.npmjs.com/package/@protobufs/tendermint) | 605,809 | 6,147 | 1,194 |
| [@pyramation/protobufjs](https://www.npmjs.com/package/@pyramation/protobufjs) | 441,219 | 4,868 | 929 |
| [@protobufs/confio](https://www.npmjs.com/package/@protobufs/confio) | 241,554 | 2,148 | 482 |
| [@protobufs/ibc](https://www.npmjs.com/package/@protobufs/ibc) | 238,737 | 2,232 | 539 |
| [@protobufs/amino](https://www.npmjs.com/package/@protobufs/amino) | 234,339 | 2,217 | 468 |
| [@protobufs/cosmwasm](https://www.npmjs.com/package/@protobufs/cosmwasm) | 222,251 | 2,162 | 504 |
| [@protobufs/osmosis](https://www.npmjs.com/package/@protobufs/osmosis) | 31,749 | 578 | 215 |
| [@protobufs/juno](https://www.npmjs.com/package/@protobufs/juno) | 4,399 | 157 | 73 |
| [@protobufs/injective](https://www.npmjs.com/package/@protobufs/injective) | 3,849 | 64 | 28 |
| [@protobufs/akash](https://www.npmjs.com/package/@protobufs/akash) | 2,820 | 150 | 75 |
| [@protobufs/stargaze](https://www.npmjs.com/package/@protobufs/stargaze) | 2,602 | 231 | 78 |
| [@protobufs/regen](https://www.npmjs.com/package/@protobufs/regen) | 2,440 | 188 | 96 |
| [@protobufs/secret](https://www.npmjs.com/package/@protobufs/secret) | 2,347 | 190 | 93 |
| [@protobufs/bcna](https://www.npmjs.com/package/@protobufs/bcna) | 2,072 | 163 | 67 |
| [@protobufs/pylons](https://www.npmjs.com/package/@protobufs/pylons) | 1,961 | 137 | 72 |
| [@protobufs/comdex](https://www.npmjs.com/package/@protobufs/comdex) | 1,627 | 101 | 53 |
| [@protobufs/axelar](https://www.npmjs.com/package/@protobufs/axelar) | 1,418 | 132 | 56 |
| [@protobufs/evmos](https://www.npmjs.com/package/@protobufs/evmos) | 1,383 | 91 | 50 |
| *27 packages hidden (< 1,000 downloads)* | | | |

### chain-registry

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 17,602,798 | 522,812 | 107,030 |
| [@chain-registry/types](https://www.npmjs.com/package/@chain-registry/types) | 5,636,116 | 141,408 | 29,879 |
| [chain-registry](https://www.npmjs.com/package/chain-registry) | 2,766,914 | 69,390 | 13,570 |
| [@chain-registry/keplr](https://www.npmjs.com/package/@chain-registry/keplr) | 2,162,032 | 64,265 | 12,209 |
| [@chain-registry/utils](https://www.npmjs.com/package/@chain-registry/utils) | 1,898,049 | 55,805 | 10,856 |
| [@chain-registry/client](https://www.npmjs.com/package/@chain-registry/client) | 1,625,907 | 54,855 | 10,054 |
| [@chain-registry/cosmostation](https://www.npmjs.com/package/@chain-registry/cosmostation) | 1,456,098 | 30,051 | 5,387 |
| [@chain-registry/v2](https://www.npmjs.com/package/@chain-registry/v2) | 451,882 | 20,438 | 4,919 |
| [@chain-registry/v2-types](https://www.npmjs.com/package/@chain-registry/v2-types) | 420,052 | 19,515 | 4,704 |
| [@chain-registry/assets](https://www.npmjs.com/package/@chain-registry/assets) | 273,454 | 13,913 | 1,799 |
| [@chain-registry/osmosis](https://www.npmjs.com/package/@chain-registry/osmosis) | 226,891 | 11,497 | 1,729 |
| [@chain-registry/juno](https://www.npmjs.com/package/@chain-registry/juno) | 165,677 | 9,619 | 1,543 |
| [@chain-registry/interfaces](https://www.npmjs.com/package/@chain-registry/interfaces) | 111,579 | 6,576 | 846 |
| [@chain-registry/workflows](https://www.npmjs.com/package/@chain-registry/workflows) | 100,321 | 5,856 | 710 |
| [@chain-registry/cli](https://www.npmjs.com/package/@chain-registry/cli) | 96,739 | 5,792 | 671 |
| [@chain-registry/v2-keplr](https://www.npmjs.com/package/@chain-registry/v2-keplr) | 63,149 | 2,507 | 1,454 |
| [@chain-registry/v2-utils](https://www.npmjs.com/package/@chain-registry/v2-utils) | 53,900 | 3,992 | 2,350 |
| [@chain-registry/v2-client](https://www.npmjs.com/package/@chain-registry/v2-client) | 50,268 | 3,949 | 2,348 |
| [@chain-registry/v2-cosmostation](https://www.npmjs.com/package/@chain-registry/v2-cosmostation) | 43,770 | 3,384 | 2,002 |

### cosmos-kit

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 3,772,351 | 109,823 | 20,205 |
| [@cosmos-kit/core](https://www.npmjs.com/package/@cosmos-kit/core) | 1,452,923 | 37,953 | 6,517 |
| [@cosmos-kit/walletconnect](https://www.npmjs.com/package/@cosmos-kit/walletconnect) | 991,124 | 26,401 | 4,493 |
| [@cosmos-kit/react-lite](https://www.npmjs.com/package/@cosmos-kit/react-lite) | 613,175 | 19,801 | 4,159 |
| [@cosmos-kit/react](https://www.npmjs.com/package/@cosmos-kit/react) | 591,206 | 20,658 | 4,137 |
| [cosmos-kit](https://www.npmjs.com/package/cosmos-kit) | 123,923 | 5,010 | 899 |

### cosmos-kit-wallets

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 17,290,231 | 378,257 | 67,315 |
| [@cosmos-kit/keplr-extension](https://www.npmjs.com/package/@cosmos-kit/keplr-extension) | 967,710 | 29,557 | 4,846 |
| [@cosmos-kit/keplr-mobile](https://www.npmjs.com/package/@cosmos-kit/keplr-mobile) | 914,777 | 25,966 | 4,570 |
| [@cosmos-kit/keplr](https://www.npmjs.com/package/@cosmos-kit/keplr) | 900,678 | 14,339 | 3,357 |
| [@cosmos-kit/leap-extension](https://www.npmjs.com/package/@cosmos-kit/leap-extension) | 819,400 | 9,813 | 2,306 |
| [@cosmos-kit/leap](https://www.npmjs.com/package/@cosmos-kit/leap) | 783,934 | 9,210 | 2,168 |
| [@cosmos-kit/cosmostation-extension](https://www.npmjs.com/package/@cosmos-kit/cosmostation-extension) | 765,201 | 15,084 | 3,283 |
| [@cosmos-kit/leap-mobile](https://www.npmjs.com/package/@cosmos-kit/leap-mobile) | 736,949 | 8,319 | 1,876 |
| [@cosmos-kit/leap-metamask-cosmos-snap](https://www.npmjs.com/package/@cosmos-kit/leap-metamask-cosmos-snap) | 694,409 | 8,066 | 1,923 |
| [@cosmos-kit/cosmostation](https://www.npmjs.com/package/@cosmos-kit/cosmostation) | 682,910 | 7,918 | 1,638 |
| [@cosmos-kit/cosmostation-mobile](https://www.npmjs.com/package/@cosmos-kit/cosmostation-mobile) | 665,667 | 7,788 | 1,639 |
| [@cosmos-kit/okxwallet-extension](https://www.npmjs.com/package/@cosmos-kit/okxwallet-extension) | 596,148 | 13,296 | 1,194 |
| [@cosmos-kit/xdefi-extension](https://www.npmjs.com/package/@cosmos-kit/xdefi-extension) | 578,785 | 11,769 | 1,478 |
| [@cosmos-kit/trust-extension](https://www.npmjs.com/package/@cosmos-kit/trust-extension) | 557,253 | 13,468 | 1,243 |
| [@cosmos-kit/station-extension](https://www.npmjs.com/package/@cosmos-kit/station-extension) | 554,464 | 12,221 | 1,032 |
| [@cosmos-kit/trust](https://www.npmjs.com/package/@cosmos-kit/trust) | 547,609 | 6,558 | 1,307 |
| [@cosmos-kit/trust-mobile](https://www.npmjs.com/package/@cosmos-kit/trust-mobile) | 546,865 | 6,565 | 1,165 |
| [@cosmos-kit/station](https://www.npmjs.com/package/@cosmos-kit/station) | 528,846 | 4,839 | 814 |
| [@cosmos-kit/xdefi](https://www.npmjs.com/package/@cosmos-kit/xdefi) | 523,297 | 3,799 | 843 |
| [@cosmos-kit/cdcwallet-extension](https://www.npmjs.com/package/@cosmos-kit/cdcwallet-extension) | 488,796 | 11,551 | 925 |
| [@cosmos-kit/okxwallet](https://www.npmjs.com/package/@cosmos-kit/okxwallet) | 472,011 | 2,151 | 436 |
| [@cosmos-kit/cdcwallet](https://www.npmjs.com/package/@cosmos-kit/cdcwallet) | 464,777 | 4,226 | 804 |
| [@cosmos-kit/omni-mobile](https://www.npmjs.com/package/@cosmos-kit/omni-mobile) | 158,263 | 6,145 | 1,192 |
| [@cosmos-kit/omni](https://www.npmjs.com/package/@cosmos-kit/omni) | 154,006 | 6,204 | 1,349 |
| [@cosmos-kit/compass-extension](https://www.npmjs.com/package/@cosmos-kit/compass-extension) | 152,696 | 6,777 | 1,284 |
| [@cosmos-kit/ledger](https://www.npmjs.com/package/@cosmos-kit/ledger) | 149,895 | 6,423 | 1,164 |
| [@cosmos-kit/compass](https://www.npmjs.com/package/@cosmos-kit/compass) | 144,812 | 6,604 | 1,249 |
| [@cosmos-kit/coin98](https://www.npmjs.com/package/@cosmos-kit/coin98) | 139,293 | 5,884 | 1,189 |
| [@cosmos-kit/fin-extension](https://www.npmjs.com/package/@cosmos-kit/fin-extension) | 138,737 | 5,315 | 1,050 |
| [@cosmos-kit/coin98-extension](https://www.npmjs.com/package/@cosmos-kit/coin98-extension) | 137,947 | 5,631 | 1,041 |
| [@cosmos-kit/fin](https://www.npmjs.com/package/@cosmos-kit/fin) | 132,958 | 5,175 | 950 |
| [@cosmos-kit/exodus-extension](https://www.npmjs.com/package/@cosmos-kit/exodus-extension) | 132,273 | 5,518 | 1,076 |
| [@cosmos-kit/shell-extension](https://www.npmjs.com/package/@cosmos-kit/shell-extension) | 131,348 | 5,512 | 1,047 |
| [@cosmos-kit/exodus](https://www.npmjs.com/package/@cosmos-kit/exodus) | 130,081 | 5,445 | 1,055 |
| [@cosmos-kit/shell](https://www.npmjs.com/package/@cosmos-kit/shell) | 129,205 | 5,336 | 956 |
| [@cosmos-kit/vectis](https://www.npmjs.com/package/@cosmos-kit/vectis) | 119,167 | 3,942 | 467 |
| [@cosmos-kit/vectis-extension](https://www.npmjs.com/package/@cosmos-kit/vectis-extension) | 116,189 | 3,997 | 629 |
| [@cosmos-kit/owallet](https://www.npmjs.com/package/@cosmos-kit/owallet) | 107,589 | 4,690 | 893 |
| [@cosmos-kit/owallet-extension](https://www.npmjs.com/package/@cosmos-kit/owallet-extension) | 106,939 | 4,638 | 865 |
| [@cosmos-kit/tailwind-extension](https://www.npmjs.com/package/@cosmos-kit/tailwind-extension) | 102,182 | 4,502 | 860 |
| [@cosmos-kit/tailwind](https://www.npmjs.com/package/@cosmos-kit/tailwind) | 102,164 | 4,547 | 881 |
| [@cosmos-kit/frontier-extension](https://www.npmjs.com/package/@cosmos-kit/frontier-extension) | 97,192 | 3,625 | 437 |
| [@cosmos-kit/frontier](https://www.npmjs.com/package/@cosmos-kit/frontier) | 95,621 | 3,559 | 412 |
| [@cosmos-kit/cosmos-extension-metamask](https://www.npmjs.com/package/@cosmos-kit/cosmos-extension-metamask) | 89,506 | 2,546 | 628 |
| [@cosmos-kit/galaxy-station-extension](https://www.npmjs.com/package/@cosmos-kit/galaxy-station-extension) | 77,686 | 3,841 | 705 |
| [@cosmos-kit/galaxy-station](https://www.npmjs.com/package/@cosmos-kit/galaxy-station) | 77,545 | 3,743 | 669 |
| [@cosmos-kit/owallet-mobile](https://www.npmjs.com/package/@cosmos-kit/owallet-mobile) | 67,021 | 2,882 | 696 |
| [@cosmos-kit/web3auth](https://www.npmjs.com/package/@cosmos-kit/web3auth) | 56,106 | 3,012 | 425 |
| [@cosmos-kit/ctrl-extension](https://www.npmjs.com/package/@cosmos-kit/ctrl-extension) | 52,814 | 2,493 | 617 |
| [@cosmos-kit/ctrl](https://www.npmjs.com/package/@cosmos-kit/ctrl) | 52,723 | 2,470 | 634 |
| [@cosmos-kit/galaxy-station-mobile](https://www.npmjs.com/package/@cosmos-kit/galaxy-station-mobile) | 45,791 | 2,556 | 621 |
| [@cosmos-kit/okto-extension](https://www.npmjs.com/package/@cosmos-kit/okto-extension) | 43,822 | 460 | 53 |
| [@cosmos-kit/bitgetwallet-extension](https://www.npmjs.com/package/@cosmos-kit/bitgetwallet-extension) | 20,556 | 1,993 | 453 |
| [@cosmos-kit/ninji-extension](https://www.npmjs.com/package/@cosmos-kit/ninji-extension) | 18,581 | 835 | 91 |
| [@cosmos-kit/imtoken-extension](https://www.npmjs.com/package/@cosmos-kit/imtoken-extension) | 18,439 | 478 | 51 |
| [@cosmos-kit/imtoken](https://www.npmjs.com/package/@cosmos-kit/imtoken) | 18,157 | 446 | 49 |
| [@cosmos-kit/ninji](https://www.npmjs.com/package/@cosmos-kit/ninji) | 17,439 | 874 | 141 |
| [@cosmos-kit/ins](https://www.npmjs.com/package/@cosmos-kit/ins) | 15,484 | 907 | 180 |
| [@cosmos-kit/leap-capsule-social-login](https://www.npmjs.com/package/@cosmos-kit/leap-capsule-social-login) | 14,722 | 640 | 74 |
| [@cosmos-kit/initia-extension](https://www.npmjs.com/package/@cosmos-kit/initia-extension) | 10,777 | 921 | 90 |
| [@cosmos-kit/initia](https://www.npmjs.com/package/@cosmos-kit/initia) | 10,168 | 1,028 | 203 |
| [@cosmos-kit/gatewallet-extension](https://www.npmjs.com/package/@cosmos-kit/gatewallet-extension) | 9,563 | 1,980 | 473 |
| [@cosmos-kit/walletconnect-v1](https://www.npmjs.com/package/@cosmos-kit/walletconnect-v1) | 8,189 | 219 | 76 |
| [@cosmos-wallet/react](https://www.npmjs.com/package/@cosmos-wallet/react) | 7,873 | 182 | 82 |
| [@cosmos-wallet/core](https://www.npmjs.com/package/@cosmos-wallet/core) | 7,418 | 182 | 103 |
| [@cosmos-wallet/registry](https://www.npmjs.com/package/@cosmos-wallet/registry) | 5,303 | 99 | 36 |
| [@cosmos-kit/types](https://www.npmjs.com/package/@cosmos-kit/types) | 5,121 | 69 | 30 |
| [@cosmos-wallet/keplr](https://www.npmjs.com/package/@cosmos-wallet/keplr) | 5,082 | 90 | 24 |
| [@cosmos-wallet/types](https://www.npmjs.com/package/@cosmos-wallet/types) | 4,925 | 83 | 27 |
| [@cosmos-kit/registry](https://www.npmjs.com/package/@cosmos-kit/registry) | 4,597 | 241 | 92 |
| [@cosmos-kit/config](https://www.npmjs.com/package/@cosmos-kit/config) | 4,249 | 175 | 63 |
| [@cosmos-kit/arculus-mobile](https://www.npmjs.com/package/@cosmos-kit/arculus-mobile) | 4,041 | 412 | 48 |
| [@cosmos-kit/arculus](https://www.npmjs.com/package/@cosmos-kit/arculus) | 3,946 | 434 | 42 |
| [@cosmos-kit/aria-extension](https://www.npmjs.com/package/@cosmos-kit/aria-extension) | 3,590 | 484 | 51 |
| [@cosmos-kit/walletconnect-v2](https://www.npmjs.com/package/@cosmos-kit/walletconnect-v2) | 3,553 | 152 | 62 |
| [@cosmos-kit/prax-extension](https://www.npmjs.com/package/@cosmos-kit/prax-extension) | 3,517 | 499 | 56 |
| [@cosmos-kit/gatewallet](https://www.npmjs.com/package/@cosmos-kit/gatewallet) | 3,269 | 495 | 82 |
| [@cosmos-kit/wallets](https://www.npmjs.com/package/@cosmos-kit/wallets) | 2,970 | 208 | 36 |
| [@cosmos-kit/aria-mobile](https://www.npmjs.com/package/@cosmos-kit/aria-mobile) | 2,654 | 468 | 88 |
| [@cosmos-kit/terrastation-extension](https://www.npmjs.com/package/@cosmos-kit/terrastation-extension) | 2,597 | 106 | 57 |
| [@cosmos-kit/terrastation](https://www.npmjs.com/package/@cosmos-kit/terrastation) | 2,580 | 106 | 57 |
| [@cosmos-kit/aria](https://www.npmjs.com/package/@cosmos-kit/aria) | 2,481 | 366 | 38 |
| [@cosmos-kit/bitgetwallet](https://www.npmjs.com/package/@cosmos-kit/bitgetwallet) | 2,386 | 449 | 52 |
| [@cosmos-kit/vultisig-extension](https://www.npmjs.com/package/@cosmos-kit/vultisig-extension) | 2,313 | 550 | 97 |
| [@cosmos-kit/foxwallet-extension](https://www.npmjs.com/package/@cosmos-kit/foxwallet-extension) | 2,170 | 444 | 33 |
| [@cosmos-kit/figure-markets-mobile](https://www.npmjs.com/package/@cosmos-kit/figure-markets-mobile) | 2,073 | 373 | 32 |
| [@cosmos-kit/vultisig](https://www.npmjs.com/package/@cosmos-kit/vultisig) | 2,059 | 487 | 96 |
| [@cosmos-kit/foxwallet](https://www.npmjs.com/package/@cosmos-kit/foxwallet) | 1,976 | 368 | 35 |
| [@cosmos-kit/figure-markets](https://www.npmjs.com/package/@cosmos-kit/figure-markets) | 1,962 | 369 | 44 |
| *2 packages hidden (< 1,000 downloads)* | | | |

### telescope

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 16,381,670 | 531,063 | 96,272 |
| [@osmonauts/lcd](https://www.npmjs.com/package/@osmonauts/lcd) | 6,260,907 | 364,554 | 68,310 |
| [@cosmology/utils](https://www.npmjs.com/package/@cosmology/utils) | 1,324,295 | 24,987 | 2,690 |
| [@cosmology/types](https://www.npmjs.com/package/@cosmology/types) | 1,323,396 | 25,106 | 2,692 |
| [@cosmology/proto-parser](https://www.npmjs.com/package/@cosmology/proto-parser) | 1,294,192 | 24,914 | 2,691 |
| [@cosmology/lcd](https://www.npmjs.com/package/@cosmology/lcd) | 1,087,182 | 16,143 | 3,629 |
| [@cosmology/ast](https://www.npmjs.com/package/@cosmology/ast) | 993,572 | 18,490 | 3,236 |
| [@cosmology/telescope](https://www.npmjs.com/package/@cosmology/telescope) | 843,434 | 14,878 | 2,244 |
| [@osmonauts/helpers](https://www.npmjs.com/package/@osmonauts/helpers) | 832,567 | 9,408 | 1,941 |
| [@osmonauts/telescope](https://www.npmjs.com/package/@osmonauts/telescope) | 507,503 | 7,860 | 2,623 |
| [@osmonauts/ast](https://www.npmjs.com/package/@osmonauts/ast) | 489,110 | 6,865 | 1,934 |
| [@osmonauts/proto-parser](https://www.npmjs.com/package/@osmonauts/proto-parser) | 486,796 | 6,155 | 1,661 |
| [@osmonauts/types](https://www.npmjs.com/package/@osmonauts/types) | 480,284 | 5,835 | 1,404 |
| [@osmonauts/utils](https://www.npmjs.com/package/@osmonauts/utils) | 458,432 | 5,868 | 1,217 |

### cosmwasm

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 3,895,214 | 62,179 | 11,174 |
| [@cosmwasm/ts-codegen](https://www.npmjs.com/package/@cosmwasm/ts-codegen) | 1,847,389 | 27,441 | 4,315 |
| [wasm-ast-types](https://www.npmjs.com/package/wasm-ast-types) | 1,693,698 | 21,520 | 3,428 |
| [@cosmwasm/ts-codegen-types](https://www.npmjs.com/package/@cosmwasm/ts-codegen-types) | 160,072 | 5,687 | 1,268 |
| [@cosmwasm/ts-codegen-ast](https://www.npmjs.com/package/@cosmwasm/ts-codegen-ast) | 155,393 | 5,963 | 1,341 |
| [cosmwasm-typescript-gen](https://www.npmjs.com/package/cosmwasm-typescript-gen) | 24,568 | 790 | 402 |
| [@cosmjson/wasmswap](https://www.npmjs.com/package/@cosmjson/wasmswap) | 3,130 | 59 | 23 |
| [@cosmjson/stargaze-minter](https://www.npmjs.com/package/@cosmjson/stargaze-minter) | 1,383 | 80 | 55 |
| [@cosmjson/stargaze-sg721](https://www.npmjs.com/package/@cosmjson/stargaze-sg721) | 1,358 | 82 | 56 |
| [@cosmjson/stargaze-whitelist](https://www.npmjs.com/package/@cosmjson/stargaze-whitelist) | 1,035 | 72 | 42 |
| *12 packages hidden (< 1,000 downloads)* | | | |

### interchain-js

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 3,954,270 | 204,304 | 37,211 |
| [@interchainjs/auth](https://www.npmjs.com/package/@interchainjs/auth) | 410,218 | 17,771 | 3,138 |
| [@interchainjs/types](https://www.npmjs.com/package/@interchainjs/types) | 383,426 | 17,285 | 2,919 |
| [@interchainjs/utils](https://www.npmjs.com/package/@interchainjs/utils) | 382,064 | 18,587 | 3,081 |
| [@interchainjs/math](https://www.npmjs.com/package/@interchainjs/math) | 346,251 | 16,819 | 3,013 |
| [@interchainjs/crypto](https://www.npmjs.com/package/@interchainjs/crypto) | 343,425 | 16,596 | 2,978 |
| [@interchainjs/encoding](https://www.npmjs.com/package/@interchainjs/encoding) | 343,237 | 16,650 | 2,889 |
| [@interchainjs/cosmos](https://www.npmjs.com/package/@interchainjs/cosmos) | 338,307 | 18,232 | 3,667 |
| [@interchainjs/cosmos-types](https://www.npmjs.com/package/@interchainjs/cosmos-types) | 338,031 | 17,526 | 3,119 |
| [@interchainjs/amino](https://www.npmjs.com/package/@interchainjs/amino) | 302,603 | 16,626 | 2,984 |
| [@interchainjs/pubkey](https://www.npmjs.com/package/@interchainjs/pubkey) | 302,465 | 16,663 | 3,034 |
| [interchainjs](https://www.npmjs.com/package/interchainjs) | 224,863 | 8,812 | 1,321 |
| [@interchainjs/ethereum](https://www.npmjs.com/package/@interchainjs/ethereum) | 94,341 | 10,751 | 2,701 |
| [injectivejs](https://www.npmjs.com/package/injectivejs) | 24,569 | 1,157 | 191 |
| [@interchainjs/injective](https://www.npmjs.com/package/@interchainjs/injective) | 22,243 | 1,166 | 152 |
| [@interchainjs/solana](https://www.npmjs.com/package/@interchainjs/solana) | 17,721 | 3,003 | 456 |
| [@interchainjs/react](https://www.npmjs.com/package/@interchainjs/react) | 14,363 | 830 | 107 |
| [injective-react](https://www.npmjs.com/package/injective-react) | 13,142 | 1,028 | 271 |
| [injective-vue](https://www.npmjs.com/package/injective-vue) | 11,715 | 848 | 122 |
| [@interchainjs/vue](https://www.npmjs.com/package/@interchainjs/vue) | 11,473 | 1,243 | 180 |
| [interchain-rpc](https://www.npmjs.com/package/interchain-rpc) | 8,433 | 262 | 118 |
| [interchain46](https://www.npmjs.com/package/interchain46) | 2,775 | 208 | 70 |
| [interchain-react](https://www.npmjs.com/package/interchain-react) | 1,920 | 190 | 106 |
| [@interchainjs/ethermint](https://www.npmjs.com/package/@interchainjs/ethermint) | 1,829 | 148 | 59 |
| [interchain-vue](https://www.npmjs.com/package/interchain-vue) | 1,432 | 148 | 82 |
| [interchain-registry](https://www.npmjs.com/package/interchain-registry) | 1,367 | 738 | 34 |
| [interchain-lcd](https://www.npmjs.com/package/interchain-lcd) | 1,136 | 74 | 47 |
| [interchain-connect](https://www.npmjs.com/package/interchain-connect) | 1,057 | 95 | 20 |
| *21 packages hidden (< 1,000 downloads)* | | | |

### hyperwebjs

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 72,592 | 5,178 | 1,373 |
| [@hyperweb/telescope](https://www.npmjs.com/package/@hyperweb/telescope) | 56,305 | 4,188 | 966 |
| [hyperwebjs](https://www.npmjs.com/package/hyperwebjs) | 5,698 | 282 | 105 |
| [@hyperweb/build](https://www.npmjs.com/package/@hyperweb/build) | 3,561 | 156 | 55 |
| [@hyperweb/mcp-server](https://www.npmjs.com/package/@hyperweb/mcp-server) | 1,623 | 132 | 57 |
| [create-hyperweb-app](https://www.npmjs.com/package/create-hyperweb-app) | 1,565 | 115 | 48 |
| [@hyperweb/parse](https://www.npmjs.com/package/@hyperweb/parse) | 1,377 | 87 | 45 |
| *5 packages hidden (< 1,000 downloads)* | | | |

### interchain-kit

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 254,946 | 19,742 | 2,906 |
| [@interchain-kit/core](https://www.npmjs.com/package/@interchain-kit/core) | 160,123 | 10,529 | 1,539 |
| [@interchain-kit/react](https://www.npmjs.com/package/@interchain-kit/react) | 56,376 | 4,064 | 690 |
| [@interchain-kit/vue](https://www.npmjs.com/package/@interchain-kit/vue) | 19,814 | 3,869 | 499 |
| [interchain-kit](https://www.npmjs.com/package/interchain-kit) | 18,633 | 1,280 | 178 |

### interchain-kit-wallets

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 585,156 | 40,500 | 6,916 |
| [@interchain-kit/keplr-extension](https://www.npmjs.com/package/@interchain-kit/keplr-extension) | 104,830 | 7,016 | 1,066 |
| [@interchain-kit/leap-extension](https://www.npmjs.com/package/@interchain-kit/leap-extension) | 86,021 | 5,369 | 907 |
| [@interchain-kit/okx-extension](https://www.npmjs.com/package/@interchain-kit/okx-extension) | 67,456 | 1,692 | 198 |
| [@interchain-kit/cosmostation-extension](https://www.npmjs.com/package/@interchain-kit/cosmostation-extension) | 29,523 | 2,039 | 448 |
| [@interchain-kit/store](https://www.npmjs.com/package/@interchain-kit/store) | 26,494 | 3,078 | 596 |
| [@interchain-kit/keplr-mobile](https://www.npmjs.com/package/@interchain-kit/keplr-mobile) | 20,622 | 1,418 | 275 |
| [@interchain-kit/coin98-extension](https://www.npmjs.com/package/@interchain-kit/coin98-extension) | 19,416 | 1,401 | 284 |
| [@interchain-kit/leap-mobile](https://www.npmjs.com/package/@interchain-kit/leap-mobile) | 19,289 | 1,268 | 159 |
| [@interchain-kit/cosmos-extension-metamask](https://www.npmjs.com/package/@interchain-kit/cosmos-extension-metamask) | 18,927 | 1,068 | 150 |
| [@interchain-kit/ledger](https://www.npmjs.com/package/@interchain-kit/ledger) | 18,507 | 1,404 | 211 |
| [@interchain-kit/mock-wallet](https://www.npmjs.com/package/@interchain-kit/mock-wallet) | 16,529 | 1,402 | 325 |
| [@interchain-kit/leap-cosmos-extension-metamask](https://www.npmjs.com/package/@interchain-kit/leap-cosmos-extension-metamask) | 16,337 | 1,244 | 232 |
| [@interchain-kit/frontier-extension](https://www.npmjs.com/package/@interchain-kit/frontier-extension) | 16,075 | 1,154 | 171 |
| [@interchain-kit/station-extension](https://www.npmjs.com/package/@interchain-kit/station-extension) | 15,921 | 1,224 | 252 |
| [@interchain-kit/galaxy-station-extension](https://www.npmjs.com/package/@interchain-kit/galaxy-station-extension) | 15,893 | 1,169 | 173 |
| [@interchain-kit/trust-extension](https://www.npmjs.com/package/@interchain-kit/trust-extension) | 14,383 | 1,135 | 212 |
| [@interchain-kit/xdefi-extension](https://www.npmjs.com/package/@interchain-kit/xdefi-extension) | 12,825 | 917 | 201 |
| [@interchain-kit/metamask-extension](https://www.npmjs.com/package/@interchain-kit/metamask-extension) | 10,626 | 898 | 105 |
| [@interchain-kit/compass-extension](https://www.npmjs.com/package/@interchain-kit/compass-extension) | 10,480 | 914 | 201 |
| [@interchain-kit/fin-extension](https://www.npmjs.com/package/@interchain-kit/fin-extension) | 9,121 | 719 | 90 |
| [@interchain-kit/exodus-extension](https://www.npmjs.com/package/@interchain-kit/exodus-extension) | 8,798 | 785 | 154 |
| [@interchain-kit/ninji-extension](https://www.npmjs.com/package/@interchain-kit/ninji-extension) | 7,663 | 694 | 102 |
| [@interchain-kit/shell-extension](https://www.npmjs.com/package/@interchain-kit/shell-extension) | 7,030 | 663 | 131 |
| [@interchain-kit/phantom-extension](https://www.npmjs.com/package/@interchain-kit/phantom-extension) | 3,815 | 478 | 94 |
| [@interchain-kit/backpack-extension](https://www.npmjs.com/package/@interchain-kit/backpack-extension) | 2,790 | 374 | 59 |
| [@interchain-kit/vultisig-extension](https://www.npmjs.com/package/@interchain-kit/vultisig-extension) | 2,501 | 343 | 39 |
| [@interchain-kit/solflare-extension](https://www.npmjs.com/package/@interchain-kit/solflare-extension) | 2,496 | 358 | 49 |
| *1 package hidden (< 1,000 downloads)* | | | |

### interchain-ui

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 643,511 | 28,045 | 6,452 |
| [@interchain-ui/react](https://www.npmjs.com/package/@interchain-ui/react) | 602,740 | 22,991 | 5,636 |
| [@interchain-ui/vue](https://www.npmjs.com/package/@interchain-ui/vue) | 24,364 | 3,927 | 512 |
| [@interchain-ui/react-no-ssr](https://www.npmjs.com/package/@interchain-ui/react-no-ssr) | 13,810 | 923 | 191 |
| [@interweb-ui/cli](https://www.npmjs.com/package/@interweb-ui/cli) | 1,270 | 83 | 45 |
| *2 packages hidden (< 1,000 downloads)* | | | |

### osmosis

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 981,985 | 21,639 | 6,233 |
| [osmojs](https://www.npmjs.com/package/osmojs) | 833,875 | 17,718 | 4,957 |
| [osmo-query](https://www.npmjs.com/package/osmo-query) | 65,037 | 2,070 | 445 |
| [@osmonauts/math](https://www.npmjs.com/package/@osmonauts/math) | 43,988 | 596 | 334 |
| [@osmosis-labs/math](https://www.npmjs.com/package/@osmosis-labs/math) | 15,095 | 277 | 106 |
| [@osmosis-labs/pools](https://www.npmjs.com/package/@osmosis-labs/pools) | 8,780 | 278 | 100 |
| [@osmosis-labs/stores](https://www.npmjs.com/package/@osmosis-labs/stores) | 5,357 | 246 | 105 |
| [@osmosis-labs/proto-codecs](https://www.npmjs.com/package/@osmosis-labs/proto-codecs) | 5,092 | 82 | 29 |
| [osmojs-rc](https://www.npmjs.com/package/osmojs-rc) | 1,715 | 120 | 43 |
| *6 packages hidden (< 1,000 downloads)* | | | |

### starship

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 176,846 | 9,806 | 2,058 |
| [@starship-ci/client](https://www.npmjs.com/package/@starship-ci/client) | 56,439 | 3,215 | 793 |
| [@starship-ci/cli](https://www.npmjs.com/package/@starship-ci/cli) | 54,391 | 3,058 | 676 |
| [starshipjs](https://www.npmjs.com/package/starshipjs) | 52,925 | 2,490 | 449 |
| [@starship-ci/types](https://www.npmjs.com/package/@starship-ci/types) | 11,734 | 950 | 94 |
| [@starship-ci/generator](https://www.npmjs.com/package/@starship-ci/generator) | 1,357 | 93 | 46 |

### cosmology

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 614,897 | 21,750 | 9,760 |
| [interchain](https://www.npmjs.com/package/interchain) | 108,002 | 1,739 | 630 |
| [@cosmology/core](https://www.npmjs.com/package/@cosmology/core) | 63,004 | 2,180 | 1,015 |
| [cosmjs-utils](https://www.npmjs.com/package/cosmjs-utils) | 56,455 | 1,364 | 255 |
| [@cosmology/cli](https://www.npmjs.com/package/@cosmology/cli) | 48,131 | 1,460 | 844 |
| [cosmology](https://www.npmjs.com/package/cosmology) | 46,511 | 2,537 | 1,018 |
| [@cosmology-ui/react](https://www.npmjs.com/package/@cosmology-ui/react) | 34,843 | 774 | 363 |
| [@cosmology-ui/utils](https://www.npmjs.com/package/@cosmology-ui/utils) | 27,394 | 578 | 222 |
| [interchain-query](https://www.npmjs.com/package/interchain-query) | 24,824 | 745 | 423 |
| [thorchain](https://www.npmjs.com/package/thorchain) | 16,616 | 342 | 64 |
| [@cosmonauts/osmosis](https://www.npmjs.com/package/@cosmonauts/osmosis) | 10,856 | 778 | 310 |
| [@cosmonauts/telescope](https://www.npmjs.com/package/@cosmonauts/telescope) | 10,069 | 499 | 301 |
| [@osmonauts/osmosis](https://www.npmjs.com/package/@osmonauts/osmosis) | 7,713 | 464 | 220 |
| [@osmonauts/babel](https://www.npmjs.com/package/@osmonauts/babel) | 6,834 | 288 | 156 |
| [create-cosmwasm-app](https://www.npmjs.com/package/create-cosmwasm-app) | 6,766 | 486 | 289 |
| [@cosmology/cosmos-registry](https://www.npmjs.com/package/@cosmology/cosmos-registry) | 6,433 | 253 | 95 |
| [@pyramation/crypto-keys](https://www.npmjs.com/package/@pyramation/crypto-keys) | 6,022 | 126 | 60 |
| [@pyramation/crypto-coins](https://www.npmjs.com/package/@pyramation/crypto-coins) | 5,138 | 86 | 32 |
| [@pyramation/crypto-networks](https://www.npmjs.com/package/@pyramation/crypto-networks) | 4,723 | 72 | 22 |
| [stargaze-zone](https://www.npmjs.com/package/stargaze-zone) | 4,652 | 186 | 110 |
| [cosmscript](https://www.npmjs.com/package/cosmscript) | 3,770 | 206 | 114 |
| [@osmonauts/ast-gen](https://www.npmjs.com/package/@osmonauts/ast-gen) | 3,719 | 118 | 57 |
| [dydx](https://www.npmjs.com/package/dydx) | 3,572 | 40 | 11 |
| [@cosmology-ui/connect-modal](https://www.npmjs.com/package/@cosmology-ui/connect-modal) | 3,485 | 128 | 63 |
| [@cosmology-ui/chain-dropdown](https://www.npmjs.com/package/@cosmology-ui/chain-dropdown) | 3,467 | 121 | 60 |
| [@cosmology-ui/buttons](https://www.npmjs.com/package/@cosmology-ui/buttons) | 3,440 | 127 | 60 |
| [@cosmology-ui/copy-address-button](https://www.npmjs.com/package/@cosmology-ui/copy-address-button) | 3,439 | 125 | 61 |
| [@cosmology-ui/theme](https://www.npmjs.com/package/@cosmology-ui/theme) | 3,435 | 123 | 58 |
| [@pyramation/crypto-cli](https://www.npmjs.com/package/@pyramation/crypto-cli) | 3,420 | 190 | 122 |
| [@cosmology-ui/base](https://www.npmjs.com/package/@cosmology-ui/base) | 3,364 | 110 | 56 |
| [@cosmology-ui/animation](https://www.npmjs.com/package/@cosmology-ui/animation) | 3,333 | 120 | 57 |
| [@cosmology-ui/swap](https://www.npmjs.com/package/@cosmology-ui/swap) | 3,080 | 105 | 52 |
| [badkidsjs](https://www.npmjs.com/package/badkidsjs) | 2,739 | 207 | 127 |
| [@cosmonauts/ast-gen](https://www.npmjs.com/package/@cosmonauts/ast-gen) | 2,672 | 124 | 64 |
| [@cosmonauts/protobuf](https://www.npmjs.com/package/@cosmonauts/protobuf) | 2,585 | 164 | 102 |
| [@cosmology/react](https://www.npmjs.com/package/@cosmology/react) | 2,233 | 108 | 54 |
| [dexmos](https://www.npmjs.com/package/dexmos) | 2,105 | 123 | 60 |
| [@cosmology/protobufs](https://www.npmjs.com/package/@cosmology/protobufs) | 2,037 | 117 | 59 |
| [@uni-sign/cosmos-msgs](https://www.npmjs.com/package/@uni-sign/cosmos-msgs) | 2,034 | 137 | 78 |
| [@pyramation/cosmos-registry](https://www.npmjs.com/package/@pyramation/cosmos-registry) | 2,003 | 105 | 59 |
| [@cosmology/ts-codegen-types](https://www.npmjs.com/package/@cosmology/ts-codegen-types) | 1,779 | 83 | 39 |
| [chain-registry-utils](https://www.npmjs.com/package/chain-registry-utils) | 1,733 | 104 | 61 |
| [@uni-sign/cosmos-query](https://www.npmjs.com/package/@uni-sign/cosmos-query) | 1,711 | 92 | 46 |
| [@uni-sign/types](https://www.npmjs.com/package/@uni-sign/types) | 1,708 | 112 | 58 |
| [@uni-sign/cosmos](https://www.npmjs.com/package/@uni-sign/cosmos) | 1,700 | 98 | 55 |
| [@cosmology/cosmjs](https://www.npmjs.com/package/@cosmology/cosmjs) | 1,687 | 112 | 50 |
| [cosmoscript](https://www.npmjs.com/package/cosmoscript) | 1,623 | 126 | 54 |
| [@uni-sign/utils](https://www.npmjs.com/package/@uni-sign/utils) | 1,599 | 104 | 53 |
| [mesh-security](https://www.npmjs.com/package/mesh-security) | 1,557 | 95 | 46 |
| [@cosmonauts/cosmos](https://www.npmjs.com/package/@cosmonauts/cosmos) | 1,519 | 112 | 51 |
| [teslapi](https://www.npmjs.com/package/teslapi) | 1,472 | 72 | 39 |
| [teritorijs](https://www.npmjs.com/package/teritorijs) | 1,416 | 79 | 35 |
| [teritori](https://www.npmjs.com/package/teritori) | 1,282 | 100 | 58 |
| [@uni-sign/auth](https://www.npmjs.com/package/@uni-sign/auth) | 1,242 | 109 | 59 |
| [@cosmonauts/cosmos-msgs](https://www.npmjs.com/package/@cosmonauts/cosmos-msgs) | 1,196 | 81 | 37 |
| [cpbf](https://www.npmjs.com/package/cpbf) | 1,196 | 78 | 43 |
| [@uni-sign/ethereum](https://www.npmjs.com/package/@uni-sign/ethereum) | 1,195 | 108 | 49 |
| [@pyramation/osmojs](https://www.npmjs.com/package/@pyramation/osmojs) | 1,181 | 30 | 13 |
| [connect-interchain](https://www.npmjs.com/package/connect-interchain) | 1,123 | 135 | 34 |
| [@cosmonauts/cosmjs](https://www.npmjs.com/package/@cosmonauts/cosmjs) | 1,106 | 98 | 43 |
| [terrascope](https://www.npmjs.com/package/terrascope) | 1,067 | 91 | 52 |
| [cosmos-connect](https://www.npmjs.com/package/cosmos-connect) | 1,053 | 54 | 16 |
| [@cosmonauts/auth](https://www.npmjs.com/package/@cosmonauts/auth) | 1,046 | 105 | 46 |
| [daodao](https://www.npmjs.com/package/daodao) | 1,037 | 71 | 39 |
| [@pyramation/cosmonautsjs](https://www.npmjs.com/package/@pyramation/cosmonautsjs) | 1,021 | 78 | 46 |
| *45 packages hidden (< 1,000 downloads)* | | | |

### stride

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 39,935 | 691 | 304 |
| [stridejs](https://www.npmjs.com/package/stridejs) | 39,935 | 691 | 304 |

### juno

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 50,196 | 1,145 | 489 |
| [juno-network](https://www.npmjs.com/package/juno-network) | 40,688 | 757 | 325 |
| [@juno-network/assets](https://www.npmjs.com/package/@juno-network/assets) | 9,508 | 388 | 164 |

### stargaze

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 38,164 | 1,342 | 648 |
| [stargazejs](https://www.npmjs.com/package/stargazejs) | 24,100 | 440 | 234 |
| [@stargaze-zone/contracts](https://www.npmjs.com/package/@stargaze-zone/contracts) | 5,487 | 388 | 185 |
| [@stargaze-zone/chain](https://www.npmjs.com/package/@stargaze-zone/chain) | 5,079 | 271 | 154 |
| [stargaze-query](https://www.npmjs.com/package/stargaze-query) | 3,050 | 216 | 65 |
| *1 package hidden (< 1,000 downloads)* | | | |

### dydx

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 4,735,610 | 348,220 | 64,429 |
| [@dydxprotocol/v4-client-js](https://www.npmjs.com/package/@dydxprotocol/v4-client-js) | 4,735,610 | 348,220 | 64,429 |

### chain

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 15,660 | 1,047 | 359 |
| [@juno-network/swap](https://www.npmjs.com/package/@juno-network/swap) | 5,440 | 318 | 140 |
| [akashjs](https://www.npmjs.com/package/akashjs) | 4,310 | 115 | 22 |
| [autosmosis](https://www.npmjs.com/package/autosmosis) | 1,867 | 124 | 65 |
| [kavajs](https://www.npmjs.com/package/kavajs) | 1,258 | 79 | 34 |
| [eve-network](https://www.npmjs.com/package/eve-network) | 1,155 | 94 | 50 |
| *3 packages hidden (< 1,000 downloads)* | | | |

### create-cosmos-app

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 23,449 | 1,027 | 504 |
| [create-cosmos-app](https://www.npmjs.com/package/create-cosmos-app) | 20,009 | 843 | 414 |
| [create-interchain-app](https://www.npmjs.com/package/create-interchain-app) | 3,440 | 184 | 90 |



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


<!-- README.md automatically generated on 2026-12-15T04:23:11.738Z from lib-count repository with latest download stats -->
