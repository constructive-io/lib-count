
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
| **Total** | 392,513,923 | 83,239,703 | 24,244,630 |
| Database | 281,837,061 | 74,910,389 | 21,965,690 |
| Chain | 76,699,792 | 2,545,077 | 566,378 |
| Utilities | 33,975,393 | 5,784,237 | 1,712,562 |

_Weekly and monthly are the last 7 and 30 days of npm data, through 2026-12-07._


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
| _Total_ | 230,225,819 | 63,111,571 | 18,482,250 |
| [@pgsql/types](https://www.npmjs.com/package/@pgsql/types) | 60,849,108 | 22,237,772 | 6,565,144 |
| [libpg-query](https://www.npmjs.com/package/libpg-query) | 52,683,785 | 18,471,890 | 5,534,982 |
| [pgsql-deparser](https://www.npmjs.com/package/pgsql-deparser) | 26,682,622 | 4,812,253 | 1,306,542 |
| [pgsql-parser](https://www.npmjs.com/package/pgsql-parser) | 17,560,277 | 2,444,306 | 683,288 |
| [@libpg-query/parser](https://www.npmjs.com/package/@libpg-query/parser) | 13,433,125 | 4,019,686 | 1,130,145 |
| [@launchql/protobufjs](https://www.npmjs.com/package/@launchql/protobufjs) | 13,186,604 | 3,038,534 | 829,331 |
| [pg-proto-parser](https://www.npmjs.com/package/pg-proto-parser) | 9,791,181 | 2,153,842 | 572,162 |
| [@pgsql/traverse](https://www.npmjs.com/package/@pgsql/traverse) | 9,770,977 | 2,251,554 | 610,816 |
| [pgsql-enums](https://www.npmjs.com/package/pgsql-enums) | 7,656,172 | 37,381 | 6,036 |
| [@pgsql/enums](https://www.npmjs.com/package/@pgsql/enums) | 1,048,100 | 112,043 | 32,142 |
| [@pgsql/utils](https://www.npmjs.com/package/@pgsql/utils) | 902,417 | 96,172 | 32,144 |
| [pg-env](https://www.npmjs.com/package/pg-env) | 776,496 | 117,655 | 42,839 |
| [pg-cache](https://www.npmjs.com/package/pg-cache) | 696,438 | 93,289 | 32,259 |
| [csv-to-pg](https://www.npmjs.com/package/csv-to-pg) | 611,279 | 77,058 | 27,480 |
| [graphile-settings](https://www.npmjs.com/package/graphile-settings) | 502,874 | 95,805 | 33,567 |
| [graphile-postgis](https://www.npmjs.com/package/graphile-postgis) | 444,974 | 88,418 | 32,632 |
| [graphile-i18n](https://www.npmjs.com/package/graphile-i18n) | 422,350 | 87,649 | 32,239 |
| [gql-ast](https://www.npmjs.com/package/gql-ast) | 408,863 | 74,938 | 28,507 |
| [graphile-cache](https://www.npmjs.com/package/graphile-cache) | 389,697 | 65,917 | 21,092 |
| [pg-query-context](https://www.npmjs.com/package/pg-query-context) | 378,586 | 75,718 | 28,721 |
| [pg-ast](https://www.npmjs.com/package/pg-ast) | 357,392 | 68,455 | 22,188 |
| [@pgpmjs/transform](https://www.npmjs.com/package/@pgpmjs/transform) | 354,701 | 93,477 | 33,585 |
| [@pgpmjs/ast](https://www.npmjs.com/package/@pgpmjs/ast) | 338,994 | 97,524 | 33,541 |
| [@agentic-kit/ollama](https://www.npmjs.com/package/@agentic-kit/ollama) | 331,145 | 51,003 | 16,311 |
| [pgsql-test](https://www.npmjs.com/package/pgsql-test) | 330,544 | 61,098 | 19,615 |
| [@constructive-io/errors](https://www.npmjs.com/package/@constructive-io/errors) | 328,615 | 95,891 | 35,353 |
| [graphile-plugin-utils](https://www.npmjs.com/package/graphile-plugin-utils) | 314,361 | 76,915 | 28,790 |
| [graphile-upload-plugin](https://www.npmjs.com/package/graphile-upload-plugin) | 306,200 | 3,076 | 1,114 |
| [@agentic-kit/protocol](https://www.npmjs.com/package/@agentic-kit/protocol) | 296,884 | 50,347 | 16,204 |
| [graphile-history](https://www.npmjs.com/package/graphile-history) | 296,285 | 85,583 | 31,585 |
| [@pgpmjs/naming-spec](https://www.npmjs.com/package/@pgpmjs/naming-spec) | 296,205 | 81,348 | 29,155 |
| [@pyramation/postgraphile-plugin-fulltext-filter](https://www.npmjs.com/package/@pyramation/postgraphile-plugin-fulltext-filter) | 294,695 | 10,343 | 3,288 |
| [@pgpmjs/slice](https://www.npmjs.com/package/@pgpmjs/slice) | 289,462 | 80,180 | 28,017 |
| [@pgsql/parser](https://www.npmjs.com/package/@pgsql/parser) | 284,460 | 70,411 | 14,808 |
| [graphile-meta](https://www.npmjs.com/package/graphile-meta) | 281,881 | 78,742 | 29,166 |
| [@pgsql/transform](https://www.npmjs.com/package/@pgsql/transform) | 275,680 | 76,355 | 26,085 |
| [@pgsql/semantics](https://www.npmjs.com/package/@pgsql/semantics) | 270,864 | 81,632 | 25,884 |
| [@pgpmjs/bundle](https://www.npmjs.com/package/@pgpmjs/bundle) | 265,723 | 70,308 | 26,272 |
| [@pgpmjs/traverse](https://www.npmjs.com/package/@pgpmjs/traverse) | 265,435 | 70,100 | 26,050 |
| [@constructive-io/coerce](https://www.npmjs.com/package/@constructive-io/coerce) | 263,592 | 88,621 | 31,937 |
| [query-spec](https://www.npmjs.com/package/query-spec) | 263,428 | 67,503 | 24,409 |
| [@pgpmjs/diff](https://www.npmjs.com/package/@pgpmjs/diff) | 263,362 | 80,169 | 27,960 |
| [@pgsql/scripts](https://www.npmjs.com/package/@pgsql/scripts) | 240,872 | 74,152 | 25,564 |
| [skitch-utils](https://www.npmjs.com/package/skitch-utils) | 211,546 | 9,635 | 2,398 |
| [graphile-storage-registry](https://www.npmjs.com/package/graphile-storage-registry) | 191,946 | 75,414 | 28,058 |
| [@pgql/parse](https://www.npmjs.com/package/@pgql/parse) | 190,913 | 324 | 47 |
| [graphile-function-bindings](https://www.npmjs.com/package/graphile-function-bindings) | 169,775 | 54,784 | 17,635 |
| [graphile-test](https://www.npmjs.com/package/graphile-test) | 147,479 | 25,219 | 8,966 |
| [skitch](https://www.npmjs.com/package/skitch) | 135,097 | 1,484 | 1,099 |
| [introspectron](https://www.npmjs.com/package/introspectron) | 128,978 | 21,122 | 6,258 |
| [safegres](https://www.npmjs.com/package/safegres) | 127,318 | 44,349 | 14,804 |
| [@launchql/mjml](https://www.npmjs.com/package/@launchql/mjml) | 118,187 | 271 | 47 |
| [@launchql/styled-email](https://www.npmjs.com/package/@launchql/styled-email) | 117,961 | 272 | 47 |
| [@pgsql/lint](https://www.npmjs.com/package/@pgsql/lint) | 115,473 | 46,921 | 13,476 |
| [graphile-scoped-introspection](https://www.npmjs.com/package/graphile-scoped-introspection) | 103,380 | 54,222 | 17,336 |
| [@agentic-kit/metering](https://www.npmjs.com/package/@agentic-kit/metering) | 96,797 | 73,749 | 27,827 |
| [graphile-query](https://www.npmjs.com/package/graphile-query) | 94,951 | 10,933 | 2,907 |
| [agentic-server](https://www.npmjs.com/package/agentic-server) | 94,467 | 31,535 | 10,953 |
| [@constructive-io/eslint-config](https://www.npmjs.com/package/@constructive-io/eslint-config) | 94,297 | 37,229 | 13,542 |
| [@launchql/cli](https://www.npmjs.com/package/@launchql/cli) | 90,069 | 1,840 | 717 |
| [pg-codegen](https://www.npmjs.com/package/pg-codegen) | 84,390 | 19,675 | 5,717 |
| [@agentic-kit/pi](https://www.npmjs.com/package/@agentic-kit/pi) | 74,349 | 31,720 | 9,857 |
| [supabase-test](https://www.npmjs.com/package/supabase-test) | 72,422 | 10,371 | 3,239 |
| [@agentic-kit/db-tools](https://www.npmjs.com/package/@agentic-kit/db-tools) | 64,412 | 32,987 | 11,109 |
| [@agentic-kit/run-log](https://www.npmjs.com/package/@agentic-kit/run-log) | 63,171 | 26,444 | 8,856 |
| [@pgpmjs/import](https://www.npmjs.com/package/@pgpmjs/import) | 62,513 | 19,789 | 5,760 |
| [@launchql/graphql-testing](https://www.npmjs.com/package/@launchql/graphql-testing) | 61,121 | 991 | 394 |
| [graphile-search-plugin](https://www.npmjs.com/package/graphile-search-plugin) | 59,342 | 555 | 281 |
| [drizzle-orm-test](https://www.npmjs.com/package/drizzle-orm-test) | 58,224 | 8,322 | 2,683 |
| [@agentic-kit/anthropic](https://www.npmjs.com/package/@agentic-kit/anthropic) | 55,395 | 20,718 | 7,193 |
| [graphile-simple-inflector](https://www.npmjs.com/package/graphile-simple-inflector) | 54,338 | 502 | 243 |
| [graphile-meta-schema](https://www.npmjs.com/package/graphile-meta-schema) | 54,301 | 574 | 278 |
| [@agentic-kit/openai](https://www.npmjs.com/package/@agentic-kit/openai) | 54,201 | 20,298 | 7,853 |
| [pg-query-string](https://www.npmjs.com/package/pg-query-string) | 48,359 | 2,164 | 1,355 |
| [@agentic-kit/harness](https://www.npmjs.com/package/@agentic-kit/harness) | 48,148 | 20,947 | 7,912 |
| [@launchql/types](https://www.npmjs.com/package/@launchql/types) | 47,269 | 863 | 244 |
| [skitch-templates](https://www.npmjs.com/package/skitch-templates) | 46,959 | 533 | 324 |
| [@decryption/hashes](https://www.npmjs.com/package/@decryption/hashes) | 46,057 | 18,144 | 7,074 |
| [@launchql/server-utils](https://www.npmjs.com/package/@launchql/server-utils) | 45,214 | 716 | 216 |
| [@launchql/server](https://www.npmjs.com/package/@launchql/server) | 44,481 | 846 | 373 |
| [@agentic-kit/pi-host](https://www.npmjs.com/package/@agentic-kit/pi-host) | 44,338 | 29,193 | 9,131 |
| [@agentic-kit/agent](https://www.npmjs.com/package/@agentic-kit/agent) | 43,210 | 17,471 | 6,660 |
| [@agentic-kit/run-log-client](https://www.npmjs.com/package/@agentic-kit/run-log-client) | 42,799 | 23,761 | 7,843 |
| [@launchql/core](https://www.npmjs.com/package/@launchql/core) | 39,980 | 580 | 176 |
| [@launchql/explorer](https://www.npmjs.com/package/@launchql/explorer) | 39,804 | 1,253 | 409 |
| [@constructive-db/machine-protocol](https://www.npmjs.com/package/@constructive-db/machine-protocol) | 39,783 | 22,898 | 7,531 |
| [@launchql/env](https://www.npmjs.com/package/@launchql/env) | 39,709 | 399 | 104 |
| [@agentic-kit/chat](https://www.npmjs.com/package/@agentic-kit/chat) | 39,081 | 17,125 | 6,616 |
| [@pgpmjs/pglite-adapter](https://www.npmjs.com/package/@pgpmjs/pglite-adapter) | 38,026 | 11,510 | 2,450 |
| [@launchql/db-testing](https://www.npmjs.com/package/@launchql/db-testing) | 35,164 | 567 | 218 |
| [@launchql/logger](https://www.npmjs.com/package/@launchql/logger) | 34,953 | 321 | 74 |
| [pglite-test](https://www.npmjs.com/package/pglite-test) | 34,796 | 10,260 | 2,397 |
| [skitch-testing](https://www.npmjs.com/package/skitch-testing) | 34,176 | 400 | 255 |
| [graphile-plugin-connection-filter-postgis](https://www.npmjs.com/package/graphile-plugin-connection-filter-postgis) | 33,381 | 497 | 320 |
| [@agentic-kit/cli](https://www.npmjs.com/package/@agentic-kit/cli) | 33,019 | 11,704 | 2,560 |
| [@constructive-io/graphql-dev-server](https://www.npmjs.com/package/@constructive-io/graphql-dev-server) | 32,940 | 11,114 | 2,454 |
| [@launchql/postmaster](https://www.npmjs.com/package/@launchql/postmaster) | 31,862 | 183 | 43 |
| [graphile-plugin-connection-filter](https://www.npmjs.com/package/graphile-plugin-connection-filter) | 30,953 | 469 | 282 |
| [@launchql/templatizer](https://www.npmjs.com/package/@launchql/templatizer) | 30,909 | 379 | 111 |
| [graphile-plugin-fulltext-filter](https://www.npmjs.com/package/graphile-plugin-fulltext-filter) | 29,038 | 465 | 279 |
| [graphile-pg-type-mappings](https://www.npmjs.com/package/graphile-pg-type-mappings) | 28,550 | 434 | 281 |
| [@launchql/db-utils](https://www.npmjs.com/package/@launchql/db-utils) | 27,983 | 443 | 162 |
| [pg-query-native-latest](https://www.npmjs.com/package/pg-query-native-latest) | 26,961 | 93 | 16 |
| [@launchql/s3-streamer](https://www.npmjs.com/package/@launchql/s3-streamer) | 25,782 | 678 | 130 |
| [@constructive-io/site-deploy](https://www.npmjs.com/package/@constructive-io/site-deploy) | 25,348 | 16,949 | 6,028 |
| [@launchql/db-migrate](https://www.npmjs.com/package/@launchql/db-migrate) | 25,337 | 455 | 175 |
| [@agentic-kit/run-log-gate](https://www.npmjs.com/package/@agentic-kit/run-log-gate) | 24,187 | 17,669 | 6,678 |
| [@pgpm/errors](https://www.npmjs.com/package/@pgpm/errors) | 23,789 | 10,893 | 2,666 |
| [@agentic-kit/dsh](https://www.npmjs.com/package/@agentic-kit/dsh) | 23,530 | 11,172 | 2,797 |
| [@agentic-kit/agent-conversation](https://www.npmjs.com/package/@agentic-kit/agent-conversation) | 23,474 | 16,865 | 6,502 |
| [@launchql/db-templates](https://www.npmjs.com/package/@launchql/db-templates) | 23,077 | 492 | 167 |
| [@launchql/content-type-stream](https://www.npmjs.com/package/@launchql/content-type-stream) | 22,927 | 483 | 75 |
| [@launchql/upload-names](https://www.npmjs.com/package/@launchql/upload-names) | 21,807 | 305 | 66 |
| [postgraphile-derived-upload-field](https://www.npmjs.com/package/postgraphile-derived-upload-field) | 20,183 | 116 | 32 |
| [@pgpm/function-resolution](https://www.npmjs.com/package/@pgpm/function-resolution) | 17,198 | 4,351 | 1,182 |
| [@launchql/url-domains](https://www.npmjs.com/package/@launchql/url-domains) | 16,962 | 296 | 71 |
| [@pgpm/app-scope](https://www.npmjs.com/package/@pgpm/app-scope) | 16,791 | 4,229 | 1,208 |
| [@constructive-db/catalog](https://www.npmjs.com/package/@constructive-db/catalog) | 16,438 | 3,842 | 687 |
| [@pgpmjs/portability](https://www.npmjs.com/package/@pgpmjs/portability) | 15,887 | 5,093 | 1,358 |
| [@constructive-db/routing](https://www.npmjs.com/package/@constructive-db/routing) | 15,617 | 3,843 | 688 |
| [skitch-template](https://www.npmjs.com/package/skitch-template) | 15,429 | 197 | 99 |
| [@constructive-db/routing-platform](https://www.npmjs.com/package/@constructive-db/routing-platform) | 15,373 | 3,830 | 685 |
| [@launchql/db-transform](https://www.npmjs.com/package/@launchql/db-transform) | 15,172 | 230 | 81 |
| [@launchql/ext-verify](https://www.npmjs.com/package/@launchql/ext-verify) | 14,727 | 225 | 110 |
| [@launchql/ext-types](https://www.npmjs.com/package/@launchql/ext-types) | 14,630 | 222 | 103 |
| [@launchql/ext-defaults](https://www.npmjs.com/package/@launchql/ext-defaults) | 14,428 | 271 | 107 |
| [@launchql/ext-default-roles](https://www.npmjs.com/package/@launchql/ext-default-roles) | 14,370 | 225 | 106 |
| [@launchql/ext-measurements](https://www.npmjs.com/package/@launchql/ext-measurements) | 14,076 | 221 | 107 |
| [@launchql/graphile-settings](https://www.npmjs.com/package/@launchql/graphile-settings) | 13,807 | 578 | 201 |
| [@launchql/ext-jobs](https://www.npmjs.com/package/@launchql/ext-jobs) | 13,787 | 213 | 102 |
| [graphile-column-privileges-mutations](https://www.npmjs.com/package/graphile-column-privileges-mutations) | 13,426 | 271 | 74 |
| [@launchql/base32](https://www.npmjs.com/package/@launchql/base32) | 13,352 | 259 | 117 |
| [@launchql/inflection](https://www.npmjs.com/package/@launchql/inflection) | 13,219 | 217 | 99 |
| [@launchql/totp](https://www.npmjs.com/package/@launchql/totp) | 12,953 | 202 | 97 |
| [@launchql/faker](https://www.npmjs.com/package/@launchql/faker) | 12,575 | 215 | 98 |
| [@constructive-db/apps](https://www.npmjs.com/package/@constructive-db/apps) | 12,555 | 2,907 | 532 |
| [@launchql/codegen](https://www.npmjs.com/package/@launchql/codegen) | 12,454 | 518 | 223 |
| [@launchql/db-template](https://www.npmjs.com/package/@launchql/db-template) | 12,272 | 196 | 69 |
| [agentic-kit](https://www.npmjs.com/package/agentic-kit) | 11,909 | 2,445 | 875 |
| [@launchql/ext-jobs-queue](https://www.npmjs.com/package/@launchql/ext-jobs-queue) | 11,894 | 191 | 92 |
| [@launchql/ext-jwt-claims](https://www.npmjs.com/package/@launchql/ext-jwt-claims) | 11,748 | 189 | 87 |
| [@launchql/react](https://www.npmjs.com/package/@launchql/react) | 11,441 | 384 | 193 |
| [@launchql/ext-achievements](https://www.npmjs.com/package/@launchql/ext-achievements) | 11,328 | 183 | 87 |
| [skitch-transform](https://www.npmjs.com/package/skitch-transform) | 9,243 | 116 | 68 |
| [@launchql/proto-cli](https://www.npmjs.com/package/@launchql/proto-cli) | 9,150 | 389 | 126 |
| [@launchql/ext-stamps](https://www.npmjs.com/package/@launchql/ext-stamps) | 9,065 | 148 | 71 |
| [@launchql/ext-uuid](https://www.npmjs.com/package/@launchql/ext-uuid) | 9,023 | 188 | 70 |
| [@launchql/db-env](https://www.npmjs.com/package/@launchql/db-env) | 8,910 | 140 | 35 |
| [pg-utils](https://www.npmjs.com/package/pg-utils) | 8,770 | 77 | 45 |
| [graphile-gen](https://www.npmjs.com/package/graphile-gen) | 8,459 | 153 | 86 |
| [@launchql/protobufjs-cli](https://www.npmjs.com/package/@launchql/protobufjs-cli) | 8,257 | 842 | 185 |
| [@launchql/s3-utils](https://www.npmjs.com/package/@launchql/s3-utils) | 8,145 | 166 | 61 |
| [@constructive-db/machine-runner](https://www.npmjs.com/package/@constructive-db/machine-runner) | 7,942 | 5,849 | 2,104 |
| [@launchql/ext-utils](https://www.npmjs.com/package/@launchql/ext-utils) | 7,613 | 119 | 55 |
| [@agentic-kit/react](https://www.npmjs.com/package/@agentic-kit/react) | 7,605 | 1,194 | 486 |
| [skitch-types](https://www.npmjs.com/package/skitch-types) | 7,491 | 96 | 59 |
| [@constructive-db/agent-cli](https://www.npmjs.com/package/@constructive-db/agent-cli) | 7,443 | 5,783 | 2,096 |
| [@launchql/utils](https://www.npmjs.com/package/@launchql/utils) | 7,414 | 156 | 57 |
| [@launchql/openfaas-job-worker](https://www.npmjs.com/package/@launchql/openfaas-job-worker) | 7,066 | 134 | 52 |
| [@constructive-io/data](https://www.npmjs.com/package/@constructive-io/data) | 7,012 | 2,891 | 703 |
| [skitch-path](https://www.npmjs.com/package/skitch-path) | 6,798 | 93 | 51 |
| [@pgsql/transform-ast](https://www.npmjs.com/package/@pgsql/transform-ast) | 6,792 | 2,889 | 213 |
| [@launchql/migrate](https://www.npmjs.com/package/@launchql/migrate) | 4,836 | 330 | 160 |
| [@constructive-io/schema-builder](https://www.npmjs.com/package/@constructive-io/schema-builder) | 4,832 | 1,976 | 678 |
| [@launchql/query](https://www.npmjs.com/package/@launchql/query) | 4,560 | 149 | 66 |
| [@launchql/graphile-query](https://www.npmjs.com/package/@launchql/graphile-query) | 4,430 | 149 | 57 |
| [@constructive-db/infra-platform](https://www.npmjs.com/package/@constructive-db/infra-platform) | 4,396 | 178 | 54 |
| [skitch-prompt](https://www.npmjs.com/package/skitch-prompt) | 4,265 | 73 | 46 |
| [skitch-env](https://www.npmjs.com/package/skitch-env) | 4,242 | 77 | 29 |
| [skitch-ext-utilities](https://www.npmjs.com/package/skitch-ext-utilities) | 4,216 | 33 | 17 |
| [skitch-ext-verify](https://www.npmjs.com/package/skitch-ext-verify) | 4,130 | 29 | 17 |
| [@constructive-db/compute](https://www.npmjs.com/package/@constructive-db/compute) | 4,110 | 181 | 53 |
| [@constructive-db/infra](https://www.npmjs.com/package/@constructive-db/infra) | 4,107 | 189 | 52 |
| [skitch-ext-defaults](https://www.npmjs.com/package/skitch-ext-defaults) | 4,046 | 29 | 11 |
| [@launchql/openfaas-job-fn](https://www.npmjs.com/package/@launchql/openfaas-job-fn) | 4,044 | 76 | 30 |
| [@constructive-db/platform-schema](https://www.npmjs.com/package/@constructive-db/platform-schema) | 4,016 | 207 | 64 |
| [@constructive-db/compute-platform](https://www.npmjs.com/package/@constructive-db/compute-platform) | 4,013 | 169 | 52 |
| [@launchql/client](https://www.npmjs.com/package/@launchql/client) | 3,803 | 204 | 65 |
| [graphile-gen-js](https://www.npmjs.com/package/graphile-gen-js) | 3,743 | 85 | 45 |
| [launchql-test](https://www.npmjs.com/package/launchql-test) | 3,621 | 112 | 79 |
| [@launchql/job-utils](https://www.npmjs.com/package/@launchql/job-utils) | 3,602 | 86 | 33 |
| [@launchql/orm](https://www.npmjs.com/package/@launchql/orm) | 3,581 | 126 | 55 |
| [skitch-extension-verify](https://www.npmjs.com/package/skitch-extension-verify) | 3,487 | 53 | 29 |
| [@launchql/query-builder](https://www.npmjs.com/package/@launchql/query-builder) | 3,475 | 171 | 84 |
| [@launchql/openfaas-job-service](https://www.npmjs.com/package/@launchql/openfaas-job-service) | 3,403 | 67 | 26 |
| [@launchql/job-worker](https://www.npmjs.com/package/@launchql/job-worker) | 3,366 | 87 | 34 |
| [skitch-install](https://www.npmjs.com/package/skitch-install) | 3,177 | 49 | 30 |
| [@launchql/job-scheduler](https://www.npmjs.com/package/@launchql/job-scheduler) | 3,173 | 84 | 33 |
| [skitch-extension-utils](https://www.npmjs.com/package/skitch-extension-utils) | 3,169 | 50 | 25 |
| [@launchql/job-pg](https://www.npmjs.com/package/@launchql/job-pg) | 2,948 | 66 | 27 |
| [agentic-db](https://www.npmjs.com/package/agentic-db) | 2,827 | 206 | 96 |
| [skitch-extension-defaults](https://www.npmjs.com/package/skitch-extension-defaults) | 2,824 | 41 | 25 |
| [skitch-extension-jobs](https://www.npmjs.com/package/skitch-extension-jobs) | 2,728 | 45 | 31 |
| [@agentic-db/sdk](https://www.npmjs.com/package/@agentic-db/sdk) | 2,608 | 138 | 41 |
| [launchql-client](https://www.npmjs.com/package/launchql-client) | 2,476 | 56 | 28 |
| [@decryption/cli](https://www.npmjs.com/package/@decryption/cli) | 2,453 | 1,618 | 141 |
| [skitch-extension-default-roles](https://www.npmjs.com/package/skitch-extension-default-roles) | 2,450 | 35 | 22 |
| [@agentic-kit/pi-embed](https://www.npmjs.com/package/@agentic-kit/pi-embed) | 2,381 | 88 | 18 |
| [@decryption/wallet](https://www.npmjs.com/package/@decryption/wallet) | 2,250 | 1,191 | 114 |
| [@constructive-db/scope](https://www.npmjs.com/package/@constructive-db/scope) | 2,233 | 143 | 40 |
| [@agentic-kit/pi-ext-run-log](https://www.npmjs.com/package/@agentic-kit/pi-ext-run-log) | 2,161 | 67 | 13 |
| [@agentic-db/services](https://www.npmjs.com/package/@agentic-db/services) | 2,143 | 133 | 43 |
| [@decryption/bip39](https://www.npmjs.com/package/@decryption/bip39) | 2,105 | 1,067 | 113 |
| [@decryption/core](https://www.npmjs.com/package/@decryption/core) | 2,055 | 1,583 | 107 |
| [@constructive-db/remote](https://www.npmjs.com/package/@constructive-db/remote) | 2,010 | 127 | 39 |
| [@decryption/base](https://www.npmjs.com/package/@decryption/base) | 1,943 | 1,386 | 89 |
| [@launchql/openfaas-job-util-jobs](https://www.npmjs.com/package/@launchql/openfaas-job-util-jobs) | 1,907 | 42 | 15 |
| [@agentic-kit/pi-ext-metered-model](https://www.npmjs.com/package/@agentic-kit/pi-ext-metered-model) | 1,893 | 53 | 12 |
| [@agentic-kit/pi-ext-gate](https://www.npmjs.com/package/@agentic-kit/pi-ext-gate) | 1,883 | 49 | 14 |
| [@agentic-kit/pi-ext-usage-report](https://www.npmjs.com/package/@agentic-kit/pi-ext-usage-report) | 1,880 | 46 | 11 |
| [launchql-gen](https://www.npmjs.com/package/launchql-gen) | 1,838 | 73 | 36 |
| [@launchql/geo-types](https://www.npmjs.com/package/@launchql/geo-types) | 1,776 | 34 | 15 |
| [@decryption/ciphers](https://www.npmjs.com/package/@decryption/ciphers) | 1,760 | 1,228 | 78 |
| [@decryption/keys](https://www.npmjs.com/package/@decryption/keys) | 1,716 | 1,280 | 87 |
| [@webql/base32](https://www.npmjs.com/package/@webql/base32) | 1,692 | 70 | 17 |
| [@launchql/openfaas-job-server](https://www.npmjs.com/package/@launchql/openfaas-job-server) | 1,664 | 36 | 14 |
| [@launchql/ast](https://www.npmjs.com/package/@launchql/ast) | 1,659 | 39 | 14 |
| [@decryption/curves](https://www.npmjs.com/package/@decryption/curves) | 1,643 | 1,103 | 70 |
| [@decryption/bip32](https://www.npmjs.com/package/@decryption/bip32) | 1,613 | 882 | 81 |
| [@decryption/shamir](https://www.npmjs.com/package/@decryption/shamir) | 1,596 | 1,091 | 90 |
| [@launchql/mmmagic](https://www.npmjs.com/package/@launchql/mmmagic) | 1,591 | 45 | 10 |
| [graphile-client](https://www.npmjs.com/package/graphile-client) | 1,563 | 40 | 21 |
| [@decryption/secrets](https://www.npmjs.com/package/@decryption/secrets) | 1,556 | 1,115 | 94 |
| [graphile-gen-sql](https://www.npmjs.com/package/graphile-gen-sql) | 1,538 | 41 | 21 |
| [@decryption/vault](https://www.npmjs.com/package/@decryption/vault) | 1,502 | 1,278 | 81 |
| [@agentic-kit/bradie](https://www.npmjs.com/package/@agentic-kit/bradie) | 1,449 | 82 | 28 |
| [@launchql/openfaas-env](https://www.npmjs.com/package/@launchql/openfaas-env) | 1,440 | 33 | 12 |
| [@launchql/pg-query-context](https://www.npmjs.com/package/@launchql/pg-query-context) | 1,438 | 63 | 29 |
| [@agentic-db/cli](https://www.npmjs.com/package/@agentic-db/cli) | 1,437 | 133 | 35 |
| [@decryption/cosmology-compat](https://www.npmjs.com/package/@decryption/cosmology-compat) | 1,427 | 1,190 | 82 |
| [@launchql/job-api-server](https://www.npmjs.com/package/@launchql/job-api-server) | 1,351 | 35 | 12 |
| [csv-to-gql](https://www.npmjs.com/package/csv-to-gql) | 1,349 | 36 | 16 |
| [@launchql/ext-status](https://www.npmjs.com/package/@launchql/ext-status) | 1,276 | 27 | 11 |
| [@launchql/ast-deparser](https://www.npmjs.com/package/@launchql/ast-deparser) | 1,175 | 57 | 25 |
| [@webql/utils](https://www.npmjs.com/package/@webql/utils) | 1,138 | 24 | 8 |
| [skitch-extension-utilities](https://www.npmjs.com/package/skitch-extension-utilities) | 1,089 | 20 | 10 |
| [@launchql/openfaas-job-req](https://www.npmjs.com/package/@launchql/openfaas-job-req) | 1,065 | 25 | 9 |
| [skitch-ext-jobs](https://www.npmjs.com/package/skitch-ext-jobs) | 1,034 | 22 | 11 |
| [@pgsql/protobufjs-cli](https://www.npmjs.com/package/@pgsql/protobufjs-cli) | 1,009 | 41 | 13 |
| *50 packages hidden (< 1,000 downloads)* | | | |

### utils

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 33,720,029 | 5,591,063 | 1,596,011 |
| [nested-obj](https://www.npmjs.com/package/nested-obj) | 10,630,263 | 2,226,781 | 595,772 |
| [strfy-js](https://www.npmjs.com/package/strfy-js) | 9,794,591 | 2,153,066 | 572,066 |
| [inquirerer](https://www.npmjs.com/package/inquirerer) | 2,438,452 | 137,764 | 46,400 |
| [ast-stringify](https://www.npmjs.com/package/ast-stringify) | 1,633,484 | 29,304 | 5,433 |
| [@pyramation/json-schema-ref-parser](https://www.npmjs.com/package/@pyramation/json-schema-ref-parser) | 1,606,939 | 28,294 | 5,188 |
| [@pyramation/json-schema-to-typescript](https://www.npmjs.com/package/@pyramation/json-schema-to-typescript) | 1,595,056 | 28,346 | 5,194 |
| [appstash](https://www.npmjs.com/package/appstash) | 704,650 | 105,511 | 51,529 |
| [yanse](https://www.npmjs.com/package/yanse) | 658,142 | 99,012 | 37,214 |
| [genomic](https://www.npmjs.com/package/genomic) | 595,876 | 93,209 | 34,856 |
| [komoji](https://www.npmjs.com/package/komoji) | 495,393 | 78,754 | 25,821 |
| [12factor-env](https://www.npmjs.com/package/12factor-env) | 423,455 | 90,019 | 32,402 |
| [etag-hash](https://www.npmjs.com/package/etag-hash) | 419,617 | 6,441 | 2,101 |
| [mime-bytes](https://www.npmjs.com/package/mime-bytes) | 404,165 | 80,740 | 29,697 |
| [uuid-hash](https://www.npmjs.com/package/uuid-hash) | 380,808 | 9,157 | 3,253 |
| [inflekt](https://www.npmjs.com/package/inflekt) | 367,542 | 69,325 | 22,483 |
| [makage](https://www.npmjs.com/package/makage) | 335,359 | 41,022 | 15,163 |
| [git-changed](https://www.npmjs.com/package/git-changed) | 272,052 | 95,682 | 33,400 |
| [schema-typescript](https://www.npmjs.com/package/schema-typescript) | 145,497 | 23,724 | 6,197 |
| [clean-ansi](https://www.npmjs.com/package/clean-ansi) | 109,441 | 5,540 | 1,805 |
| [yamlize](https://www.npmjs.com/package/yamlize) | 101,076 | 38,267 | 13,663 |
| [confstash](https://www.npmjs.com/package/confstash) | 99,549 | 38,186 | 14,396 |
| [@constructive-io/pnpm-policy](https://www.npmjs.com/package/@constructive-io/pnpm-policy) | 99,142 | 40,437 | 15,191 |
| [pnpm-policy](https://www.npmjs.com/package/pnpm-policy) | 97,467 | 38,488 | 13,753 |
| [create-gen-app](https://www.npmjs.com/package/create-gen-app) | 42,478 | 568 | 133 |
| [promql-ast](https://www.npmjs.com/package/promql-ast) | 38,656 | 12,354 | 5,251 |
| [publish-scripts](https://www.npmjs.com/package/publish-scripts) | 35,514 | 591 | 177 |
| [@pyramation/babel-preset-env](https://www.npmjs.com/package/@pyramation/babel-preset-env) | 34,270 | 709 | 131 |
| [symlink-workspace](https://www.npmjs.com/package/symlink-workspace) | 31,434 | 1,594 | 702 |
| [json-schema-patch](https://www.npmjs.com/package/json-schema-patch) | 24,229 | 540 | 119 |
| [file-ts](https://www.npmjs.com/package/file-ts) | 23,682 | 461 | 84 |
| [etag-stream](https://www.npmjs.com/package/etag-stream) | 12,862 | 992 | 666 |
| [uuid-stream](https://www.npmjs.com/package/uuid-stream) | 12,566 | 1,127 | 733 |
| [@constructive-io/pnpm-policy-graphile](https://www.npmjs.com/package/@constructive-io/pnpm-policy-graphile) | 12,017 | 8,726 | 3,330 |
| [schema-sdk](https://www.npmjs.com/package/schema-sdk) | 8,933 | 788 | 226 |
| [@yamlize/cli](https://www.npmjs.com/package/@yamlize/cli) | 5,677 | 1,448 | 182 |
| [jsonldjs](https://www.npmjs.com/package/jsonldjs) | 4,728 | 1,202 | 409 |
| [@schema-typescript/cli](https://www.npmjs.com/package/@schema-typescript/cli) | 3,970 | 646 | 108 |
| [backoff-script](https://www.npmjs.com/package/backoff-script) | 2,561 | 42 | 25 |
| [niftymagick](https://www.npmjs.com/package/niftymagick) | 2,457 | 83 | 46 |
| [json-stringify-simple](https://www.npmjs.com/package/json-stringify-simple) | 1,975 | 21 | 10 |
| [airpage-cli](https://www.npmjs.com/package/airpage-cli) | 1,636 | 31 | 13 |
| [airpage](https://www.npmjs.com/package/airpage) | 1,539 | 32 | 13 |
| [toml-ast](https://www.npmjs.com/package/toml-ast) | 1,455 | 856 | 340 |
| [ws-changed](https://www.npmjs.com/package/ws-changed) | 1,214 | 795 | 214 |
| [babel-slim](https://www.npmjs.com/package/babel-slim) | 1,109 | 29 | 13 |
| [airdb](https://www.npmjs.com/package/airdb) | 1,031 | 19 | 7 |
| [babel-plugin-icon-property-package-name](https://www.npmjs.com/package/babel-plugin-icon-property-package-name) | 1,021 | 20 | 7 |
| *11 packages hidden (< 1,000 downloads)* | | | |

### cloud

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 2,127,909 | 512,373 | 204,677 |
| [graphile-pg-aggregates](https://www.npmjs.com/package/graphile-pg-aggregates) | 382,299 | 86,790 | 32,040 |
| [graphile-bulk-mutations](https://www.npmjs.com/package/graphile-bulk-mutations) | 378,286 | 87,234 | 32,016 |
| [graphile-realtime-subscriptions](https://www.npmjs.com/package/graphile-realtime-subscriptions) | 338,283 | 77,405 | 28,647 |
| [@constructive-io/llm-env](https://www.npmjs.com/package/@constructive-io/llm-env) | 334,597 | 79,596 | 29,574 |
| [@constructive-io/express-context](https://www.npmjs.com/package/@constructive-io/express-context) | 329,843 | 55,221 | 17,835 |
| [graphile-realtime-test](https://www.npmjs.com/package/graphile-realtime-test) | 56,635 | 12,420 | 4,308 |
| [@constructive-io/graphql-realtime-test](https://www.npmjs.com/package/@constructive-io/graphql-realtime-test) | 42,864 | 10,937 | 2,571 |
| [blocks-schema](https://www.npmjs.com/package/blocks-schema) | 33,745 | 20,010 | 8,891 |
| [json-renderer](https://www.npmjs.com/package/json-renderer) | 33,484 | 19,923 | 8,858 |
| [blocks-renderer](https://www.npmjs.com/package/blocks-renderer) | 30,365 | 16,715 | 6,238 |
| [@constructive-io/noble-hashes](https://www.npmjs.com/package/@constructive-io/noble-hashes) | 10,823 | 237 | 61 |
| [@pgpm/inflection-db](https://www.npmjs.com/package/@pgpm/inflection-db) | 10,469 | 4,044 | 1,093 |
| [@constructive-io/send-verification-link-fn](https://www.npmjs.com/package/@constructive-io/send-verification-link-fn) | 9,375 | 158 | 49 |
| [@constructive-io/send-email-fn](https://www.npmjs.com/package/@constructive-io/send-email-fn) | 9,374 | 155 | 47 |
| [@pgpm/object-store](https://www.npmjs.com/package/@pgpm/object-store) | 9,239 | 1,166 | 562 |
| [@fbp/types](https://www.npmjs.com/package/@fbp/types) | 8,987 | 3,031 | 2,795 |
| [@fbp/spec](https://www.npmjs.com/package/@fbp/spec) | 8,637 | 4,267 | 4,218 |
| [@constructive-io/sheets](https://www.npmjs.com/package/@constructive-io/sheets) | 7,262 | 3,414 | 1,072 |
| [@pgpm/object-tree](https://www.npmjs.com/package/@pgpm/object-tree) | 7,020 | 1,022 | 541 |
| [@interweb-utils/casing](https://www.npmjs.com/package/@interweb-utils/casing) | 6,985 | 104 | 25 |
| [@pgpm/partman](https://www.npmjs.com/package/@pgpm/partman) | 6,254 | 990 | 497 |
| [@interweb/casing](https://www.npmjs.com/package/@interweb/casing) | 6,211 | 117 | 47 |
| [@fbp/evaluator](https://www.npmjs.com/package/@fbp/evaluator) | 5,031 | 3,771 | 3,565 |
| [@interweb/fetch-api-client](https://www.npmjs.com/package/@interweb/fetch-api-client) | 4,225 | 137 | 48 |
| [@interweb/http-errors](https://www.npmjs.com/package/@interweb/http-errors) | 3,797 | 107 | 40 |
| [@fbp/examples](https://www.npmjs.com/package/@fbp/examples) | 3,474 | 3,076 | 3,057 |
| [@interweb/node-api-client](https://www.npmjs.com/package/@interweb/node-api-client) | 3,316 | 107 | 45 |
| [json-schema-to-blocks](https://www.npmjs.com/package/json-schema-to-blocks) | 2,813 | 1,189 | 401 |
| [@fbp/graph-editor](https://www.npmjs.com/package/@fbp/graph-editor) | 2,708 | 1,620 | 1,591 |
| [flow-to-blocks](https://www.npmjs.com/package/flow-to-blocks) | 2,642 | 1,140 | 435 |
| [@constructive-io/blocks-ui](https://www.npmjs.com/package/@constructive-io/blocks-ui) | 2,489 | 1,512 | 614 |
| [meta-to-blocks](https://www.npmjs.com/package/meta-to-blocks) | 2,356 | 809 | 102 |
| [@interweb/find-pkg](https://www.npmjs.com/package/@interweb/find-pkg) | 1,922 | 80 | 30 |
| [@fbp/core](https://www.npmjs.com/package/@fbp/core) | 1,767 | 1,303 | 1,278 |
| [@fbp/nodes](https://www.npmjs.com/package/@fbp/nodes) | 1,754 | 1,343 | 1,318 |
| [@fbp/flow](https://www.npmjs.com/package/@fbp/flow) | 1,711 | 1,299 | 1,275 |
| [@fbp/json](https://www.npmjs.com/package/@fbp/json) | 1,638 | 1,211 | 1,182 |
| [@fbp/string](https://www.npmjs.com/package/@fbp/string) | 1,614 | 1,196 | 1,172 |
| [@fbp/const](https://www.npmjs.com/package/@fbp/const) | 1,609 | 1,201 | 1,178 |
| [@fbp/ctx](https://www.npmjs.com/package/@fbp/ctx) | 1,607 | 1,206 | 1,179 |
| [@fbp/math](https://www.npmjs.com/package/@fbp/math) | 1,606 | 1,199 | 1,172 |
| [@fbp/graph](https://www.npmjs.com/package/@fbp/graph) | 1,593 | 1,190 | 1,168 |
| [@fbp/text](https://www.npmjs.com/package/@fbp/text) | 1,586 | 1,203 | 1,178 |
| [@san-francisco/sf-docs-embeddings](https://www.npmjs.com/package/@san-francisco/sf-docs-embeddings) | 1,075 | 87 | 33 |
| [@sf-bot/rag-core](https://www.npmjs.com/package/@sf-bot/rag-core) | 1,067 | 92 | 30 |
| *26 packages hidden (< 1,000 downloads)* | | | |

### kubernetesjs

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 144,424 | 41,601 | 17,029 |
| [@kubernetesjs/ops](https://www.npmjs.com/package/@kubernetesjs/ops) | 50,770 | 12,833 | 5,457 |
| [kubernetesjs](https://www.npmjs.com/package/kubernetesjs) | 49,664 | 15,481 | 5,967 |
| [@kubernetesjs/manifests](https://www.npmjs.com/package/@kubernetesjs/manifests) | 33,875 | 12,845 | 5,458 |
| [@kubernetesjs/client](https://www.npmjs.com/package/@kubernetesjs/client) | 2,805 | 73 | 31 |
| [@kubernetesjs/cli](https://www.npmjs.com/package/@kubernetesjs/cli) | 2,622 | 193 | 54 |
| [@kubernetesjs/ops-cli](https://www.npmjs.com/package/@kubernetesjs/ops-cli) | 2,576 | 85 | 31 |
| [@kubernetesjs/react](https://www.npmjs.com/package/@kubernetesjs/react) | 2,112 | 91 | 31 |

### pgpm

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 49,338,909 | 11,244,844 | 3,261,734 |
| [@pgsql/quotes](https://www.npmjs.com/package/@pgsql/quotes) | 15,551,774 | 4,240,761 | 1,152,080 |
| [plpgsql-deparser](https://www.npmjs.com/package/plpgsql-deparser) | 8,574,181 | 2,118,305 | 572,180 |
| [plpgsql-parser](https://www.npmjs.com/package/plpgsql-parser) | 8,524,546 | 2,093,554 | 560,203 |
| [@pgpmjs/types](https://www.npmjs.com/package/@pgpmjs/types) | 782,844 | 122,565 | 44,644 |
| [@pgpmjs/env](https://www.npmjs.com/package/@pgpmjs/env) | 683,136 | 98,997 | 36,429 |
| [@pgpmjs/server-utils](https://www.npmjs.com/package/@pgpmjs/server-utils) | 642,392 | 89,245 | 31,528 |
| [@pgpmjs/logger](https://www.npmjs.com/package/@pgpmjs/logger) | 637,838 | 92,043 | 33,590 |
| [@pgpmjs/core](https://www.npmjs.com/package/@pgpmjs/core) | 629,001 | 83,303 | 29,623 |
| [find-and-require-package-json](https://www.npmjs.com/package/find-and-require-package-json) | 558,783 | 85,687 | 34,647 |
| [@constructive-io/graphql-types](https://www.npmjs.com/package/@constructive-io/graphql-types) | 449,718 | 84,932 | 32,665 |
| [graphile-search](https://www.npmjs.com/package/graphile-search) | 429,003 | 90,020 | 32,351 |
| [graphile-connection-filter](https://www.npmjs.com/package/graphile-connection-filter) | 419,582 | 87,911 | 32,233 |
| [@constructive-io/graphql-env](https://www.npmjs.com/package/@constructive-io/graphql-env) | 413,598 | 84,401 | 32,183 |
| [@inquirerer/utils](https://www.npmjs.com/package/@inquirerer/utils) | 402,136 | 60,618 | 24,550 |
| [graphile-llm](https://www.npmjs.com/package/graphile-llm) | 395,247 | 94,839 | 33,743 |
| [graphile-ltree](https://www.npmjs.com/package/graphile-ltree) | 386,762 | 86,887 | 32,060 |
| [graphile-presigned-url-plugin](https://www.npmjs.com/package/graphile-presigned-url-plugin) | 379,827 | 86,610 | 31,344 |
| [@constructive-io/upload-names](https://www.npmjs.com/package/@constructive-io/upload-names) | 368,357 | 75,244 | 28,505 |
| [@constructive-io/s3-utils](https://www.npmjs.com/package/@constructive-io/s3-utils) | 365,776 | 76,458 | 28,720 |
| [graphile-bucket-provisioner-plugin](https://www.npmjs.com/package/graphile-bucket-provisioner-plugin) | 359,582 | 78,799 | 28,898 |
| [@constructive-io/bucket-provisioner](https://www.npmjs.com/package/@constructive-io/bucket-provisioner) | 349,972 | 77,070 | 28,796 |
| [@constructive-io/graphql-query](https://www.npmjs.com/package/@constructive-io/graphql-query) | 333,200 | 59,951 | 21,143 |
| [@constructive-io/url-domains](https://www.npmjs.com/package/@constructive-io/url-domains) | 323,815 | 49,529 | 16,084 |
| [@constructive-io/s3-streamer](https://www.npmjs.com/package/@constructive-io/s3-streamer) | 322,426 | 6,644 | 2,179 |
| [@pgpmjs/migrate-client](https://www.npmjs.com/package/@pgpmjs/migrate-client) | 303,014 | 44,919 | 14,852 |
| [pgsql-seed](https://www.npmjs.com/package/pgsql-seed) | 298,746 | 65,201 | 22,862 |
| [pgsql-client](https://www.npmjs.com/package/pgsql-client) | 298,083 | 65,508 | 22,957 |
| [@constructive-io/content-type-stream](https://www.npmjs.com/package/@constructive-io/content-type-stream) | 292,601 | 3,848 | 1,377 |
| [@constructive-io/query-builder](https://www.npmjs.com/package/@constructive-io/query-builder) | 292,058 | 71,656 | 23,054 |
| [@pgpmjs/export](https://www.npmjs.com/package/@pgpmjs/export) | 266,904 | 44,438 | 14,901 |
| [pg-seed](https://www.npmjs.com/package/pg-seed) | 260,373 | 56,777 | 20,757 |
| [@constructive-io/graphql-server](https://www.npmjs.com/package/@constructive-io/graphql-server) | 257,923 | 64,768 | 18,997 |
| [pgpm](https://www.npmjs.com/package/pgpm) | 203,732 | 29,737 | 7,582 |
| [@pgpm/verify](https://www.npmjs.com/package/@pgpm/verify) | 187,252 | 12,746 | 4,112 |
| [@constructive-io/graphql-codegen](https://www.npmjs.com/package/@constructive-io/graphql-codegen) | 179,655 | 38,203 | 13,086 |
| [@constructive-io/fetch](https://www.npmjs.com/package/@constructive-io/fetch) | 178,189 | 45,349 | 15,354 |
| [@pgpm/inflection](https://www.npmjs.com/package/@pgpm/inflection) | 161,634 | 6,990 | 2,866 |
| [@pgpm/types](https://www.npmjs.com/package/@pgpm/types) | 158,592 | 9,880 | 2,507 |
| [@constructive-io/csrf](https://www.npmjs.com/package/@constructive-io/csrf) | 155,859 | 47,279 | 15,390 |
| [@constructive-io/graphql-test](https://www.npmjs.com/package/@constructive-io/graphql-test) | 150,788 | 31,584 | 9,417 |
| [@pgpm/database-jobs](https://www.npmjs.com/package/@pgpm/database-jobs) | 149,571 | 7,236 | 2,067 |
| [graphile-schema](https://www.npmjs.com/package/graphile-schema) | 142,813 | 36,194 | 13,012 |
| [@constructive-io/cli](https://www.npmjs.com/package/@constructive-io/cli) | 136,590 | 21,804 | 5,749 |
| [constructive-test](https://www.npmjs.com/package/constructive-test) | 124,136 | 42,661 | 14,146 |
| [@constructive-io/job-utils](https://www.npmjs.com/package/@constructive-io/job-utils) | 123,727 | 22,404 | 7,729 |
| [@constructive-io/job-pg](https://www.npmjs.com/package/@constructive-io/job-pg) | 121,910 | 22,106 | 7,724 |
| [@constructive-io/graphql-explorer](https://www.npmjs.com/package/@constructive-io/graphql-explorer) | 119,934 | 19,993 | 5,249 |
| [@pgpm/metaschema-schema](https://www.npmjs.com/package/@pgpm/metaschema-schema) | 119,905 | 7,053 | 2,020 |
| [@constructive-io/sdk](https://www.npmjs.com/package/@constructive-io/sdk) | 117,090 | 34,522 | 10,924 |
| [@pgpm/metaschema-modules](https://www.npmjs.com/package/@pgpm/metaschema-modules) | 101,058 | 5,008 | 1,534 |
| [@inquirerer/test](https://www.npmjs.com/package/@inquirerer/test) | 98,660 | 6,124 | 1,863 |
| [simple-smtp-server](https://www.npmjs.com/package/simple-smtp-server) | 84,887 | 19,589 | 7,790 |
| [@pgpm/services](https://www.npmjs.com/package/@pgpm/services) | 84,388 | 491 | 157 |
| [node-type-registry](https://www.npmjs.com/package/node-type-registry) | 73,416 | 24,293 | 8,732 |
| [@constructive-io/react](https://www.npmjs.com/package/@constructive-io/react) | 72,934 | 12,655 | 2,726 |
| [@pgpm/jwt-claims](https://www.npmjs.com/package/@pgpm/jwt-claims) | 69,662 | 11,749 | 2,937 |
| [graphql-server-test](https://www.npmjs.com/package/graphql-server-test) | 69,648 | 12,533 | 3,456 |
| [@constructive-io/playwright-test](https://www.npmjs.com/package/@constructive-io/playwright-test) | 69,161 | 13,118 | 3,022 |
| [@constructive-sdk/cli](https://www.npmjs.com/package/@constructive-sdk/cli) | 66,365 | 12,491 | 2,692 |
| [@pgpm/stamps](https://www.npmjs.com/package/@pgpm/stamps) | 62,479 | 9,222 | 2,201 |
| [@pyramation/args](https://www.npmjs.com/package/@pyramation/args) | 62,427 | 433 | 70 |
| [@pyramation/prompt](https://www.npmjs.com/package/@pyramation/prompt) | 62,218 | 449 | 74 |
| [@constructive-io/upload-client](https://www.npmjs.com/package/@constructive-io/upload-client) | 55,332 | 17,240 | 6,240 |
| [@constructive-io/knative-job-service](https://www.npmjs.com/package/@constructive-io/knative-job-service) | 54,801 | 1,285 | 498 |
| [bash-ast](https://www.npmjs.com/package/bash-ast) | 54,612 | 19,720 | 6,802 |
| [docker-parser](https://www.npmjs.com/package/docker-parser) | 54,607 | 19,641 | 6,785 |
| [insforge-test](https://www.npmjs.com/package/insforge-test) | 52,925 | 7,857 | 1,936 |
| [@constructive-io/job-scheduler](https://www.npmjs.com/package/@constructive-io/job-scheduler) | 51,290 | 389 | 134 |
| [@constructive-io/graphql-react](https://www.npmjs.com/package/@constructive-io/graphql-react) | 50,112 | 1,489 | 593 |
| [@pgpm/uuid](https://www.npmjs.com/package/@pgpm/uuid) | 47,368 | 4,113 | 1,150 |
| [@pgpm/base32](https://www.npmjs.com/package/@pgpm/base32) | 43,389 | 1,801 | 737 |
| [@constructive-io/knative-job-worker](https://www.npmjs.com/package/@constructive-io/knative-job-worker) | 41,349 | 843 | 316 |
| [graphile-sql-expression-validator](https://www.npmjs.com/package/graphile-sql-expression-validator) | 40,467 | 2,901 | 832 |
| [@pgpm/utils](https://www.npmjs.com/package/@pgpm/utils) | 39,146 | 1,326 | 667 |
| [@pgpm/totp](https://www.npmjs.com/package/@pgpm/totp) | 38,620 | 1,386 | 674 |
| [@pgpm/faker](https://www.npmjs.com/package/@pgpm/faker) | 36,509 | 1,452 | 801 |
| [@constructive-io/postmaster](https://www.npmjs.com/package/@constructive-io/postmaster) | 36,381 | 1,283 | 734 |
| [@constructive-io/ui](https://www.npmjs.com/package/@constructive-io/ui) | 32,288 | 8,401 | 2,972 |
| [@pgpm/defaults](https://www.npmjs.com/package/@pgpm/defaults) | 29,925 | 7,074 | 3,017 |
| [@constructive-io/knative-job-server](https://www.npmjs.com/package/@constructive-io/knative-job-server) | 26,289 | 376 | 136 |
| [@constructive-io/knative-job-fn](https://www.npmjs.com/package/@constructive-io/knative-job-fn) | 23,254 | 226 | 74 |
| [@pgpm-testing/verify](https://www.npmjs.com/package/@pgpm-testing/verify) | 22,803 | 2,283 | 349 |
| [@pgpm-testing/base32](https://www.npmjs.com/package/@pgpm-testing/base32) | 22,446 | 2,265 | 342 |
| [@pyramation/postgis](https://www.npmjs.com/package/@pyramation/postgis) | 19,080 | 92 | 18 |
| [@constructive-io/send-email-link-fn](https://www.npmjs.com/package/@constructive-io/send-email-link-fn) | 15,643 | 180 | 62 |
| [@constructive-io/simple-email-fn](https://www.npmjs.com/package/@constructive-io/simple-email-fn) | 14,915 | 151 | 57 |
| [@constructive-io/node](https://www.npmjs.com/package/@constructive-io/node) | 14,666 | 588 | 205 |
| [@pgsql/cli](https://www.npmjs.com/package/@pgsql/cli) | 14,296 | 3,382 | 357 |
| [pgsql-parse](https://www.npmjs.com/package/pgsql-parse) | 13,017 | 3,207 | 302 |
| [stream-to-etag](https://www.npmjs.com/package/stream-to-etag) | 12,527 | 1,077 | 745 |
| [graphile-many-to-many](https://www.npmjs.com/package/graphile-many-to-many) | 11,927 | 329 | 240 |
| [@pgpm/geotypes](https://www.npmjs.com/package/@pgpm/geotypes) | 11,801 | 1,426 | 798 |
| [@pgpm/db-meta-schema](https://www.npmjs.com/package/@pgpm/db-meta-schema) | 11,510 | 73 | 30 |
| [@pgpm/db-meta-modules](https://www.npmjs.com/package/@pgpm/db-meta-modules) | 11,356 | 78 | 31 |
| [@pgpm/achievements](https://www.npmjs.com/package/@pgpm/achievements) | 11,193 | 475 | 162 |
| [@pgpm/encrypted-secrets-table](https://www.npmjs.com/package/@pgpm/encrypted-secrets-table) | 10,811 | 330 | 134 |
| [@pgpm/measurements](https://www.npmjs.com/package/@pgpm/measurements) | 10,595 | 1,188 | 630 |
| [@pgpm/jobs](https://www.npmjs.com/package/@pgpm/jobs) | 10,390 | 366 | 150 |
| [@pgpm/encrypted-secrets](https://www.npmjs.com/package/@pgpm/encrypted-secrets) | 9,877 | 303 | 124 |
| [@constructive-io/job-worker](https://www.npmjs.com/package/@constructive-io/job-worker) | 9,688 | 316 | 122 |
| [pgsql-types](https://www.npmjs.com/package/pgsql-types) | 8,504 | 2,781 | 236 |
| [@constructive-io/client](https://www.npmjs.com/package/@constructive-io/client) | 8,394 | 961 | 576 |
| [@constructive-io/orm](https://www.npmjs.com/package/@constructive-io/orm) | 8,058 | 945 | 550 |
| [plpgsql-parse](https://www.npmjs.com/package/plpgsql-parse) | 7,956 | 2,709 | 243 |
| [@pyramation/postgraphile](https://www.npmjs.com/package/@pyramation/postgraphile) | 7,913 | 108 | 36 |
| [@pgpm-testing/totp](https://www.npmjs.com/package/@pgpm-testing/totp) | 7,418 | 1,880 | 329 |
| [@constructive-io/oauth](https://www.npmjs.com/package/@constructive-io/oauth) | 7,293 | 863 | 511 |
| [@pyramation/url-domains](https://www.npmjs.com/package/@pyramation/url-domains) | 7,021 | 89 | 35 |
| [@pgpm/ltree-helpers](https://www.npmjs.com/package/@pgpm/ltree-helpers) | 6,696 | 1,105 | 523 |
| [@pgpm/default-roles](https://www.npmjs.com/package/@pgpm/default-roles) | 6,131 | 98 | 39 |
| [@pgpm-testing/utils](https://www.npmjs.com/package/@pgpm-testing/utils) | 5,184 | 366 | 21 |
| [@pyramation/upload-names](https://www.npmjs.com/package/@pyramation/upload-names) | 5,022 | 90 | 35 |
| [@pyramation/content-type-stream](https://www.npmjs.com/package/@pyramation/content-type-stream) | 4,970 | 98 | 35 |
| [@pyramation/s3-streamer](https://www.npmjs.com/package/@pyramation/s3-streamer) | 4,641 | 93 | 29 |
| [@pyramation/pg-query-context](https://www.npmjs.com/package/@pyramation/pg-query-context) | 4,405 | 40 | 17 |
| [coolir](https://www.npmjs.com/package/coolir) | 4,326 | 108 | 54 |
| [graphile-misc-plugins](https://www.npmjs.com/package/graphile-misc-plugins) | 4,062 | 50 | 29 |
| [webql-cli](https://www.npmjs.com/package/webql-cli) | 3,889 | 88 | 49 |
| [@pyramation/webql](https://www.npmjs.com/package/@pyramation/webql) | 3,552 | 76 | 28 |
| [@pgpm/meta-db](https://www.npmjs.com/package/@pgpm/meta-db) | 3,497 | 48 | 22 |
| [rego-deparser](https://www.npmjs.com/package/rego-deparser) | 3,491 | 541 | 54 |
| [@pgpm/meta-db-modules](https://www.npmjs.com/package/@pgpm/meta-db-modules) | 3,473 | 49 | 21 |
| [@pyramation/graphql-ast](https://www.npmjs.com/package/@pyramation/graphql-ast) | 3,404 | 53 | 18 |
| [@pyramation/stream-to-s3](https://www.npmjs.com/package/@pyramation/stream-to-s3) | 3,312 | 99 | 25 |
| [webql-db](https://www.npmjs.com/package/webql-db) | 3,199 | 86 | 39 |
| [@constructive-io/command-palette](https://www.npmjs.com/package/@constructive-io/command-palette) | 3,005 | 757 | 110 |
| [graphile-pgvector-plugin](https://www.npmjs.com/package/graphile-pgvector-plugin) | 2,201 | 40 | 21 |
| [standalone-module](https://www.npmjs.com/package/standalone-module) | 2,065 | 43 | 29 |
| [@pyramation/rpc-server](https://www.npmjs.com/package/@pyramation/rpc-server) | 2,002 | 53 | 17 |
| [postgraphile-plugin-pgvector](https://www.npmjs.com/package/postgraphile-plugin-pgvector) | 1,775 | 55 | 35 |
| [@pyramation/postgraphile-upload-field](https://www.npmjs.com/package/@pyramation/postgraphile-upload-field) | 1,747 | 63 | 22 |
| [cel-proto-parser](https://www.npmjs.com/package/cel-proto-parser) | 1,743 | 678 | 74 |
| [graphile-pg-textsearch-plugin](https://www.npmjs.com/package/graphile-pg-textsearch-plugin) | 1,726 | 50 | 22 |
| [@pgpm/supabase](https://www.npmjs.com/package/@pgpm/supabase) | 1,690 | 1,103 | 442 |
| [@constructive-io/http-errors](https://www.npmjs.com/package/@constructive-io/http-errors) | 1,662 | 596 | 64 |
| [@launchql/knative-job-worker](https://www.npmjs.com/package/@launchql/knative-job-worker) | 1,656 | 78 | 38 |
| [@constructive-io/fetch-api-client](https://www.npmjs.com/package/@constructive-io/fetch-api-client) | 1,633 | 550 | 54 |
| [@launchql/knative-job-service](https://www.npmjs.com/package/@launchql/knative-job-service) | 1,559 | 65 | 26 |
| [@constructive-io/seeder](https://www.npmjs.com/package/@constructive-io/seeder) | 1,480 | 67 | 24 |
| [tpsql](https://www.npmjs.com/package/tpsql) | 1,410 | 31 | 15 |
| [kubernetes-test](https://www.npmjs.com/package/kubernetes-test) | 1,399 | 483 | 52 |
| [airscript](https://www.npmjs.com/package/airscript) | 1,387 | 26 | 10 |
| [@launchql/knative-job-server](https://www.npmjs.com/package/@launchql/knative-job-server) | 1,359 | 73 | 30 |
| [@constructive-io/visual-diff](https://www.npmjs.com/package/@constructive-io/visual-diff) | 1,358 | 492 | 45 |
| [@pgpm/meta-db-test](https://www.npmjs.com/package/@pgpm/meta-db-test) | 1,306 | 55 | 21 |
| [coolir-commander-utils](https://www.npmjs.com/package/coolir-commander-utils) | 1,266 | 33 | 11 |
| [@constructive-io/node-api-client](https://www.npmjs.com/package/@constructive-io/node-api-client) | 1,261 | 475 | 41 |
| [coolir-commander](https://www.npmjs.com/package/coolir-commander) | 1,244 | 45 | 17 |
| [@pyramation/docker-env](https://www.npmjs.com/package/@pyramation/docker-env) | 1,242 | 50 | 15 |
| [@pyramation/s3-utils](https://www.npmjs.com/package/@pyramation/s3-utils) | 1,227 | 43 | 12 |
| [@pyramation/dotenv](https://www.npmjs.com/package/@pyramation/dotenv) | 1,080 | 79 | 20 |
| [@safegres/test](https://www.npmjs.com/package/@safegres/test) | 1,023 | 108 | 25 |
| *59 packages hidden (< 1,000 downloads)* | | | |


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
| _Total_ | 6,017,124 | 83,461 | 16,115 |
| [@cosmology/protobufjs](https://www.npmjs.com/package/@cosmology/protobufjs) | 1,485,332 | 34,242 | 3,300 |
| [@protobufs/google](https://www.npmjs.com/package/@protobufs/google) | 629,492 | 6,697 | 1,771 |
| [@protobufs/gogoproto](https://www.npmjs.com/package/@protobufs/gogoproto) | 629,265 | 6,659 | 1,769 |
| [@protobufs/cosmos](https://www.npmjs.com/package/@protobufs/cosmos) | 611,312 | 6,616 | 1,782 |
| [@protobufs/cosmos_proto](https://www.npmjs.com/package/@protobufs/cosmos_proto) | 609,982 | 6,334 | 1,689 |
| [@protobufs/tendermint](https://www.npmjs.com/package/@protobufs/tendermint) | 604,851 | 6,353 | 1,691 |
| [@pyramation/protobufjs](https://www.npmjs.com/package/@pyramation/protobufjs) | 440,557 | 5,025 | 1,450 |
| [@protobufs/confio](https://www.npmjs.com/package/@protobufs/confio) | 241,034 | 2,220 | 516 |
| [@protobufs/ibc](https://www.npmjs.com/package/@protobufs/ibc) | 238,159 | 2,269 | 543 |
| [@protobufs/amino](https://www.npmjs.com/package/@protobufs/amino) | 233,855 | 2,249 | 543 |
| [@protobufs/cosmwasm](https://www.npmjs.com/package/@protobufs/cosmwasm) | 221,687 | 2,191 | 527 |
| [@protobufs/osmosis](https://www.npmjs.com/package/@protobufs/osmosis) | 31,519 | 576 | 78 |
| [@protobufs/juno](https://www.npmjs.com/package/@protobufs/juno) | 4,327 | 146 | 26 |
| [@protobufs/injective](https://www.npmjs.com/package/@protobufs/injective) | 3,822 | 47 | 9 |
| [@protobufs/akash](https://www.npmjs.com/package/@protobufs/akash) | 2,747 | 102 | 26 |
| [@protobufs/stargaze](https://www.npmjs.com/package/@protobufs/stargaze) | 2,533 | 252 | 51 |
| [@protobufs/regen](https://www.npmjs.com/package/@protobufs/regen) | 2,347 | 137 | 35 |
| [@protobufs/secret](https://www.npmjs.com/package/@protobufs/secret) | 2,266 | 163 | 41 |
| [@protobufs/bcna](https://www.npmjs.com/package/@protobufs/bcna) | 2,006 | 139 | 18 |
| [@protobufs/pylons](https://www.npmjs.com/package/@protobufs/pylons) | 1,891 | 96 | 22 |
| [@protobufs/comdex](https://www.npmjs.com/package/@protobufs/comdex) | 1,575 | 70 | 15 |
| [@protobufs/axelar](https://www.npmjs.com/package/@protobufs/axelar) | 1,357 | 119 | 16 |
| [@protobufs/evmos](https://www.npmjs.com/package/@protobufs/evmos) | 1,329 | 49 | 15 |
| *27 packages hidden (< 1,000 downloads)* | | | |

### chain-registry

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 17,490,970 | 542,060 | 143,102 |
| [@chain-registry/types](https://www.npmjs.com/package/@chain-registry/types) | 5,604,149 | 152,527 | 33,568 |
| [chain-registry](https://www.npmjs.com/package/chain-registry) | 2,753,824 | 70,206 | 20,648 |
| [@chain-registry/keplr](https://www.npmjs.com/package/@chain-registry/keplr) | 2,149,597 | 68,909 | 15,853 |
| [@chain-registry/utils](https://www.npmjs.com/package/@chain-registry/utils) | 1,885,340 | 60,839 | 14,602 |
| [@chain-registry/client](https://www.npmjs.com/package/@chain-registry/client) | 1,614,200 | 60,155 | 15,153 |
| [@chain-registry/cosmostation](https://www.npmjs.com/package/@chain-registry/cosmostation) | 1,451,182 | 30,085 | 9,072 |
| [@chain-registry/v2](https://www.npmjs.com/package/@chain-registry/v2) | 446,919 | 21,591 | 4,319 |
| [@chain-registry/v2-types](https://www.npmjs.com/package/@chain-registry/v2-types) | 415,280 | 20,892 | 4,014 |
| [@chain-registry/assets](https://www.npmjs.com/package/@chain-registry/assets) | 271,680 | 14,437 | 5,796 |
| [@chain-registry/osmosis](https://www.npmjs.com/package/@chain-registry/osmosis) | 225,216 | 10,841 | 5,071 |
| [@chain-registry/juno](https://www.npmjs.com/package/@chain-registry/juno) | 164,277 | 8,496 | 4,377 |
| [@chain-registry/interfaces](https://www.npmjs.com/package/@chain-registry/interfaces) | 110,734 | 6,140 | 2,633 |
| [@chain-registry/workflows](https://www.npmjs.com/package/@chain-registry/workflows) | 99,605 | 5,588 | 2,608 |
| [@chain-registry/cli](https://www.npmjs.com/package/@chain-registry/cli) | 96,064 | 5,568 | 2,621 |
| [@chain-registry/v2-keplr](https://www.npmjs.com/package/@chain-registry/v2-keplr) | 61,703 | 1,100 | 519 |
| [@chain-registry/v2-utils](https://www.npmjs.com/package/@chain-registry/v2-utils) | 51,540 | 1,657 | 791 |
| [@chain-registry/v2-client](https://www.npmjs.com/package/@chain-registry/v2-client) | 47,893 | 1,625 | 788 |
| [@chain-registry/v2-cosmostation](https://www.npmjs.com/package/@chain-registry/v2-cosmostation) | 41,767 | 1,404 | 669 |

### cosmos-kit

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 3,749,283 | 119,395 | 25,414 |
| [@cosmos-kit/core](https://www.npmjs.com/package/@cosmos-kit/core) | 1,444,678 | 43,003 | 8,042 |
| [@cosmos-kit/walletconnect](https://www.npmjs.com/package/@cosmos-kit/walletconnect) | 985,032 | 30,819 | 3,946 |
| [@cosmos-kit/react-lite](https://www.npmjs.com/package/@cosmos-kit/react-lite) | 609,206 | 19,954 | 5,842 |
| [@cosmos-kit/react](https://www.npmjs.com/package/@cosmos-kit/react) | 587,257 | 20,731 | 6,187 |
| [cosmos-kit](https://www.npmjs.com/package/cosmos-kit) | 123,110 | 4,888 | 1,397 |

### cosmos-kit-wallets

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 17,202,175 | 396,914 | 81,566 |
| [@cosmos-kit/keplr-extension](https://www.npmjs.com/package/@cosmos-kit/keplr-extension) | 961,365 | 34,094 | 6,180 |
| [@cosmos-kit/keplr-mobile](https://www.npmjs.com/package/@cosmos-kit/keplr-mobile) | 908,733 | 30,529 | 3,928 |
| [@cosmos-kit/keplr](https://www.npmjs.com/package/@cosmos-kit/keplr) | 895,601 | 13,739 | 3,484 |
| [@cosmos-kit/leap-extension](https://www.npmjs.com/package/@cosmos-kit/leap-extension) | 817,174 | 9,103 | 2,483 |
| [@cosmos-kit/leap](https://www.npmjs.com/package/@cosmos-kit/leap) | 781,852 | 8,423 | 2,347 |
| [@cosmos-kit/cosmostation-extension](https://www.npmjs.com/package/@cosmos-kit/cosmostation-extension) | 762,046 | 15,484 | 2,928 |
| [@cosmos-kit/leap-mobile](https://www.npmjs.com/package/@cosmos-kit/leap-mobile) | 735,142 | 7,750 | 1,942 |
| [@cosmos-kit/leap-metamask-cosmos-snap](https://www.npmjs.com/package/@cosmos-kit/leap-metamask-cosmos-snap) | 692,540 | 7,712 | 1,729 |
| [@cosmos-kit/cosmostation](https://www.npmjs.com/package/@cosmos-kit/cosmostation) | 681,356 | 7,569 | 2,148 |
| [@cosmos-kit/cosmostation-mobile](https://www.npmjs.com/package/@cosmos-kit/cosmostation-mobile) | 664,132 | 7,448 | 2,086 |
| [@cosmos-kit/okxwallet-extension](https://www.npmjs.com/package/@cosmos-kit/okxwallet-extension) | 593,270 | 17,671 | 1,596 |
| [@cosmos-kit/xdefi-extension](https://www.npmjs.com/package/@cosmos-kit/xdefi-extension) | 575,604 | 15,188 | 871 |
| [@cosmos-kit/trust-extension](https://www.npmjs.com/package/@cosmos-kit/trust-extension) | 554,314 | 17,909 | 1,873 |
| [@cosmos-kit/station-extension](https://www.npmjs.com/package/@cosmos-kit/station-extension) | 551,724 | 16,163 | 1,216 |
| [@cosmos-kit/trust](https://www.npmjs.com/package/@cosmos-kit/trust) | 544,610 | 6,354 | 1,806 |
| [@cosmos-kit/trust-mobile](https://www.npmjs.com/package/@cosmos-kit/trust-mobile) | 544,004 | 6,361 | 1,766 |
| [@cosmos-kit/station](https://www.npmjs.com/package/@cosmos-kit/station) | 526,315 | 4,458 | 1,077 |
| [@cosmos-kit/xdefi](https://www.npmjs.com/package/@cosmos-kit/xdefi) | 520,737 | 3,294 | 690 |
| [@cosmos-kit/cdcwallet-extension](https://www.npmjs.com/package/@cosmos-kit/cdcwallet-extension) | 486,162 | 16,034 | 1,085 |
| [@cosmos-kit/okxwallet](https://www.npmjs.com/package/@cosmos-kit/okxwallet) | 469,785 | 1,971 | 537 |
| [@cosmos-kit/cdcwallet](https://www.npmjs.com/package/@cosmos-kit/cdcwallet) | 462,248 | 4,305 | 950 |
| [@cosmos-kit/omni-mobile](https://www.npmjs.com/package/@cosmos-kit/omni-mobile) | 157,149 | 5,755 | 1,672 |
| [@cosmos-kit/omni](https://www.npmjs.com/package/@cosmos-kit/omni) | 152,735 | 5,680 | 1,650 |
| [@cosmos-kit/compass-extension](https://www.npmjs.com/package/@cosmos-kit/compass-extension) | 151,522 | 6,401 | 1,652 |
| [@cosmos-kit/ledger](https://www.npmjs.com/package/@cosmos-kit/ledger) | 148,839 | 6,312 | 1,652 |
| [@cosmos-kit/compass](https://www.npmjs.com/package/@cosmos-kit/compass) | 143,666 | 6,258 | 1,643 |
| [@cosmos-kit/coin98](https://www.npmjs.com/package/@cosmos-kit/coin98) | 138,201 | 5,589 | 1,522 |
| [@cosmos-kit/fin-extension](https://www.npmjs.com/package/@cosmos-kit/fin-extension) | 137,767 | 5,054 | 1,366 |
| [@cosmos-kit/coin98-extension](https://www.npmjs.com/package/@cosmos-kit/coin98-extension) | 137,000 | 5,392 | 1,530 |
| [@cosmos-kit/fin](https://www.npmjs.com/package/@cosmos-kit/fin) | 132,086 | 5,012 | 1,355 |
| [@cosmos-kit/exodus-extension](https://www.npmjs.com/package/@cosmos-kit/exodus-extension) | 131,278 | 5,329 | 1,406 |
| [@cosmos-kit/shell-extension](https://www.npmjs.com/package/@cosmos-kit/shell-extension) | 130,377 | 5,296 | 1,413 |
| [@cosmos-kit/exodus](https://www.npmjs.com/package/@cosmos-kit/exodus) | 129,105 | 5,240 | 1,381 |
| [@cosmos-kit/shell](https://www.npmjs.com/package/@cosmos-kit/shell) | 128,333 | 5,181 | 1,378 |
| [@cosmos-kit/vectis](https://www.npmjs.com/package/@cosmos-kit/vectis) | 118,754 | 3,703 | 1,125 |
| [@cosmos-kit/vectis-extension](https://www.npmjs.com/package/@cosmos-kit/vectis-extension) | 115,623 | 3,605 | 1,006 |
| [@cosmos-kit/owallet](https://www.npmjs.com/package/@cosmos-kit/owallet) | 106,773 | 4,596 | 1,100 |
| [@cosmos-kit/owallet-extension](https://www.npmjs.com/package/@cosmos-kit/owallet-extension) | 106,143 | 4,557 | 1,066 |
| [@cosmos-kit/tailwind-extension](https://www.npmjs.com/package/@cosmos-kit/tailwind-extension) | 101,401 | 4,435 | 1,009 |
| [@cosmos-kit/tailwind](https://www.npmjs.com/package/@cosmos-kit/tailwind) | 101,360 | 4,481 | 1,023 |
| [@cosmos-kit/frontier-extension](https://www.npmjs.com/package/@cosmos-kit/frontier-extension) | 96,813 | 3,468 | 897 |
| [@cosmos-kit/frontier](https://www.npmjs.com/package/@cosmos-kit/frontier) | 95,264 | 3,361 | 895 |
| [@cosmos-kit/cosmos-extension-metamask](https://www.npmjs.com/package/@cosmos-kit/cosmos-extension-metamask) | 88,899 | 2,232 | 556 |
| [@cosmos-kit/galaxy-station-extension](https://www.npmjs.com/package/@cosmos-kit/galaxy-station-extension) | 77,019 | 3,824 | 887 |
| [@cosmos-kit/galaxy-station](https://www.npmjs.com/package/@cosmos-kit/galaxy-station) | 76,914 | 3,788 | 889 |
| [@cosmos-kit/owallet-mobile](https://www.npmjs.com/package/@cosmos-kit/owallet-mobile) | 66,355 | 2,875 | 798 |
| [@cosmos-kit/web3auth](https://www.npmjs.com/package/@cosmos-kit/web3auth) | 55,687 | 3,201 | 1,136 |
| [@cosmos-kit/ctrl-extension](https://www.npmjs.com/package/@cosmos-kit/ctrl-extension) | 52,228 | 2,566 | 697 |
| [@cosmos-kit/ctrl](https://www.npmjs.com/package/@cosmos-kit/ctrl) | 52,130 | 2,519 | 713 |
| [@cosmos-kit/galaxy-station-mobile](https://www.npmjs.com/package/@cosmos-kit/galaxy-station-mobile) | 45,199 | 2,532 | 731 |
| [@cosmos-kit/okto-extension](https://www.npmjs.com/package/@cosmos-kit/okto-extension) | 43,778 | 421 | 106 |
| [@cosmos-kit/bitgetwallet-extension](https://www.npmjs.com/package/@cosmos-kit/bitgetwallet-extension) | 20,139 | 2,153 | 618 |
| [@cosmos-kit/ninji-extension](https://www.npmjs.com/package/@cosmos-kit/ninji-extension) | 18,488 | 768 | 225 |
| [@cosmos-kit/imtoken-extension](https://www.npmjs.com/package/@cosmos-kit/imtoken-extension) | 18,392 | 449 | 106 |
| [@cosmos-kit/imtoken](https://www.npmjs.com/package/@cosmos-kit/imtoken) | 18,115 | 417 | 112 |
| [@cosmos-kit/ninji](https://www.npmjs.com/package/@cosmos-kit/ninji) | 17,303 | 778 | 268 |
| [@cosmos-kit/ins](https://www.npmjs.com/package/@cosmos-kit/ins) | 15,310 | 750 | 237 |
| [@cosmos-kit/leap-capsule-social-login](https://www.npmjs.com/package/@cosmos-kit/leap-capsule-social-login) | 14,651 | 582 | 177 |
| [@cosmos-kit/initia-extension](https://www.npmjs.com/package/@cosmos-kit/initia-extension) | 10,710 | 873 | 269 |
| [@cosmos-kit/initia](https://www.npmjs.com/package/@cosmos-kit/initia) | 9,976 | 852 | 241 |
| [@cosmos-kit/gatewallet-extension](https://www.npmjs.com/package/@cosmos-kit/gatewallet-extension) | 9,131 | 1,842 | 640 |
| [@cosmos-kit/walletconnect-v1](https://www.npmjs.com/package/@cosmos-kit/walletconnect-v1) | 8,108 | 171 | 53 |
| [@cosmos-wallet/react](https://www.npmjs.com/package/@cosmos-wallet/react) | 7,807 | 154 | 49 |
| [@cosmos-wallet/core](https://www.npmjs.com/package/@cosmos-wallet/core) | 7,347 | 175 | 39 |
| [@cosmos-wallet/registry](https://www.npmjs.com/package/@cosmos-wallet/registry) | 5,274 | 82 | 24 |
| [@cosmos-kit/types](https://www.npmjs.com/package/@cosmos-kit/types) | 5,090 | 49 | 15 |
| [@cosmos-wallet/keplr](https://www.npmjs.com/package/@cosmos-wallet/keplr) | 5,064 | 90 | 17 |
| [@cosmos-wallet/types](https://www.npmjs.com/package/@cosmos-wallet/types) | 4,905 | 75 | 18 |
| [@cosmos-kit/registry](https://www.npmjs.com/package/@cosmos-kit/registry) | 4,507 | 171 | 58 |
| [@cosmos-kit/config](https://www.npmjs.com/package/@cosmos-kit/config) | 4,185 | 122 | 39 |
| [@cosmos-kit/arculus-mobile](https://www.npmjs.com/package/@cosmos-kit/arculus-mobile) | 4,003 | 394 | 83 |
| [@cosmos-kit/arculus](https://www.npmjs.com/package/@cosmos-kit/arculus) | 3,908 | 416 | 75 |
| [@cosmos-kit/aria-extension](https://www.npmjs.com/package/@cosmos-kit/aria-extension) | 3,544 | 450 | 109 |
| [@cosmos-kit/walletconnect-v2](https://www.npmjs.com/package/@cosmos-kit/walletconnect-v2) | 3,496 | 108 | 28 |
| [@cosmos-kit/prax-extension](https://www.npmjs.com/package/@cosmos-kit/prax-extension) | 3,463 | 455 | 111 |
| [@cosmos-kit/gatewallet](https://www.npmjs.com/package/@cosmos-kit/gatewallet) | 3,191 | 427 | 102 |
| [@cosmos-kit/wallets](https://www.npmjs.com/package/@cosmos-kit/wallets) | 2,936 | 186 | 25 |
| [@cosmos-kit/aria-mobile](https://www.npmjs.com/package/@cosmos-kit/aria-mobile) | 2,570 | 389 | 77 |
| [@cosmos-kit/terrastation-extension](https://www.npmjs.com/package/@cosmos-kit/terrastation-extension) | 2,543 | 56 | 20 |
| [@cosmos-kit/terrastation](https://www.npmjs.com/package/@cosmos-kit/terrastation) | 2,526 | 59 | 23 |
| [@cosmos-kit/aria](https://www.npmjs.com/package/@cosmos-kit/aria) | 2,447 | 342 | 74 |
| [@cosmos-kit/bitgetwallet](https://www.npmjs.com/package/@cosmos-kit/bitgetwallet) | 2,339 | 417 | 99 |
| [@cosmos-kit/vultisig-extension](https://www.npmjs.com/package/@cosmos-kit/vultisig-extension) | 2,216 | 496 | 157 |
| [@cosmos-kit/foxwallet-extension](https://www.npmjs.com/package/@cosmos-kit/foxwallet-extension) | 2,138 | 441 | 64 |
| [@cosmos-kit/figure-markets-mobile](https://www.npmjs.com/package/@cosmos-kit/figure-markets-mobile) | 2,046 | 353 | 71 |
| [@cosmos-kit/vultisig](https://www.npmjs.com/package/@cosmos-kit/vultisig) | 1,957 | 423 | 104 |
| [@cosmos-kit/foxwallet](https://www.npmjs.com/package/@cosmos-kit/foxwallet) | 1,946 | 342 | 70 |
| [@cosmos-kit/figure-markets](https://www.npmjs.com/package/@cosmos-kit/figure-markets) | 1,922 | 333 | 73 |
| *2 packages hidden (< 1,000 downloads)* | | | |

### telescope

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 16,271,323 | 584,599 | 118,452 |
| [@osmonauts/lcd](https://www.npmjs.com/package/@osmonauts/lcd) | 6,191,891 | 383,866 | 88,353 |
| [@cosmology/utils](https://www.npmjs.com/package/@cosmology/utils) | 1,318,047 | 33,783 | 3,158 |
| [@cosmology/types](https://www.npmjs.com/package/@cosmology/types) | 1,317,134 | 33,903 | 3,225 |
| [@cosmology/proto-parser](https://www.npmjs.com/package/@cosmology/proto-parser) | 1,287,942 | 33,730 | 3,226 |
| [@cosmology/lcd](https://www.npmjs.com/package/@cosmology/lcd) | 1,083,684 | 16,369 | 3,866 |
| [@cosmology/ast](https://www.npmjs.com/package/@cosmology/ast) | 988,546 | 22,249 | 3,226 |
| [@cosmology/telescope](https://www.npmjs.com/package/@cosmology/telescope) | 839,312 | 18,226 | 2,006 |
| [@osmonauts/helpers](https://www.npmjs.com/package/@osmonauts/helpers) | 830,457 | 12,224 | 2,317 |
| [@osmonauts/telescope](https://www.npmjs.com/package/@osmonauts/telescope) | 504,868 | 6,692 | 2,084 |
| [@osmonauts/ast](https://www.npmjs.com/package/@osmonauts/ast) | 487,421 | 6,357 | 1,916 |
| [@osmonauts/proto-parser](https://www.npmjs.com/package/@osmonauts/proto-parser) | 485,404 | 5,744 | 1,731 |
| [@osmonauts/types](https://www.npmjs.com/package/@osmonauts/types) | 479,121 | 5,643 | 1,669 |
| [@osmonauts/utils](https://www.npmjs.com/package/@osmonauts/utils) | 457,496 | 5,813 | 1,675 |

### cosmwasm

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 3,881,353 | 71,920 | 15,190 |
| [@cosmwasm/ts-codegen](https://www.npmjs.com/package/@cosmwasm/ts-codegen) | 1,841,576 | 32,428 | 6,483 |
| [wasm-ast-types](https://www.npmjs.com/package/wasm-ast-types) | 1,688,657 | 25,252 | 4,040 |
| [@cosmwasm/ts-codegen-types](https://www.npmjs.com/package/@cosmwasm/ts-codegen-types) | 158,966 | 6,502 | 2,128 |
| [@cosmwasm/ts-codegen-ast](https://www.npmjs.com/package/@cosmwasm/ts-codegen-ast) | 154,210 | 6,735 | 2,200 |
| [cosmwasm-typescript-gen](https://www.npmjs.com/package/cosmwasm-typescript-gen) | 24,217 | 491 | 184 |
| [@cosmjson/wasmswap](https://www.npmjs.com/package/@cosmjson/wasmswap) | 3,113 | 75 | 16 |
| [@cosmjson/stargaze-minter](https://www.npmjs.com/package/@cosmjson/stargaze-minter) | 1,334 | 35 | 11 |
| [@cosmjson/stargaze-sg721](https://www.npmjs.com/package/@cosmjson/stargaze-sg721) | 1,312 | 44 | 18 |
| *13 packages hidden (< 1,000 downloads)* | | | |

### interchain-js

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 3,917,915 | 234,931 | 40,571 |
| [@interchainjs/auth](https://www.npmjs.com/package/@interchainjs/auth) | 407,236 | 21,067 | 3,621 |
| [@interchainjs/types](https://www.npmjs.com/package/@interchainjs/types) | 380,600 | 20,577 | 3,431 |
| [@interchainjs/utils](https://www.npmjs.com/package/@interchainjs/utils) | 379,077 | 21,753 | 3,463 |
| [@interchainjs/math](https://www.npmjs.com/package/@interchainjs/math) | 343,422 | 20,096 | 3,249 |
| [@interchainjs/crypto](https://www.npmjs.com/package/@interchainjs/crypto) | 340,545 | 19,662 | 3,188 |
| [@interchainjs/encoding](https://www.npmjs.com/package/@interchainjs/encoding) | 340,472 | 19,808 | 3,153 |
| [@interchainjs/cosmos-types](https://www.npmjs.com/package/@interchainjs/cosmos-types) | 334,997 | 20,706 | 3,465 |
| [@interchainjs/cosmos](https://www.npmjs.com/package/@interchainjs/cosmos) | 334,723 | 21,008 | 3,718 |
| [@interchainjs/amino](https://www.npmjs.com/package/@interchainjs/amino) | 299,728 | 19,686 | 3,187 |
| [@interchainjs/pubkey](https://www.npmjs.com/package/@interchainjs/pubkey) | 299,510 | 19,811 | 3,187 |
| [interchainjs](https://www.npmjs.com/package/interchainjs) | 223,446 | 9,755 | 1,671 |
| [@interchainjs/ethereum](https://www.npmjs.com/package/@interchainjs/ethereum) | 91,697 | 10,324 | 1,834 |
| [injectivejs](https://www.npmjs.com/package/injectivejs) | 24,376 | 1,058 | 457 |
| [@interchainjs/injective](https://www.npmjs.com/package/@interchainjs/injective) | 22,088 | 1,063 | 488 |
| [@interchainjs/solana](https://www.npmjs.com/package/@interchainjs/solana) | 16,953 | 2,947 | 271 |
| [@interchainjs/react](https://www.npmjs.com/package/@interchainjs/react) | 14,262 | 749 | 337 |
| [injective-react](https://www.npmjs.com/package/injective-react) | 12,870 | 774 | 374 |
| [injective-vue](https://www.npmjs.com/package/injective-vue) | 11,596 | 748 | 370 |
| [@interchainjs/vue](https://www.npmjs.com/package/@interchainjs/vue) | 11,296 | 1,145 | 447 |
| [interchain-rpc](https://www.npmjs.com/package/interchain-rpc) | 8,339 | 218 | 75 |
| [interchain46](https://www.npmjs.com/package/interchain46) | 2,711 | 176 | 56 |
| [interchain-react](https://www.npmjs.com/package/interchain-react) | 1,816 | 96 | 35 |
| [@interchainjs/ethermint](https://www.npmjs.com/package/@interchainjs/ethermint) | 1,772 | 108 | 23 |
| [interchain-vue](https://www.npmjs.com/package/interchain-vue) | 1,345 | 87 | 38 |
| [interchain-registry](https://www.npmjs.com/package/interchain-registry) | 1,333 | 715 | 201 |
| [interchain-lcd](https://www.npmjs.com/package/interchain-lcd) | 1,099 | 46 | 16 |
| [interchain-connect](https://www.npmjs.com/package/interchain-connect) | 1,040 | 87 | 12 |
| *21 packages hidden (< 1,000 downloads)* | | | |

### hyperwebjs

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 71,281 | 5,530 | 1,886 |
| [@hyperweb/telescope](https://www.npmjs.com/package/@hyperweb/telescope) | 55,384 | 4,778 | 1,663 |
| [hyperwebjs](https://www.npmjs.com/package/hyperwebjs) | 5,599 | 228 | 68 |
| [@hyperweb/build](https://www.npmjs.com/package/@hyperweb/build) | 3,509 | 127 | 30 |
| [@hyperweb/mcp-server](https://www.npmjs.com/package/@hyperweb/mcp-server) | 1,567 | 103 | 28 |
| [create-hyperweb-app](https://www.npmjs.com/package/create-hyperweb-app) | 1,511 | 77 | 23 |
| [@hyperweb/parse](https://www.npmjs.com/package/@hyperweb/parse) | 1,335 | 55 | 18 |
| *5 packages hidden (< 1,000 downloads)* | | | |

### interchain-kit

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 252,108 | 22,594 | 4,183 |
| [@interchain-kit/core](https://www.npmjs.com/package/@interchain-kit/core) | 158,700 | 12,598 | 1,948 |
| [@interchain-kit/react](https://www.npmjs.com/package/@interchain-kit/react) | 55,459 | 3,936 | 808 |
| [@interchain-kit/vue](https://www.npmjs.com/package/@interchain-kit/vue) | 19,488 | 4,934 | 841 |
| [interchain-kit](https://www.npmjs.com/package/interchain-kit) | 18,461 | 1,126 | 586 |

### interchain-kit-wallets

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 576,854 | 40,374 | 12,124 |
| [@interchain-kit/keplr-extension](https://www.npmjs.com/package/@interchain-kit/keplr-extension) | 103,715 | 7,989 | 1,346 |
| [@interchain-kit/leap-extension](https://www.npmjs.com/package/@interchain-kit/leap-extension) | 85,108 | 6,321 | 1,256 |
| [@interchain-kit/okx-extension](https://www.npmjs.com/package/@interchain-kit/okx-extension) | 67,248 | 1,668 | 617 |
| [@interchain-kit/cosmostation-extension](https://www.npmjs.com/package/@interchain-kit/cosmostation-extension) | 28,875 | 1,939 | 589 |
| [@interchain-kit/store](https://www.npmjs.com/package/@interchain-kit/store) | 25,668 | 2,900 | 239 |
| [@interchain-kit/keplr-mobile](https://www.npmjs.com/package/@interchain-kit/keplr-mobile) | 20,311 | 1,303 | 596 |
| [@interchain-kit/leap-mobile](https://www.npmjs.com/package/@interchain-kit/leap-mobile) | 19,132 | 1,251 | 559 |
| [@interchain-kit/coin98-extension](https://www.npmjs.com/package/@interchain-kit/coin98-extension) | 19,123 | 1,274 | 602 |
| [@interchain-kit/cosmos-extension-metamask](https://www.npmjs.com/package/@interchain-kit/cosmos-extension-metamask) | 18,776 | 1,049 | 481 |
| [@interchain-kit/ledger](https://www.npmjs.com/package/@interchain-kit/ledger) | 18,287 | 1,350 | 548 |
| [@interchain-kit/mock-wallet](https://www.npmjs.com/package/@interchain-kit/mock-wallet) | 16,205 | 1,207 | 508 |
| [@interchain-kit/leap-cosmos-extension-metamask](https://www.npmjs.com/package/@interchain-kit/leap-cosmos-extension-metamask) | 16,100 | 1,144 | 465 |
| [@interchain-kit/frontier-extension](https://www.npmjs.com/package/@interchain-kit/frontier-extension) | 15,896 | 1,119 | 521 |
| [@interchain-kit/galaxy-station-extension](https://www.npmjs.com/package/@interchain-kit/galaxy-station-extension) | 15,712 | 1,136 | 519 |
| [@interchain-kit/station-extension](https://www.npmjs.com/package/@interchain-kit/station-extension) | 15,661 | 1,107 | 501 |
| [@interchain-kit/trust-extension](https://www.npmjs.com/package/@interchain-kit/trust-extension) | 14,159 | 1,043 | 447 |
| [@interchain-kit/xdefi-extension](https://www.npmjs.com/package/@interchain-kit/xdefi-extension) | 12,614 | 799 | 339 |
| [@interchain-kit/metamask-extension](https://www.npmjs.com/package/@interchain-kit/metamask-extension) | 10,521 | 881 | 319 |
| [@interchain-kit/compass-extension](https://www.npmjs.com/package/@interchain-kit/compass-extension) | 10,269 | 802 | 332 |
| [@interchain-kit/fin-extension](https://www.npmjs.com/package/@interchain-kit/fin-extension) | 9,033 | 707 | 272 |
| [@interchain-kit/exodus-extension](https://www.npmjs.com/package/@interchain-kit/exodus-extension) | 8,645 | 710 | 274 |
| [@interchain-kit/ninji-extension](https://www.npmjs.com/package/@interchain-kit/ninji-extension) | 7,523 | 660 | 245 |
| [@interchain-kit/shell-extension](https://www.npmjs.com/package/@interchain-kit/shell-extension) | 6,902 | 593 | 221 |
| [@interchain-kit/phantom-extension](https://www.npmjs.com/package/@interchain-kit/phantom-extension) | 3,721 | 421 | 111 |
| [@interchain-kit/backpack-extension](https://www.npmjs.com/package/@interchain-kit/backpack-extension) | 2,735 | 342 | 80 |
| [@interchain-kit/vultisig-extension](https://www.npmjs.com/package/@interchain-kit/vultisig-extension) | 2,465 | 326 | 64 |
| [@interchain-kit/solflare-extension](https://www.npmjs.com/package/@interchain-kit/solflare-extension) | 2,450 | 333 | 73 |

### interchain-ui

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 637,209 | 29,277 | 7,099 |
| [@interchain-ui/react](https://www.npmjs.com/package/@interchain-ui/react) | 597,064 | 23,213 | 5,880 |
| [@interchain-ui/vue](https://www.npmjs.com/package/@interchain-ui/vue) | 24,026 | 5,032 | 881 |
| [@interchain-ui/react-no-ssr](https://www.npmjs.com/package/@interchain-ui/react-no-ssr) | 13,622 | 907 | 290 |
| [@interweb-ui/cli](https://www.npmjs.com/package/@interweb-ui/cli) | 1,230 | 54 | 21 |
| *2 packages hidden (< 1,000 downloads)* | | | |

### osmosis

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 976,050 | 19,294 | 5,366 |
| [osmojs](https://www.npmjs.com/package/osmojs) | 829,249 | 16,071 | 4,755 |
| [osmo-query](https://www.npmjs.com/package/osmo-query) | 64,563 | 1,834 | 238 |
| [@osmonauts/math](https://www.npmjs.com/package/@osmonauts/math) | 43,631 | 384 | 101 |
| [@osmosis-labs/math](https://www.npmjs.com/package/@osmosis-labs/math) | 14,998 | 227 | 60 |
| [@osmosis-labs/pools](https://www.npmjs.com/package/@osmosis-labs/pools) | 8,691 | 245 | 51 |
| [@osmosis-labs/stores](https://www.npmjs.com/package/@osmosis-labs/stores) | 5,259 | 197 | 52 |
| [@osmosis-labs/proto-codecs](https://www.npmjs.com/package/@osmosis-labs/proto-codecs) | 5,061 | 73 | 19 |
| [osmojs-rc](https://www.npmjs.com/package/osmojs-rc) | 1,657 | 87 | 28 |
| *6 packages hidden (< 1,000 downloads)* | | | |

### starship

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 173,766 | 9,809 | 4,644 |
| [@starship-ci/client](https://www.npmjs.com/package/@starship-ci/client) | 55,352 | 3,049 | 1,374 |
| [@starship-ci/cli](https://www.npmjs.com/package/@starship-ci/cli) | 53,414 | 3,010 | 1,388 |
| [starshipjs](https://www.npmjs.com/package/starshipjs) | 52,184 | 2,608 | 1,302 |
| [@starship-ci/types](https://www.npmjs.com/package/@starship-ci/types) | 11,499 | 1,082 | 559 |
| [@starship-ci/generator](https://www.npmjs.com/package/@starship-ci/generator) | 1,317 | 60 | 21 |

### cosmology

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 605,148 | 15,417 | 4,872 |
| [interchain](https://www.npmjs.com/package/interchain) | 107,341 | 1,369 | 539 |
| [@cosmology/core](https://www.npmjs.com/package/@cosmology/core) | 61,978 | 1,621 | 540 |
| [cosmjs-utils](https://www.npmjs.com/package/cosmjs-utils) | 56,188 | 1,317 | 215 |
| [@cosmology/cli](https://www.npmjs.com/package/@cosmology/cli) | 47,256 | 784 | 316 |
| [cosmology](https://www.npmjs.com/package/cosmology) | 45,474 | 1,692 | 670 |
| [@cosmology-ui/react](https://www.npmjs.com/package/@cosmology-ui/react) | 34,491 | 572 | 122 |
| [@cosmology-ui/utils](https://www.npmjs.com/package/@cosmology-ui/utils) | 27,161 | 468 | 81 |
| [interchain-query](https://www.npmjs.com/package/interchain-query) | 24,421 | 414 | 167 |
| [thorchain](https://www.npmjs.com/package/thorchain) | 16,563 | 364 | 81 |
| [@cosmonauts/osmosis](https://www.npmjs.com/package/@cosmonauts/osmosis) | 10,516 | 599 | 171 |
| [@cosmonauts/telescope](https://www.npmjs.com/package/@cosmonauts/telescope) | 9,770 | 244 | 86 |
| [@osmonauts/osmosis](https://www.npmjs.com/package/@osmonauts/osmosis) | 7,453 | 307 | 103 |
| [@osmonauts/babel](https://www.npmjs.com/package/@osmonauts/babel) | 6,675 | 166 | 71 |
| [create-cosmwasm-app](https://www.npmjs.com/package/create-cosmwasm-app) | 6,480 | 204 | 113 |
| [@cosmology/cosmos-registry](https://www.npmjs.com/package/@cosmology/cosmos-registry) | 6,339 | 190 | 55 |
| [@pyramation/crypto-keys](https://www.npmjs.com/package/@pyramation/crypto-keys) | 5,959 | 77 | 30 |
| [@pyramation/crypto-coins](https://www.npmjs.com/package/@pyramation/crypto-coins) | 5,104 | 62 | 23 |
| [@pyramation/crypto-networks](https://www.npmjs.com/package/@pyramation/crypto-networks) | 4,698 | 56 | 22 |
| [stargaze-zone](https://www.npmjs.com/package/stargaze-zone) | 4,541 | 85 | 39 |
| [@osmonauts/ast-gen](https://www.npmjs.com/package/@osmonauts/ast-gen) | 3,661 | 74 | 21 |
| [cosmscript](https://www.npmjs.com/package/cosmscript) | 3,657 | 96 | 52 |
| [dydx](https://www.npmjs.com/package/dydx) | 3,563 | 39 | 9 |
| [@cosmology-ui/connect-modal](https://www.npmjs.com/package/@cosmology-ui/connect-modal) | 3,428 | 107 | 28 |
| [@cosmology-ui/chain-dropdown](https://www.npmjs.com/package/@cosmology-ui/chain-dropdown) | 3,412 | 104 | 26 |
| [@cosmology-ui/buttons](https://www.npmjs.com/package/@cosmology-ui/buttons) | 3,385 | 106 | 26 |
| [@cosmology-ui/copy-address-button](https://www.npmjs.com/package/@cosmology-ui/copy-address-button) | 3,383 | 112 | 26 |
| [@cosmology-ui/theme](https://www.npmjs.com/package/@cosmology-ui/theme) | 3,382 | 107 | 26 |
| [@cosmology-ui/base](https://www.npmjs.com/package/@cosmology-ui/base) | 3,311 | 96 | 24 |
| [@pyramation/crypto-cli](https://www.npmjs.com/package/@pyramation/crypto-cli) | 3,300 | 94 | 29 |
| [@cosmology-ui/animation](https://www.npmjs.com/package/@cosmology-ui/animation) | 3,279 | 103 | 23 |
| [@cosmology-ui/swap](https://www.npmjs.com/package/@cosmology-ui/swap) | 3,033 | 98 | 23 |
| [@cosmonauts/ast-gen](https://www.npmjs.com/package/@cosmonauts/ast-gen) | 2,611 | 80 | 22 |
| [badkidsjs](https://www.npmjs.com/package/badkidsjs) | 2,598 | 101 | 38 |
| [@cosmonauts/protobuf](https://www.npmjs.com/package/@cosmonauts/protobuf) | 2,486 | 87 | 34 |
| [@cosmology/react](https://www.npmjs.com/package/@cosmology/react) | 2,180 | 70 | 23 |
| [dexmos](https://www.npmjs.com/package/dexmos) | 2,046 | 68 | 35 |
| [@cosmology/protobufs](https://www.npmjs.com/package/@cosmology/protobufs) | 1,981 | 70 | 26 |
| [@uni-sign/cosmos-msgs](https://www.npmjs.com/package/@uni-sign/cosmos-msgs) | 1,957 | 72 | 25 |
| [@pyramation/cosmos-registry](https://www.npmjs.com/package/@pyramation/cosmos-registry) | 1,946 | 64 | 22 |
| [@cosmology/ts-codegen-types](https://www.npmjs.com/package/@cosmology/ts-codegen-types) | 1,740 | 55 | 15 |
| [chain-registry-utils](https://www.npmjs.com/package/chain-registry-utils) | 1,681 | 58 | 27 |
| [@uni-sign/cosmos-query](https://www.npmjs.com/package/@uni-sign/cosmos-query) | 1,666 | 59 | 20 |
| [@uni-sign/types](https://www.npmjs.com/package/@uni-sign/types) | 1,651 | 74 | 23 |
| [@uni-sign/cosmos](https://www.npmjs.com/package/@uni-sign/cosmos) | 1,647 | 60 | 19 |
| [@cosmology/cosmjs](https://www.npmjs.com/package/@cosmology/cosmjs) | 1,640 | 82 | 24 |
| [cosmoscript](https://www.npmjs.com/package/cosmoscript) | 1,572 | 102 | 26 |
| [@uni-sign/utils](https://www.npmjs.com/package/@uni-sign/utils) | 1,547 | 68 | 21 |
| [mesh-security](https://www.npmjs.com/package/mesh-security) | 1,513 | 55 | 25 |
| [@cosmonauts/cosmos](https://www.npmjs.com/package/@cosmonauts/cosmos) | 1,469 | 87 | 18 |
| [teslapi](https://www.npmjs.com/package/teslapi) | 1,434 | 49 | 14 |
| [teritorijs](https://www.npmjs.com/package/teritorijs) | 1,381 | 77 | 18 |
| [teritori](https://www.npmjs.com/package/teritori) | 1,224 | 67 | 20 |
| [@uni-sign/auth](https://www.npmjs.com/package/@uni-sign/auth) | 1,188 | 87 | 23 |
| [@pyramation/osmojs](https://www.npmjs.com/package/@pyramation/osmojs) | 1,170 | 28 | 7 |
| [@cosmonauts/cosmos-msgs](https://www.npmjs.com/package/@cosmonauts/cosmos-msgs) | 1,162 | 59 | 13 |
| [cpbf](https://www.npmjs.com/package/cpbf) | 1,155 | 46 | 18 |
| [@uni-sign/ethereum](https://www.npmjs.com/package/@uni-sign/ethereum) | 1,147 | 89 | 20 |
| [connect-interchain](https://www.npmjs.com/package/connect-interchain) | 1,093 | 130 | 35 |
| [@cosmonauts/cosmjs](https://www.npmjs.com/package/@cosmonauts/cosmjs) | 1,060 | 80 | 18 |
| [cosmos-connect](https://www.npmjs.com/package/cosmos-connect) | 1,040 | 54 | 18 |
| [terrascope](https://www.npmjs.com/package/terrascope) | 1,011 | 47 | 20 |
| [@cosmonauts/auth](https://www.npmjs.com/package/@cosmonauts/auth) | 1,000 | 84 | 15 |
| [daodao](https://www.npmjs.com/package/daodao) | 1,000 | 40 | 16 |
| *46 packages hidden (< 1,000 downloads)* | | | |

### stride

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 39,634 | 550 | 146 |
| [stridejs](https://www.npmjs.com/package/stridejs) | 39,634 | 550 | 146 |

### juno

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 49,721 | 838 | 264 |
| [juno-network](https://www.npmjs.com/package/juno-network) | 40,375 | 555 | 182 |
| [@juno-network/assets](https://www.npmjs.com/package/@juno-network/assets) | 9,346 | 283 | 82 |

### stargaze

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 37,094 | 905 | 246 |
| [stargazejs](https://www.npmjs.com/package/stargazejs) | 23,869 | 259 | 95 |
| [@stargaze-zone/contracts](https://www.npmjs.com/package/@stargaze-zone/contracts) | 5,307 | 277 | 81 |
| [@stargaze-zone/chain](https://www.npmjs.com/package/@stargaze-zone/chain) | 4,927 | 131 | 44 |
| [stargaze-query](https://www.npmjs.com/package/stargaze-query) | 2,991 | 238 | 26 |

### dydx

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 4,670,068 | 363,942 | 83,991 |
| [@dydxprotocol/v4-client-js](https://www.npmjs.com/package/@dydxprotocol/v4-client-js) | 4,670,068 | 363,942 | 83,991 |

### chain

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 15,314 | 794 | 196 |
| [@juno-network/swap](https://www.npmjs.com/package/@juno-network/swap) | 5,302 | 214 | 56 |
| [akashjs](https://www.npmjs.com/package/akashjs) | 4,291 | 113 | 19 |
| [autosmosis](https://www.npmjs.com/package/autosmosis) | 1,803 | 62 | 38 |
| [kavajs](https://www.npmjs.com/package/kavajs) | 1,227 | 54 | 17 |
| [eve-network](https://www.npmjs.com/package/eve-network) | 1,101 | 51 | 23 |
| *3 packages hidden (< 1,000 downloads)* | | | |

### create-cosmos-app

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 22,950 | 634 | 214 |
| [create-cosmos-app](https://www.npmjs.com/package/create-cosmos-app) | 19,599 | 514 | 174 |
| [create-interchain-app](https://www.npmjs.com/package/create-interchain-app) | 3,351 | 120 | 40 |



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


<!-- README.md automatically generated on 2026-12-09T07:01:43.217Z from lib-count repository with latest download stats -->
