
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
| **Total** | 458,143,693 | 94,962,898 | 24,002,865 |
| Database | 344,142,440 | 88,842,582 | 22,851,754 |
| Chain | 78,454,733 | 2,389,845 | 639,826 |
| Utilities | 35,546,520 | 3,730,471 | 511,285 |

_Weekly and monthly are the last 7 and 30 days of npm data, through 2026-12-27._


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
- [kubernetesjs](#kubernetesjs)

### Constructive

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 343,979,337 | 88,803,936 | 22,839,916 |
| [@pgsql/types](https://www.npmjs.com/package/@pgsql/types) | 82,095,108 | 29,267,004 | 7,976,009 |
| [libpg-query](https://www.npmjs.com/package/libpg-query) | 72,008,960 | 26,081,075 | 7,324,915 |
| [pgsql-deparser](https://www.npmjs.com/package/pgsql-deparser) | 30,266,563 | 5,136,226 | 1,197,973 |
| [pgsql-parser](https://www.npmjs.com/package/pgsql-parser) | 19,560,076 | 2,764,616 | 615,421 |
| [@pgsql/quotes](https://www.npmjs.com/package/@pgsql/quotes) | 18,764,642 | 4,587,157 | 1,114,095 |
| [@libpg-query/parser](https://www.npmjs.com/package/@libpg-query/parser) | 15,618,776 | 3,576,927 | 742,979 |
| [@launchql/protobufjs](https://www.npmjs.com/package/@launchql/protobufjs) | 14,326,986 | 2,149,334 | 290,790 |
| [@pgsql/traverse](https://www.npmjs.com/package/@pgsql/traverse) | 11,199,992 | 2,189,984 | 492,000 |
| [pg-proto-parser](https://www.npmjs.com/package/pg-proto-parser) | 10,225,764 | 1,147,816 | 43,008 |
| [plpgsql-deparser](https://www.npmjs.com/package/plpgsql-deparser) | 9,916,489 | 2,062,665 | 471,576 |
| [plpgsql-parser](https://www.npmjs.com/package/plpgsql-parser) | 9,845,312 | 2,027,716 | 464,520 |
| [pgsql-enums](https://www.npmjs.com/package/pgsql-enums) | 7,673,723 | 24,742 | 3,211 |
| [@pgsql/enums](https://www.npmjs.com/package/@pgsql/enums) | 1,130,008 | 117,114 | 6,238 |
| [@pgsql/utils](https://www.npmjs.com/package/@pgsql/utils) | 965,293 | 101,535 | 24,512 |
| [@pgpmjs/types](https://www.npmjs.com/package/@pgpmjs/types) | 870,602 | 137,456 | 39,636 |
| [pg-env](https://www.npmjs.com/package/pg-env) | 856,491 | 126,796 | 36,491 |
| [pg-cache](https://www.npmjs.com/package/pg-cache) | 763,167 | 102,923 | 29,291 |
| [@pgpmjs/env](https://www.npmjs.com/package/@pgpmjs/env) | 755,933 | 113,495 | 31,072 |
| [@pgpmjs/server-utils](https://www.npmjs.com/package/@pgpmjs/server-utils) | 706,323 | 99,387 | 27,352 |
| [@pgpmjs/logger](https://www.npmjs.com/package/@pgpmjs/logger) | 700,254 | 99,536 | 26,600 |
| [@pgpmjs/core](https://www.npmjs.com/package/@pgpmjs/core) | 687,154 | 93,188 | 23,665 |
| [csv-to-pg](https://www.npmjs.com/package/csv-to-pg) | 659,551 | 80,296 | 20,130 |
| [find-and-require-package-json](https://www.npmjs.com/package/find-and-require-package-json) | 616,256 | 100,044 | 26,055 |
| [graphile-settings](https://www.npmjs.com/package/graphile-settings) | 570,333 | 105,751 | 29,236 |
| [@constructive-io/graphql-types](https://www.npmjs.com/package/@constructive-io/graphql-types) | 514,420 | 100,963 | 29,105 |
| [graphile-postgis](https://www.npmjs.com/package/graphile-postgis) | 511,749 | 103,944 | 29,221 |
| [graphile-search](https://www.npmjs.com/package/graphile-search) | 494,443 | 102,163 | 29,015 |
| [graphile-i18n](https://www.npmjs.com/package/graphile-i18n) | 486,768 | 101,149 | 28,676 |
| [graphile-connection-filter](https://www.npmjs.com/package/graphile-connection-filter) | 484,764 | 101,774 | 28,954 |
| [@constructive-io/graphql-env](https://www.npmjs.com/package/@constructive-io/graphql-env) | 476,523 | 98,709 | 27,398 |
| [graphile-llm](https://www.npmjs.com/package/graphile-llm) | 464,007 | 107,193 | 30,029 |
| [gql-ast](https://www.npmjs.com/package/gql-ast) | 460,112 | 82,949 | 22,797 |
| [graphile-ltree](https://www.npmjs.com/package/graphile-ltree) | 450,683 | 100,224 | 28,375 |
| [graphile-bulk-mutations](https://www.npmjs.com/package/graphile-bulk-mutations) | 447,523 | 105,535 | 30,247 |
| [graphile-pg-aggregates](https://www.npmjs.com/package/graphile-pg-aggregates) | 446,755 | 100,653 | 28,478 |
| [graphile-presigned-url-plugin](https://www.npmjs.com/package/graphile-presigned-url-plugin) | 442,136 | 97,666 | 27,581 |
| [@inquirerer/utils](https://www.npmjs.com/package/@inquirerer/utils) | 438,162 | 65,278 | 16,167 |
| [graphile-cache](https://www.npmjs.com/package/graphile-cache) | 432,097 | 65,740 | 17,029 |
| [pg-query-context](https://www.npmjs.com/package/pg-query-context) | 430,393 | 83,030 | 22,563 |
| [@pgpmjs/transform](https://www.npmjs.com/package/@pgpmjs/transform) | 419,044 | 103,102 | 28,845 |
| [@constructive-io/upload-names](https://www.npmjs.com/package/@constructive-io/upload-names) | 418,870 | 82,149 | 22,521 |
| [@constructive-io/s3-utils](https://www.npmjs.com/package/@constructive-io/s3-utils) | 418,538 | 84,576 | 24,370 |
| [graphile-bucket-provisioner-plugin](https://www.npmjs.com/package/graphile-bucket-provisioner-plugin) | 416,300 | 88,608 | 25,676 |
| [@pgpmjs/ast](https://www.npmjs.com/package/@pgpmjs/ast) | 413,531 | 113,019 | 37,103 |
| [@constructive-io/bucket-provisioner](https://www.npmjs.com/package/@constructive-io/bucket-provisioner) | 403,167 | 84,902 | 24,568 |
| [@constructive-io/errors](https://www.npmjs.com/package/@constructive-io/errors) | 402,730 | 113,902 | 33,799 |
| [pg-ast](https://www.npmjs.com/package/pg-ast) | 398,521 | 66,408 | 19,198 |
| [graphile-realtime-subscriptions](https://www.npmjs.com/package/graphile-realtime-subscriptions) | 393,852 | 87,347 | 24,994 |
| [@constructive-io/llm-env](https://www.npmjs.com/package/@constructive-io/llm-env) | 388,734 | 86,938 | 24,002 |
| [@constructive-io/graphql-query](https://www.npmjs.com/package/@constructive-io/graphql-query) | 377,303 | 69,259 | 19,181 |
| [graphile-plugin-utils](https://www.npmjs.com/package/graphile-plugin-utils) | 369,495 | 87,018 | 25,184 |
| [pgsql-test](https://www.npmjs.com/package/pgsql-test) | 366,449 | 60,143 | 13,319 |
| [@constructive-io/express-context](https://www.npmjs.com/package/@constructive-io/express-context) | 365,409 | 54,760 | 15,160 |
| [@agentic-kit/ollama](https://www.npmjs.com/package/@agentic-kit/ollama) | 358,662 | 45,149 | 12,420 |
| [graphile-history](https://www.npmjs.com/package/graphile-history) | 358,191 | 97,537 | 27,591 |
| [@constructive-io/url-domains](https://www.npmjs.com/package/@constructive-io/url-domains) | 350,443 | 43,941 | 11,956 |
| [@pgpmjs/naming-spec](https://www.npmjs.com/package/@pgpmjs/naming-spec) | 348,774 | 85,815 | 25,069 |
| [@pgpmjs/slice](https://www.npmjs.com/package/@pgpmjs/slice) | 344,249 | 87,506 | 24,273 |
| [pgsql-client](https://www.npmjs.com/package/pgsql-client) | 343,627 | 73,040 | 17,642 |
| [pgsql-seed](https://www.npmjs.com/package/pgsql-seed) | 343,176 | 71,457 | 17,493 |
| [@constructive-io/query-builder](https://www.npmjs.com/package/@constructive-io/query-builder) | 337,943 | 72,999 | 21,397 |
| [graphile-meta](https://www.npmjs.com/package/graphile-meta) | 335,697 | 86,621 | 24,605 |
| [@constructive-io/s3-streamer](https://www.npmjs.com/package/@constructive-io/s3-streamer) | 331,547 | 8,468 | 2,496 |
| [@pgpmjs/migrate-client](https://www.npmjs.com/package/@pgpmjs/migrate-client) | 330,149 | 45,654 | 11,394 |
| [@pgsql/parser](https://www.npmjs.com/package/@pgsql/parser) | 327,899 | 61,328 | 13,393 |
| [@agentic-kit/protocol](https://www.npmjs.com/package/@agentic-kit/protocol) | 324,051 | 44,660 | 12,297 |
| [@constructive-io/coerce](https://www.npmjs.com/package/@constructive-io/coerce) | 321,919 | 93,548 | 25,392 |
| [@pgsql/transform](https://www.npmjs.com/package/@pgsql/transform) | 320,457 | 76,752 | 18,741 |
| [@pgpmjs/diff](https://www.npmjs.com/package/@pgpmjs/diff) | 318,409 | 87,709 | 24,657 |
| [@pgsql/semantics](https://www.npmjs.com/package/@pgsql/semantics) | 314,639 | 76,276 | 18,429 |
| [graphile-upload-plugin](https://www.npmjs.com/package/graphile-upload-plugin) | 312,771 | 4,666 | 1,414 |
| [@pgpmjs/bundle](https://www.npmjs.com/package/@pgpmjs/bundle) | 312,515 | 77,378 | 19,950 |
| [@pgpmjs/traverse](https://www.npmjs.com/package/@pgpmjs/traverse) | 312,084 | 76,992 | 19,908 |
| [query-spec](https://www.npmjs.com/package/query-spec) | 305,371 | 69,366 | 19,071 |
| [@pyramation/postgraphile-plugin-fulltext-filter](https://www.npmjs.com/package/@pyramation/postgraphile-plugin-fulltext-filter) | 300,603 | 8,989 | 1,038 |
| [@constructive-io/graphql-server](https://www.npmjs.com/package/@constructive-io/graphql-server) | 299,106 | 63,804 | 17,575 |
| [@constructive-io/content-type-stream](https://www.npmjs.com/package/@constructive-io/content-type-stream) | 298,649 | 4,450 | 1,491 |
| [pg-seed](https://www.npmjs.com/package/pg-seed) | 294,121 | 57,725 | 13,204 |
| [@pgpmjs/export](https://www.npmjs.com/package/@pgpmjs/export) | 294,075 | 45,813 | 11,640 |
| [@pgsql/scripts](https://www.npmjs.com/package/@pgsql/scripts) | 284,006 | 73,990 | 18,439 |
| [graphile-storage-registry](https://www.npmjs.com/package/graphile-storage-registry) | 241,502 | 80,607 | 22,034 |
| [pgpm](https://www.npmjs.com/package/pgpm) | 229,259 | 35,328 | 10,841 |
| [skitch-utils](https://www.npmjs.com/package/skitch-utils) | 219,148 | 10,634 | 2,363 |
| [@constructive-io/graphql-codegen](https://www.npmjs.com/package/@constructive-io/graphql-codegen) | 210,450 | 47,134 | 12,394 |
| [@constructive-io/fetch](https://www.npmjs.com/package/@constructive-io/fetch) | 207,913 | 47,869 | 14,051 |
| [graphile-function-bindings](https://www.npmjs.com/package/graphile-function-bindings) | 204,028 | 54,736 | 15,145 |
| [@pgpm/verify](https://www.npmjs.com/package/@pgpm/verify) | 194,124 | 12,022 | 2,796 |
| [@pgql/parse](https://www.npmjs.com/package/@pgql/parse) | 191,136 | 256 | 36 |
| [@constructive-io/csrf](https://www.npmjs.com/package/@constructive-io/csrf) | 180,011 | 41,624 | 11,121 |
| [graphile-schema](https://www.npmjs.com/package/graphile-schema) | 171,131 | 43,956 | 11,940 |
| [@constructive-io/graphql-test](https://www.npmjs.com/package/@constructive-io/graphql-test) | 170,026 | 31,764 | 8,070 |
| [@pgpm/types](https://www.npmjs.com/package/@pgpm/types) | 165,264 | 10,090 | 2,734 |
| [@pgpm/inflection](https://www.npmjs.com/package/@pgpm/inflection) | 165,200 | 7,019 | 1,146 |
| [graphile-test](https://www.npmjs.com/package/graphile-test) | 164,651 | 28,897 | 7,116 |
| [@pgpm/database-jobs](https://www.npmjs.com/package/@pgpm/database-jobs) | 154,781 | 8,198 | 2,075 |
| [@constructive-io/cli](https://www.npmjs.com/package/@constructive-io/cli) | 154,393 | 25,910 | 6,037 |
| [safegres](https://www.npmjs.com/package/safegres) | 152,021 | 43,043 | 10,200 |
| [constructive-test](https://www.npmjs.com/package/constructive-test) | 146,445 | 39,826 | 9,356 |
| [introspectron](https://www.npmjs.com/package/introspectron) | 145,902 | 25,233 | 6,066 |
| [@constructive-io/sdk](https://www.npmjs.com/package/@constructive-io/sdk) | 144,181 | 41,169 | 12,337 |
| [@agentic-kit/metering](https://www.npmjs.com/package/@agentic-kit/metering) | 143,378 | 80,092 | 21,961 |
| [skitch](https://www.npmjs.com/package/skitch) | 139,156 | 5,159 | 1,327 |
| [@constructive-io/job-utils](https://www.npmjs.com/package/@constructive-io/job-utils) | 137,265 | 21,935 | 6,872 |
| [@constructive-io/job-pg](https://www.npmjs.com/package/@constructive-io/job-pg) | 135,703 | 22,195 | 6,889 |
| [@pgsql/lint](https://www.npmjs.com/package/@pgsql/lint) | 134,852 | 36,997 | 8,082 |
| [@constructive-io/graphql-explorer](https://www.npmjs.com/package/@constructive-io/graphql-explorer) | 134,822 | 22,164 | 5,095 |
| [@pgpm/metaschema-schema](https://www.npmjs.com/package/@pgpm/metaschema-schema) | 125,311 | 8,313 | 2,192 |
| [@launchql/mjml](https://www.npmjs.com/package/@launchql/mjml) | 118,426 | 367 | 115 |
| [@launchql/styled-email](https://www.npmjs.com/package/@launchql/styled-email) | 118,181 | 349 | 110 |
| [graphile-scoped-introspection](https://www.npmjs.com/package/graphile-scoped-introspection) | 113,962 | 30,593 | 146 |
| [graphile-function-source](https://www.npmjs.com/package/graphile-function-source) | 110,353 | 53,033 | 14,705 |
| [agentic-server](https://www.npmjs.com/package/agentic-server) | 109,200 | 28,287 | 6,544 |
| [@constructive-io/eslint-config](https://www.npmjs.com/package/@constructive-io/eslint-config) | 109,104 | 31,034 | 6,778 |
| [@pgpm/metaschema-modules](https://www.npmjs.com/package/@pgpm/metaschema-modules) | 104,832 | 5,818 | 1,232 |
| [graphile-query](https://www.npmjs.com/package/graphile-query) | 103,220 | 11,735 | 3,218 |
| [@inquirerer/test](https://www.npmjs.com/package/@inquirerer/test) | 100,960 | 5,229 | 1,070 |
| [pg-codegen](https://www.npmjs.com/package/pg-codegen) | 99,151 | 22,294 | 4,816 |
| [simple-smtp-server](https://www.npmjs.com/package/simple-smtp-server) | 96,467 | 21,279 | 4,794 |
| [@launchql/cli](https://www.npmjs.com/package/@launchql/cli) | 94,824 | 5,807 | 1,935 |
| [@agentic-kit/pi](https://www.npmjs.com/package/@agentic-kit/pi) | 94,490 | 32,722 | 8,517 |
| [node-type-registry](https://www.npmjs.com/package/node-type-registry) | 89,508 | 27,265 | 8,208 |
| [@agentic-kit/db-tools](https://www.npmjs.com/package/@agentic-kit/db-tools) | 87,359 | 36,642 | 9,829 |
| [@pgpm/services](https://www.npmjs.com/package/@pgpm/services) | 85,141 | 1,001 | 190 |
| [@constructive-io/react](https://www.npmjs.com/package/@constructive-io/react) | 82,947 | 13,710 | 3,520 |
| [supabase-test](https://www.npmjs.com/package/supabase-test) | 81,908 | 13,878 | 3,662 |
| [graphql-server-test](https://www.npmjs.com/package/graphql-server-test) | 80,617 | 15,050 | 4,111 |
| [@pgpmjs/import](https://www.npmjs.com/package/@pgpmjs/import) | 79,976 | 24,684 | 7,941 |
| [@constructive-io/playwright-test](https://www.npmjs.com/package/@constructive-io/playwright-test) | 79,781 | 14,613 | 4,248 |
| [@pgpm/jwt-claims](https://www.npmjs.com/package/@pgpm/jwt-claims) | 77,660 | 12,076 | 3,506 |
| [@agentic-kit/run-log](https://www.npmjs.com/package/@agentic-kit/run-log) | 77,100 | 24,338 | 6,786 |
| [@constructive-sdk/cli](https://www.npmjs.com/package/@constructive-sdk/cli) | 76,203 | 13,544 | 3,414 |
| [@pgpm/stamps](https://www.npmjs.com/package/@pgpm/stamps) | 68,318 | 8,909 | 2,482 |
| [graphile-realtime-test](https://www.npmjs.com/package/graphile-realtime-test) | 67,249 | 16,342 | 3,694 |
| [drizzle-orm-test](https://www.npmjs.com/package/drizzle-orm-test) | 66,598 | 11,915 | 3,020 |
| [@launchql/graphql-testing](https://www.npmjs.com/package/@launchql/graphql-testing) | 63,876 | 3,334 | 746 |
| [@agentic-kit/openai](https://www.npmjs.com/package/@agentic-kit/openai) | 63,563 | 19,112 | 4,454 |
| [@pyramation/args](https://www.npmjs.com/package/@pyramation/args) | 62,743 | 422 | 99 |
| [@agentic-kit/anthropic](https://www.npmjs.com/package/@agentic-kit/anthropic) | 62,703 | 16,293 | 3,901 |
| [@pyramation/prompt](https://www.npmjs.com/package/@pyramation/prompt) | 62,518 | 412 | 105 |
| [docker-parser](https://www.npmjs.com/package/docker-parser) | 62,075 | 15,018 | 2,790 |
| [bash-ast](https://www.npmjs.com/package/bash-ast) | 62,010 | 14,958 | 2,754 |
| [@agentic-kit/harness](https://www.npmjs.com/package/@agentic-kit/harness) | 61,993 | 24,277 | 6,647 |
| [@agentic-kit/pi-host](https://www.npmjs.com/package/@agentic-kit/pi-host) | 61,430 | 28,594 | 7,153 |
| [@constructive-io/upload-client](https://www.npmjs.com/package/@constructive-io/upload-client) | 61,347 | 13,910 | 3,524 |
| [graphile-search-plugin](https://www.npmjs.com/package/graphile-search-plugin) | 61,130 | 2,091 | 666 |
| [insforge-test](https://www.npmjs.com/package/insforge-test) | 60,280 | 9,960 | 3,297 |
| [@constructive-io/knative-job-service](https://www.npmjs.com/package/@constructive-io/knative-job-service) | 57,133 | 3,074 | 456 |
| [graphile-meta-schema](https://www.npmjs.com/package/graphile-meta-schema) | 55,823 | 1,821 | 674 |
| [graphile-simple-inflector](https://www.npmjs.com/package/graphile-simple-inflector) | 55,767 | 1,688 | 544 |
| [@agentic-kit/run-log-client](https://www.npmjs.com/package/@agentic-kit/run-log-client) | 54,014 | 20,547 | 5,464 |
| [@decryption/hashes](https://www.npmjs.com/package/@decryption/hashes) | 52,997 | 15,944 | 4,348 |
| [@constructive-io/graphql-react](https://www.npmjs.com/package/@constructive-io/graphql-react) | 52,679 | 3,449 | 576 |
| [@constructive-io/job-scheduler](https://www.npmjs.com/package/@constructive-io/job-scheduler) | 52,097 | 1,005 | 147 |
| [@constructive-db/machine-protocol](https://www.npmjs.com/package/@constructive-db/machine-protocol) | 51,436 | 20,557 | 5,450 |
| [@constructive-io/graphql-realtime-test](https://www.npmjs.com/package/@constructive-io/graphql-realtime-test) | 50,713 | 11,095 | 3,218 |
| [@pgpm/uuid](https://www.npmjs.com/package/@pgpm/uuid) | 50,104 | 4,330 | 995 |
| [skitch-templates](https://www.npmjs.com/package/skitch-templates) | 49,056 | 2,421 | 540 |
| [pg-query-string](https://www.npmjs.com/package/pg-query-string) | 48,997 | 2,012 | 88 |
| [@launchql/types](https://www.npmjs.com/package/@launchql/types) | 48,853 | 1,876 | 610 |
| [blocks-schema](https://www.npmjs.com/package/blocks-schema) | 48,767 | 26,369 | 7,714 |
| [@agentic-kit/agent](https://www.npmjs.com/package/@agentic-kit/agent) | 48,697 | 13,896 | 3,192 |
| [json-renderer](https://www.npmjs.com/package/json-renderer) | 48,275 | 26,031 | 7,562 |
| [@pgpmjs/pglite-adapter](https://www.npmjs.com/package/@pgpmjs/pglite-adapter) | 47,403 | 12,450 | 3,183 |
| [@launchql/server](https://www.npmjs.com/package/@launchql/server) | 46,959 | 2,993 | 834 |
| [@launchql/server-utils](https://www.npmjs.com/package/@launchql/server-utils) | 46,332 | 1,388 | 376 |
| [@pgpm/base32](https://www.npmjs.com/package/@pgpm/base32) | 44,445 | 2,038 | 283 |
| [@agentic-kit/chat](https://www.npmjs.com/package/@agentic-kit/chat) | 44,193 | 13,423 | 3,035 |
| [pglite-test](https://www.npmjs.com/package/pglite-test) | 43,309 | 11,295 | 3,109 |
| [@constructive-io/knative-job-worker](https://www.npmjs.com/package/@constructive-io/knative-job-worker) | 43,265 | 2,383 | 426 |
| [graphile-sql-expression-validator](https://www.npmjs.com/package/graphile-sql-expression-validator) | 42,976 | 3,296 | 790 |
| [@agentic-kit/cli](https://www.npmjs.com/package/@agentic-kit/cli) | 42,322 | 12,611 | 3,951 |
| [@launchql/explorer](https://www.npmjs.com/package/@launchql/explorer) | 41,851 | 2,580 | 637 |
| [@launchql/core](https://www.npmjs.com/package/@launchql/core) | 41,198 | 1,456 | 452 |
| [@constructive-io/ui](https://www.npmjs.com/package/@constructive-io/ui) | 40,941 | 12,777 | 4,010 |
| [@launchql/env](https://www.npmjs.com/package/@launchql/env) | 40,481 | 902 | 319 |
| [@pgpm/utils](https://www.npmjs.com/package/@pgpm/utils) | 40,098 | 1,840 | 180 |
| [@constructive-io/graphql-dev-server](https://www.npmjs.com/package/@constructive-io/graphql-dev-server) | 39,921 | 9,777 | 2,819 |
| [@pgpm/totp](https://www.npmjs.com/package/@pgpm/totp) | 39,681 | 1,977 | 341 |
| [blocks-renderer](https://www.npmjs.com/package/blocks-renderer) | 39,541 | 17,367 | 4,253 |
| [@constructive-io/postmaster](https://www.npmjs.com/package/@constructive-io/postmaster) | 38,156 | 2,336 | 897 |
| [@pgpm/faker](https://www.npmjs.com/package/@pgpm/faker) | 37,448 | 1,956 | 148 |
| [@launchql/db-testing](https://www.npmjs.com/package/@launchql/db-testing) | 36,403 | 1,547 | 395 |
| [skitch-testing](https://www.npmjs.com/package/skitch-testing) | 35,735 | 1,817 | 382 |
| [@launchql/logger](https://www.npmjs.com/package/@launchql/logger) | 35,462 | 605 | 196 |
| [@agentic-kit/run-log-gate](https://www.npmjs.com/package/@agentic-kit/run-log-gate) | 34,712 | 19,587 | 5,073 |
| [graphile-plugin-connection-filter-postgis](https://www.npmjs.com/package/graphile-plugin-connection-filter-postgis) | 34,613 | 1,554 | 241 |
| [@pgpm/defaults](https://www.npmjs.com/package/@pgpm/defaults) | 33,410 | 7,266 | 1,393 |
| [@agentic-kit/dsh](https://www.npmjs.com/package/@agentic-kit/dsh) | 32,258 | 11,996 | 3,334 |
| [graphile-plugin-connection-filter](https://www.npmjs.com/package/graphile-plugin-connection-filter) | 32,161 | 1,501 | 383 |
| [@launchql/postmaster](https://www.npmjs.com/package/@launchql/postmaster) | 32,073 | 297 | 122 |
| [@constructive-io/site-deploy](https://www.npmjs.com/package/@constructive-io/site-deploy) | 31,884 | 14,243 | 4,379 |
| [@launchql/templatizer](https://www.npmjs.com/package/@launchql/templatizer) | 31,627 | 864 | 279 |
| [@agentic-kit/permissions](https://www.npmjs.com/package/@agentic-kit/permissions) | 30,886 | 17,491 | 4,718 |
| [@pgpm/errors](https://www.npmjs.com/package/@pgpm/errors) | 30,867 | 10,864 | 3,207 |
| [graphile-plugin-fulltext-filter](https://www.npmjs.com/package/graphile-plugin-fulltext-filter) | 30,362 | 1,605 | 508 |
| [graphile-pg-type-mappings](https://www.npmjs.com/package/graphile-pg-type-mappings) | 29,602 | 1,337 | 236 |
| [@launchql/db-utils](https://www.npmjs.com/package/@launchql/db-utils) | 29,259 | 1,511 | 447 |
| [@agentic-kit/agent-conversation](https://www.npmjs.com/package/@agentic-kit/agent-conversation) | 28,721 | 13,427 | 3,218 |
| [pg-query-native-latest](https://www.npmjs.com/package/pg-query-native-latest) | 27,044 | 103 | 27 |
| [@constructive-io/knative-job-server](https://www.npmjs.com/package/@constructive-io/knative-job-server) | 27,024 | 935 | 153 |
| [@constructive-io/captcha](https://www.npmjs.com/package/@constructive-io/captcha) | 26,960 | 26,960 | 10,728 |
| [@launchql/s3-streamer](https://www.npmjs.com/package/@launchql/s3-streamer) | 26,602 | 1,009 | 366 |
| [@launchql/db-migrate](https://www.npmjs.com/package/@launchql/db-migrate) | 26,543 | 1,462 | 394 |
| [@launchql/db-templates](https://www.npmjs.com/package/@launchql/db-templates) | 24,154 | 1,315 | 482 |
| [@pgpm-testing/verify](https://www.npmjs.com/package/@pgpm-testing/verify) | 24,089 | 1,801 | 590 |
| [@pgpm-testing/base32](https://www.npmjs.com/package/@pgpm-testing/base32) | 23,715 | 1,773 | 574 |
| [@constructive-io/knative-job-fn](https://www.npmjs.com/package/@constructive-io/knative-job-fn) | 23,691 | 548 | 95 |
| [@launchql/content-type-stream](https://www.npmjs.com/package/@launchql/content-type-stream) | 23,496 | 670 | 215 |
| [@launchql/upload-names](https://www.npmjs.com/package/@launchql/upload-names) | 22,327 | 614 | 227 |
| [postgraphile-derived-upload-field](https://www.npmjs.com/package/postgraphile-derived-upload-field) | 20,286 | 151 | 19 |
| [@pgpmjs/portability](https://www.npmjs.com/package/@pgpmjs/portability) | 20,046 | 6,017 | 1,677 |
| [@pgpm/function-resolution](https://www.npmjs.com/package/@pgpm/function-resolution) | 19,985 | 4,391 | 1,085 |
| [@pgpm/app-scope](https://www.npmjs.com/package/@pgpm/app-scope) | 19,606 | 4,417 | 1,107 |
| [@constructive-db/catalog](https://www.npmjs.com/package/@constructive-db/catalog) | 19,555 | 4,081 | 1,535 |
| [@fbp/spec](https://www.npmjs.com/package/@fbp/spec) | 19,192 | 14,782 | 4,892 |
| [@pyramation/postgis](https://www.npmjs.com/package/@pyramation/postgis) | 19,124 | 78 | 14 |
| [@constructive-db/routing](https://www.npmjs.com/package/@constructive-db/routing) | 18,793 | 4,016 | 1,490 |
| [@constructive-db/routing-platform](https://www.npmjs.com/package/@constructive-db/routing-platform) | 18,555 | 3,999 | 1,467 |
| [@launchql/url-domains](https://www.npmjs.com/package/@launchql/url-domains) | 17,577 | 714 | 243 |
| [@pgsql/cli](https://www.npmjs.com/package/@pgsql/cli) | 16,419 | 2,924 | 448 |
| [@agentic-kit/session](https://www.npmjs.com/package/@agentic-kit/session) | 16,408 | 16,408 | 4,961 |
| [skitch-template](https://www.npmjs.com/package/skitch-template) | 16,088 | 760 | 157 |
| [@constructive-io/send-email-link-fn](https://www.npmjs.com/package/@constructive-io/send-email-link-fn) | 16,081 | 536 | 116 |
| [@launchql/ext-types](https://www.npmjs.com/package/@launchql/ext-types) | 15,735 | 1,250 | 503 |
| [@launchql/db-transform](https://www.npmjs.com/package/@launchql/db-transform) | 15,729 | 666 | 212 |
| [@launchql/ext-verify](https://www.npmjs.com/package/@launchql/ext-verify) | 15,640 | 1,070 | 450 |
| [@constructive-io/node](https://www.npmjs.com/package/@constructive-io/node) | 15,617 | 1,246 | 228 |
| [@launchql/ext-default-roles](https://www.npmjs.com/package/@launchql/ext-default-roles) | 15,396 | 1,180 | 475 |
| [@launchql/ext-defaults](https://www.npmjs.com/package/@launchql/ext-defaults) | 15,346 | 1,072 | 417 |
| [@constructive-io/simple-email-fn](https://www.npmjs.com/package/@constructive-io/simple-email-fn) | 15,244 | 412 | 114 |
| [@launchql/graphile-settings](https://www.npmjs.com/package/@launchql/graphile-settings) | 14,985 | 1,422 | 288 |
| [@launchql/ext-measurements](https://www.npmjs.com/package/@launchql/ext-measurements) | 14,981 | 1,066 | 420 |
| [@constructive-db/apps](https://www.npmjs.com/package/@constructive-db/apps) | 14,947 | 3,162 | 1,159 |
| [@fbp/types](https://www.npmjs.com/package/@fbp/types) | 14,848 | 8,734 | 1,616 |
| [agentic-kit](https://www.npmjs.com/package/agentic-kit) | 14,762 | 4,143 | 1,268 |
| [@launchql/ext-jobs](https://www.npmjs.com/package/@launchql/ext-jobs) | 14,723 | 1,081 | 442 |
| [pgsql-parse](https://www.npmjs.com/package/pgsql-parse) | 14,501 | 2,107 | 226 |
| [@launchql/base32](https://www.npmjs.com/package/@launchql/base32) | 14,306 | 1,116 | 430 |
| [@launchql/inflection](https://www.npmjs.com/package/@launchql/inflection) | 14,146 | 1,069 | 399 |
| [@launchql/codegen](https://www.npmjs.com/package/@launchql/codegen) | 13,971 | 1,823 | 592 |
| [stream-to-etag](https://www.npmjs.com/package/stream-to-etag) | 13,933 | 2,022 | 609 |
| [@launchql/totp](https://www.npmjs.com/package/@launchql/totp) | 13,856 | 1,039 | 456 |
| [graphile-column-privileges-mutations](https://www.npmjs.com/package/graphile-column-privileges-mutations) | 13,728 | 380 | 67 |
| [@launchql/faker](https://www.npmjs.com/package/@launchql/faker) | 13,428 | 999 | 385 |
| [@launchql/react](https://www.npmjs.com/package/@launchql/react) | 12,939 | 1,766 | 547 |
| [@pgpm/inflection-db](https://www.npmjs.com/package/@pgpm/inflection-db) | 12,880 | 4,079 | 907 |
| [graphile-many-to-many](https://www.npmjs.com/package/graphile-many-to-many) | 12,845 | 1,158 | 119 |
| [@launchql/db-template](https://www.npmjs.com/package/@launchql/db-template) | 12,705 | 524 | 187 |
| [@pgpm/geotypes](https://www.npmjs.com/package/@pgpm/geotypes) | 12,699 | 1,929 | 136 |
| [@launchql/ext-jwt-claims](https://www.npmjs.com/package/@launchql/ext-jwt-claims) | 12,600 | 976 | 411 |
| [@launchql/ext-jobs-queue](https://www.npmjs.com/package/@launchql/ext-jobs-queue) | 12,531 | 772 | 248 |
| [@fbp/evaluator](https://www.npmjs.com/package/@fbp/evaluator) | 12,357 | 10,964 | 2,399 |
| [@launchql/ext-achievements](https://www.npmjs.com/package/@launchql/ext-achievements) | 12,134 | 936 | 350 |
| [@pgpm/achievements](https://www.npmjs.com/package/@pgpm/achievements) | 12,130 | 1,165 | 247 |
| [@pgpm/db-meta-schema](https://www.npmjs.com/package/@pgpm/db-meta-schema) | 11,757 | 291 | 38 |
| [@pgpm/db-meta-modules](https://www.npmjs.com/package/@pgpm/db-meta-modules) | 11,583 | 254 | 22 |
| [@pgpm/encrypted-secrets-table](https://www.npmjs.com/package/@pgpm/encrypted-secrets-table) | 11,538 | 892 | 110 |
| [@pgpm/measurements](https://www.npmjs.com/package/@pgpm/measurements) | 11,420 | 1,707 | 207 |
| [@pgpm/jobs](https://www.npmjs.com/package/@pgpm/jobs) | 11,253 | 1,060 | 226 |
| [@constructive-io/data](https://www.npmjs.com/package/@constructive-io/data) | 11,129 | 5,158 | 2,910 |
| [@constructive-io/noble-hashes](https://www.npmjs.com/package/@constructive-io/noble-hashes) | 11,028 | 295 | 53 |
| [@fbp/tree](https://www.npmjs.com/package/@fbp/tree) | 10,873 | 10,873 | 4,107 |
| [@constructive-db/machine-runner](https://www.npmjs.com/package/@constructive-db/machine-runner) | 10,725 | 5,589 | 1,695 |
| [@pgpm/encrypted-secrets](https://www.npmjs.com/package/@pgpm/encrypted-secrets) | 10,689 | 980 | 141 |
| [@constructive-io/job-worker](https://www.npmjs.com/package/@constructive-io/job-worker) | 10,578 | 1,073 | 165 |
| [@launchql/proto-cli](https://www.npmjs.com/package/@launchql/proto-cli) | 10,447 | 1,481 | 546 |
| [@constructive-io/sheets](https://www.npmjs.com/package/@constructive-io/sheets) | 10,223 | 4,394 | 2,109 |
| [@pgpm/object-store](https://www.npmjs.com/package/@pgpm/object-store) | 10,042 | 1,549 | 261 |
| [@constructive-db/agent-cli](https://www.npmjs.com/package/@constructive-db/agent-cli) | 10,036 | 5,375 | 1,494 |
| [skitch-transform](https://www.npmjs.com/package/skitch-transform) | 9,784 | 611 | 135 |
| [pgsql-types](https://www.npmjs.com/package/pgsql-types) | 9,745 | 1,817 | 173 |
| [@launchql/ext-uuid](https://www.npmjs.com/package/@launchql/ext-uuid) | 9,726 | 805 | 315 |
| [@launchql/ext-stamps](https://www.npmjs.com/package/@launchql/ext-stamps) | 9,717 | 754 | 298 |
| [@constructive-io/send-email-fn](https://www.npmjs.com/package/@constructive-io/send-email-fn) | 9,702 | 397 | 112 |
| [@constructive-io/send-verification-link-fn](https://www.npmjs.com/package/@constructive-io/send-verification-link-fn) | 9,673 | 368 | 42 |
| [@constructive-io/client](https://www.npmjs.com/package/@constructive-io/client) | 9,580 | 1,672 | 542 |
| [@constructive-io/orm](https://www.npmjs.com/package/@constructive-io/orm) | 9,563 | 1,970 | 643 |
| [@fbp/core](https://www.npmjs.com/package/@fbp/core) | 9,412 | 8,927 | 3,424 |
| [@fbp/nodes](https://www.npmjs.com/package/@fbp/nodes) | 9,408 | 8,976 | 3,411 |
| [@fbp/flow](https://www.npmjs.com/package/@fbp/flow) | 9,365 | 8,933 | 3,412 |
| [@fbp/json](https://www.npmjs.com/package/@fbp/json) | 9,261 | 8,809 | 3,417 |
| [@fbp/graph](https://www.npmjs.com/package/@fbp/graph) | 9,260 | 8,840 | 3,438 |
| [@fbp/math](https://www.npmjs.com/package/@fbp/math) | 9,258 | 8,827 | 3,427 |
| [@fbp/ctx](https://www.npmjs.com/package/@fbp/ctx) | 9,238 | 8,814 | 3,425 |
| [@fbp/string](https://www.npmjs.com/package/@fbp/string) | 9,231 | 8,793 | 3,411 |
| [@fbp/const](https://www.npmjs.com/package/@fbp/const) | 9,222 | 8,795 | 3,406 |
| [@fbp/text](https://www.npmjs.com/package/@fbp/text) | 9,216 | 8,812 | 3,417 |
| [@launchql/db-env](https://www.npmjs.com/package/@launchql/db-env) | 9,198 | 331 | 151 |
| [plpgsql-parse](https://www.npmjs.com/package/plpgsql-parse) | 9,151 | 1,766 | 126 |
| [@fbp/examples](https://www.npmjs.com/package/@fbp/examples) | 9,131 | 8,718 | 1,604 |
| [pg-utils](https://www.npmjs.com/package/pg-utils) | 9,037 | 312 | 53 |
| [@launchql/protobufjs-cli](https://www.npmjs.com/package/@launchql/protobufjs-cli) | 9,002 | 945 | 312 |
| [@agentic-kit/react](https://www.npmjs.com/package/@agentic-kit/react) | 8,985 | 1,804 | 768 |
| [graphile-gen](https://www.npmjs.com/package/graphile-gen) | 8,887 | 510 | 74 |
| [@launchql/s3-utils](https://www.npmjs.com/package/@launchql/s3-utils) | 8,763 | 706 | 295 |
| [@agentic-kit/mcp](https://www.npmjs.com/package/@agentic-kit/mcp) | 8,577 | 8,577 | 2,665 |
| [@agentic-kit/command](https://www.npmjs.com/package/@agentic-kit/command) | 8,546 | 8,546 | 2,548 |
| [@pgpm-testing/totp](https://www.npmjs.com/package/@pgpm-testing/totp) | 8,530 | 1,631 | 519 |
| [@constructive-io/oauth](https://www.npmjs.com/package/@constructive-io/oauth) | 8,466 | 1,581 | 530 |
| [@agentic-kit/fast-app](https://www.npmjs.com/package/@agentic-kit/fast-app) | 8,265 | 8,265 | 4,879 |
| [@pgsql/transform-ast](https://www.npmjs.com/package/@pgsql/transform-ast) | 8,246 | 2,007 | 90 |
| [@launchql/ext-utils](https://www.npmjs.com/package/@launchql/ext-utils) | 8,120 | 588 | 236 |
| [@pyramation/postgraphile](https://www.npmjs.com/package/@pyramation/postgraphile) | 8,107 | 236 | 30 |
| [@launchql/utils](https://www.npmjs.com/package/@launchql/utils) | 8,035 | 702 | 310 |
| [skitch-types](https://www.npmjs.com/package/skitch-types) | 7,883 | 451 | 102 |
| [@pgpm/object-tree](https://www.npmjs.com/package/@pgpm/object-tree) | 7,843 | 1,575 | 150 |
| [@launchql/openfaas-job-worker](https://www.npmjs.com/package/@launchql/openfaas-job-worker) | 7,506 | 517 | 193 |
| [@constructive-io/schema-builder](https://www.npmjs.com/package/@constructive-io/schema-builder) | 7,421 | 3,484 | 2,263 |
| [@pgpm/ltree-helpers](https://www.npmjs.com/package/@pgpm/ltree-helpers) | 7,324 | 1,372 | 180 |
| [@pyramation/url-domains](https://www.npmjs.com/package/@pyramation/url-domains) | 7,154 | 172 | 35 |
| [@interweb-utils/casing](https://www.npmjs.com/package/@interweb-utils/casing) | 7,103 | 151 | 45 |
| [skitch-path](https://www.npmjs.com/package/skitch-path) | 7,101 | 355 | 78 |
| [@pgpm/partman](https://www.npmjs.com/package/@pgpm/partman) | 6,801 | 1,252 | 118 |
| [@interweb/casing](https://www.npmjs.com/package/@interweb/casing) | 6,371 | 225 | 46 |
| [@pgpm/default-roles](https://www.npmjs.com/package/@pgpm/default-roles) | 6,357 | 289 | 31 |
| [@constructive-io/protobufjs](https://www.npmjs.com/package/@constructive-io/protobufjs) | 6,260 | 4,938 | 1,044 |
| [@launchql/migrate](https://www.npmjs.com/package/@launchql/migrate) | 5,435 | 808 | 200 |
| [@pgpm-testing/utils](https://www.npmjs.com/package/@pgpm-testing/utils) | 5,307 | 146 | 26 |
| [@pyramation/upload-names](https://www.npmjs.com/package/@pyramation/upload-names) | 5,134 | 157 | 23 |
| [@launchql/query](https://www.npmjs.com/package/@launchql/query) | 5,124 | 657 | 182 |
| [@pyramation/content-type-stream](https://www.npmjs.com/package/@pyramation/content-type-stream) | 5,104 | 180 | 41 |
| [@constructive-db/infra-platform](https://www.npmjs.com/package/@constructive-db/infra-platform) | 5,009 | 650 | 351 |
| [@constructive-db/compute](https://www.npmjs.com/package/@constructive-db/compute) | 4,923 | 715 | 371 |
| [@launchql/graphile-query](https://www.npmjs.com/package/@launchql/graphile-query) | 4,888 | 524 | 186 |
| [@constructive-db/compute-platform](https://www.npmjs.com/package/@constructive-db/compute-platform) | 4,763 | 649 | 330 |
| [@pyramation/s3-streamer](https://www.npmjs.com/package/@pyramation/s3-streamer) | 4,754 | 148 | 31 |
| [@constructive-db/platform-schema](https://www.npmjs.com/package/@constructive-db/platform-schema) | 4,735 | 634 | 307 |
| [@constructive-db/infra](https://www.npmjs.com/package/@constructive-db/infra) | 4,702 | 644 | 339 |
| [coolir](https://www.npmjs.com/package/coolir) | 4,607 | 338 | 53 |
| [@interweb/fetch-api-client](https://www.npmjs.com/package/@interweb/fetch-api-client) | 4,529 | 374 | 58 |
| [skitch-prompt](https://www.npmjs.com/package/skitch-prompt) | 4,491 | 274 | 49 |
| [@pyramation/pg-query-context](https://www.npmjs.com/package/@pyramation/pg-query-context) | 4,442 | 55 | 12 |
| [skitch-env](https://www.npmjs.com/package/skitch-env) | 4,438 | 227 | 51 |
| [@launchql/client](https://www.npmjs.com/package/@launchql/client) | 4,432 | 719 | 249 |
| [@launchql/openfaas-job-fn](https://www.npmjs.com/package/@launchql/openfaas-job-fn) | 4,330 | 329 | 143 |
| [@constructive-io/static-site-deploy](https://www.npmjs.com/package/@constructive-io/static-site-deploy) | 4,280 | 2,167 | 145 |
| [skitch-ext-utilities](https://www.npmjs.com/package/skitch-ext-utilities) | 4,271 | 72 | 11 |
| [@launchql/orm](https://www.npmjs.com/package/@launchql/orm) | 4,261 | 756 | 261 |
| [json-schema-to-blocks](https://www.npmjs.com/package/json-schema-to-blocks) | 4,184 | 1,943 | 862 |
| [graphile-misc-plugins](https://www.npmjs.com/package/graphile-misc-plugins) | 4,183 | 150 | 15 |
| [launchql-test](https://www.npmjs.com/package/launchql-test) | 4,181 | 637 | 201 |
| [skitch-ext-verify](https://www.npmjs.com/package/skitch-ext-verify) | 4,181 | 68 | 13 |
| [@launchql/query-builder](https://www.npmjs.com/package/@launchql/query-builder) | 4,108 | 747 | 268 |
| [skitch-ext-defaults](https://www.npmjs.com/package/skitch-ext-defaults) | 4,097 | 62 | 11 |
| [webql-cli](https://www.npmjs.com/package/webql-cli) | 4,079 | 224 | 19 |
| [@constructive-io/blocks-ui](https://www.npmjs.com/package/@constructive-io/blocks-ui) | 4,073 | 2,419 | 1,377 |
| [@interweb/http-errors](https://www.npmjs.com/package/@interweb/http-errors) | 4,056 | 319 | 75 |
| [graphile-gen-js](https://www.npmjs.com/package/graphile-gen-js) | 3,936 | 239 | 25 |
| [@launchql/job-utils](https://www.npmjs.com/package/@launchql/job-utils) | 3,893 | 337 | 155 |
| [@pyramation/webql](https://www.npmjs.com/package/@pyramation/webql) | 3,720 | 208 | 26 |
| [rego-deparser](https://www.npmjs.com/package/rego-deparser) | 3,688 | 263 | 34 |
| [@launchql/job-worker](https://www.npmjs.com/package/@launchql/job-worker) | 3,686 | 362 | 136 |
| [@constructive-io/command-palette](https://www.npmjs.com/package/@constructive-io/command-palette) | 3,661 | 893 | 327 |
| [@decryption/cli](https://www.npmjs.com/package/@decryption/cli) | 3,660 | 1,489 | 729 |
| [@pgpm/meta-db](https://www.npmjs.com/package/@pgpm/meta-db) | 3,657 | 191 | 30 |
| [@launchql/openfaas-job-service](https://www.npmjs.com/package/@launchql/openfaas-job-service) | 3,646 | 280 | 128 |
| [@pgpm/meta-db-modules](https://www.npmjs.com/package/@pgpm/meta-db-modules) | 3,618 | 175 | 22 |
| [@interweb/node-api-client](https://www.npmjs.com/package/@interweb/node-api-client) | 3,612 | 363 | 42 |
| [skitch-extension-verify](https://www.npmjs.com/package/skitch-extension-verify) | 3,604 | 146 | 35 |
| [@launchql/job-scheduler](https://www.npmjs.com/package/@launchql/job-scheduler) | 3,544 | 417 | 162 |
| [@pyramation/graphql-ast](https://www.npmjs.com/package/@pyramation/graphql-ast) | 3,510 | 127 | 17 |
| [@pyramation/stream-to-s3](https://www.npmjs.com/package/@pyramation/stream-to-s3) | 3,494 | 220 | 55 |
| [webql-db](https://www.npmjs.com/package/webql-db) | 3,381 | 222 | 27 |
| [skitch-install](https://www.npmjs.com/package/skitch-install) | 3,317 | 169 | 31 |
| [skitch-extension-utils](https://www.npmjs.com/package/skitch-extension-utils) | 3,296 | 145 | 30 |
| [flow-to-blocks](https://www.npmjs.com/package/flow-to-blocks) | 3,282 | 1,274 | 428 |
| [agentic-db](https://www.npmjs.com/package/agentic-db) | 3,237 | 517 | 117 |
| [@launchql/job-pg](https://www.npmjs.com/package/@launchql/job-pg) | 3,230 | 320 | 145 |
| [@decryption/core](https://www.npmjs.com/package/@decryption/core) | 3,137 | 1,372 | 895 |
| [@fbp/graph-editor](https://www.npmjs.com/package/@fbp/graph-editor) | 3,131 | 2,023 | 56 |
| [meta-to-blocks](https://www.npmjs.com/package/meta-to-blocks) | 2,975 | 912 | 454 |
| [skitch-extension-defaults](https://www.npmjs.com/package/skitch-extension-defaults) | 2,937 | 138 | 31 |
| [@agentic-db/sdk](https://www.npmjs.com/package/@agentic-db/sdk) | 2,875 | 329 | 107 |
| [@decryption/wallet](https://www.npmjs.com/package/@decryption/wallet) | 2,864 | 846 | 360 |
| [skitch-extension-jobs](https://www.npmjs.com/package/skitch-extension-jobs) | 2,825 | 128 | 18 |
| [@decryption/bip39](https://www.npmjs.com/package/@decryption/bip39) | 2,814 | 933 | 390 |
| [@decryption/keys](https://www.npmjs.com/package/@decryption/keys) | 2,768 | 1,272 | 855 |
| [@pgpm/db-utils](https://www.npmjs.com/package/@pgpm/db-utils) | 2,694 | 1,058 | 33 |
| [@constructive-db/scope](https://www.npmjs.com/package/@constructive-db/scope) | 2,686 | 488 | 292 |
| [@decryption/vault](https://www.npmjs.com/package/@decryption/vault) | 2,671 | 1,415 | 778 |
| [@pgpm/infra-utils](https://www.npmjs.com/package/@pgpm/infra-utils) | 2,660 | 1,057 | 48 |
| [@decryption/base](https://www.npmjs.com/package/@decryption/base) | 2,628 | 982 | 506 |
| [@decryption/secrets](https://www.npmjs.com/package/@decryption/secrets) | 2,623 | 1,284 | 841 |
| [launchql-client](https://www.npmjs.com/package/launchql-client) | 2,610 | 162 | 30 |
| [skitch-extension-default-roles](https://www.npmjs.com/package/skitch-extension-default-roles) | 2,559 | 131 | 28 |
| [@agentic-kit/pi-embed](https://www.npmjs.com/package/@agentic-kit/pi-embed) | 2,484 | 133 | 32 |
| [@constructive-db/remote](https://www.npmjs.com/package/@constructive-db/remote) | 2,445 | 472 | 284 |
| [@decryption/ciphers](https://www.npmjs.com/package/@decryption/ciphers) | 2,442 | 924 | 517 |
| [@agentic-db/services](https://www.npmjs.com/package/@agentic-db/services) | 2,372 | 299 | 71 |
| [graphile-pgvector-plugin](https://www.npmjs.com/package/graphile-pgvector-plugin) | 2,356 | 178 | 24 |
| [@decryption/curves](https://www.npmjs.com/package/@decryption/curves) | 2,310 | 869 | 487 |
| [@decryption/cosmology-compat](https://www.npmjs.com/package/@decryption/cosmology-compat) | 2,308 | 1,090 | 733 |
| [@agentic-kit/pi-ext-run-log](https://www.npmjs.com/package/@agentic-kit/pi-ext-run-log) | 2,244 | 100 | 26 |
| [@decryption/shamir](https://www.npmjs.com/package/@decryption/shamir) | 2,185 | 803 | 402 |
| [standalone-module](https://www.npmjs.com/package/standalone-module) | 2,152 | 117 | 20 |
| [@pyramation/rpc-server](https://www.npmjs.com/package/@pyramation/rpc-server) | 2,118 | 141 | 14 |
| [@decryption/bip32](https://www.npmjs.com/package/@decryption/bip32) | 2,096 | 672 | 317 |
| [@interweb/find-pkg](https://www.npmjs.com/package/@interweb/find-pkg) | 2,090 | 209 | 49 |
| [@launchql/openfaas-job-util-jobs](https://www.npmjs.com/package/@launchql/openfaas-job-util-jobs) | 2,075 | 189 | 104 |
| [launchql-gen](https://www.npmjs.com/package/launchql-gen) | 2,061 | 262 | 28 |
| [postgraphile-plugin-pgvector](https://www.npmjs.com/package/postgraphile-plugin-pgvector) | 2,052 | 312 | 33 |
| [cel-proto-parser](https://www.npmjs.com/package/cel-proto-parser) | 1,989 | 364 | 60 |
| [@launchql/geo-types](https://www.npmjs.com/package/@launchql/geo-types) | 1,950 | 190 | 109 |
| [@agentic-kit/pi-ext-metered-model](https://www.npmjs.com/package/@agentic-kit/pi-ext-metered-model) | 1,936 | 62 | 14 |
| [@pgpm/supabase](https://www.npmjs.com/package/@pgpm/supabase) | 1,930 | 900 | 65 |
| [@agentic-kit/pi-ext-gate](https://www.npmjs.com/package/@agentic-kit/pi-ext-gate) | 1,925 | 61 | 14 |
| [@agentic-kit/pi-ext-usage-report](https://www.npmjs.com/package/@agentic-kit/pi-ext-usage-report) | 1,922 | 61 | 14 |
| [@launchql/knative-job-worker](https://www.npmjs.com/package/@launchql/knative-job-worker) | 1,870 | 263 | 111 |
| [graphile-pg-textsearch-plugin](https://www.npmjs.com/package/graphile-pg-textsearch-plugin) | 1,857 | 153 | 23 |
| [@pyramation/postgraphile-upload-field](https://www.npmjs.com/package/@pyramation/postgraphile-upload-field) | 1,855 | 135 | 11 |
| [@constructive-io/http-errors](https://www.npmjs.com/package/@constructive-io/http-errors) | 1,825 | 270 | 48 |
| [@launchql/ast](https://www.npmjs.com/package/@launchql/ast) | 1,815 | 175 | 99 |
| [@launchql/openfaas-job-server](https://www.npmjs.com/package/@launchql/openfaas-job-server) | 1,813 | 168 | 100 |
| [@webql/base32](https://www.npmjs.com/package/@webql/base32) | 1,800 | 122 | 12 |
| [@constructive-io/fetch-api-client](https://www.npmjs.com/package/@constructive-io/fetch-api-client) | 1,790 | 259 | 49 |
| [@launchql/knative-job-service](https://www.npmjs.com/package/@launchql/knative-job-service) | 1,785 | 253 | 114 |
| [@launchql/mmmagic](https://www.npmjs.com/package/@launchql/mmmagic) | 1,689 | 114 | 75 |
| [@launchql/pg-query-context](https://www.npmjs.com/package/@launchql/pg-query-context) | 1,680 | 283 | 116 |
| [graphile-client](https://www.npmjs.com/package/graphile-client) | 1,661 | 120 | 16 |
| [@agentic-db/cli](https://www.npmjs.com/package/@agentic-db/cli) | 1,643 | 263 | 78 |
| [graphile-gen-sql](https://www.npmjs.com/package/graphile-gen-sql) | 1,635 | 119 | 13 |
| [@constructive-io/seeder](https://www.npmjs.com/package/@constructive-io/seeder) | 1,602 | 148 | 30 |
| [@launchql/openfaas-env](https://www.npmjs.com/package/@launchql/openfaas-env) | 1,582 | 158 | 91 |
| [@launchql/knative-job-server](https://www.npmjs.com/package/@launchql/knative-job-server) | 1,578 | 258 | 125 |
| [@agentic-kit/bradie](https://www.npmjs.com/package/@agentic-kit/bradie) | 1,573 | 156 | 52 |
| [kubernetes-test](https://www.npmjs.com/package/kubernetes-test) | 1,563 | 261 | 53 |
| [@constructive-io/visual-diff](https://www.npmjs.com/package/@constructive-io/visual-diff) | 1,508 | 242 | 37 |
| [@launchql/job-api-server](https://www.npmjs.com/package/@launchql/job-api-server) | 1,483 | 149 | 90 |
| [tpsql](https://www.npmjs.com/package/tpsql) | 1,476 | 78 | 15 |
| [@pgpm/meta-db-test](https://www.npmjs.com/package/@pgpm/meta-db-test) | 1,453 | 177 | 35 |
| [airscript](https://www.npmjs.com/package/airscript) | 1,423 | 47 | 6 |
| [@launchql/ext-status](https://www.npmjs.com/package/@launchql/ext-status) | 1,413 | 152 | 93 |
| [csv-to-gql](https://www.npmjs.com/package/csv-to-gql) | 1,407 | 75 | 8 |
| [@launchql/ast-deparser](https://www.npmjs.com/package/@launchql/ast-deparser) | 1,398 | 259 | 109 |
| [@constructive-io/node-api-client](https://www.npmjs.com/package/@constructive-io/node-api-client) | 1,390 | 215 | 29 |
| [coolir-commander-utils](https://www.npmjs.com/package/coolir-commander-utils) | 1,325 | 72 | 5 |
| [@pyramation/docker-env](https://www.npmjs.com/package/@pyramation/docker-env) | 1,324 | 103 | 26 |
| [coolir-commander](https://www.npmjs.com/package/coolir-commander) | 1,301 | 76 | 10 |
| [@pyramation/s3-utils](https://www.npmjs.com/package/@pyramation/s3-utils) | 1,292 | 83 | 16 |
| [@safegres/test](https://www.npmjs.com/package/@safegres/test) | 1,262 | 271 | 111 |
| [@sf-bot/rag-core](https://www.npmjs.com/package/@sf-bot/rag-core) | 1,230 | 202 | 56 |
| [@san-francisco/sf-docs-embeddings](https://www.npmjs.com/package/@san-francisco/sf-docs-embeddings) | 1,219 | 191 | 43 |
| [@pyramation/dotenv](https://www.npmjs.com/package/@pyramation/dotenv) | 1,183 | 131 | 42 |
| [@webql/utils](https://www.npmjs.com/package/@webql/utils) | 1,178 | 48 | 6 |
| [@launchql/openfaas-job-req](https://www.npmjs.com/package/@launchql/openfaas-job-req) | 1,176 | 123 | 81 |
| [skitch-extension-utilities](https://www.npmjs.com/package/skitch-extension-utilities) | 1,128 | 49 | 15 |
| [@pgsql/protobufjs-cli](https://www.npmjs.com/package/@pgsql/protobufjs-cli) | 1,101 | 103 | 17 |
| [@fbp/state-react](https://www.npmjs.com/package/@fbp/state-react) | 1,086 | 1,086 | 32 |
| [@sf-bot/rag-indexes](https://www.npmjs.com/package/@sf-bot/rag-indexes) | 1,083 | 188 | 47 |
| [skitch-ext-jobs](https://www.npmjs.com/package/skitch-ext-jobs) | 1,081 | 55 | 11 |
| [@interweb/eslint](https://www.npmjs.com/package/@interweb/eslint) | 1,045 | 115 | 23 |
| [@libpg-query/v13](https://www.npmjs.com/package/@libpg-query/v13) | 1,016 | 104 | 12 |
| [nginx-ast](https://www.npmjs.com/package/nginx-ast) | 1,013 | 184 | 35 |
| [@launchql/knative-job-fn](https://www.npmjs.com/package/@launchql/knative-job-fn) | 1,003 | 212 | 122 |
| [@pyramation/package-merge](https://www.npmjs.com/package/@pyramation/package-merge) | 1,001 | 51 | 6 |
| *134 packages hidden (< 1,000 downloads)* | | | |

### utils

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 35,494,012 | 3,677,963 | 487,988 |
| [nested-obj](https://www.npmjs.com/package/nested-obj) | 11,114,162 | 1,225,262 | 68,031 |
| [strfy-js](https://www.npmjs.com/package/strfy-js) | 10,227,810 | 1,146,369 | 42,802 |
| [inquirerer](https://www.npmjs.com/package/inquirerer) | 2,528,923 | 143,639 | 43,190 |
| [ast-stringify](https://www.npmjs.com/package/ast-stringify) | 1,661,817 | 33,048 | 17,469 |
| [@pyramation/json-schema-ref-parser](https://www.npmjs.com/package/@pyramation/json-schema-ref-parser) | 1,634,647 | 31,999 | 17,306 |
| [@pyramation/json-schema-to-typescript](https://www.npmjs.com/package/@pyramation/json-schema-to-typescript) | 1,622,739 | 32,001 | 17,293 |
| [appstash](https://www.npmjs.com/package/appstash) | 786,169 | 143,617 | 39,464 |
| [yanse](https://www.npmjs.com/package/yanse) | 719,973 | 106,500 | 28,651 |
| [genomic](https://www.npmjs.com/package/genomic) | 648,201 | 93,093 | 21,643 |
| [komoji](https://www.npmjs.com/package/komoji) | 543,039 | 77,479 | 22,443 |
| [12factor-env](https://www.npmjs.com/package/12factor-env) | 483,644 | 95,852 | 26,033 |
| [mime-bytes](https://www.npmjs.com/package/mime-bytes) | 459,202 | 88,138 | 25,065 |
| [etag-hash](https://www.npmjs.com/package/etag-hash) | 428,180 | 7,601 | 2,514 |
| [inflekt](https://www.npmjs.com/package/inflekt) | 412,333 | 70,932 | 22,701 |
| [uuid-hash](https://www.npmjs.com/package/uuid-hash) | 387,823 | 8,122 | 1,829 |
| [makage](https://www.npmjs.com/package/makage) | 353,401 | 36,045 | 8,084 |
| [git-changed](https://www.npmjs.com/package/git-changed) | 319,709 | 87,769 | 22,102 |
| [schema-typescript](https://www.npmjs.com/package/schema-typescript) | 153,279 | 15,732 | 2,878 |
| [yamlize](https://www.npmjs.com/package/yamlize) | 117,201 | 32,620 | 7,384 |
| [@constructive-io/pnpm-policy](https://www.npmjs.com/package/@constructive-io/pnpm-policy) | 114,991 | 34,024 | 7,448 |
| [confstash](https://www.npmjs.com/package/confstash) | 114,823 | 32,382 | 7,045 |
| [pnpm-policy](https://www.npmjs.com/package/pnpm-policy) | 113,281 | 32,403 | 7,423 |
| [clean-ansi](https://www.npmjs.com/package/clean-ansi) | 111,597 | 4,948 | 1,053 |
| [create-gen-app](https://www.npmjs.com/package/create-gen-app) | 43,035 | 733 | 129 |
| [promql-ast](https://www.npmjs.com/package/promql-ast) | 42,168 | 9,725 | 2,212 |
| [publish-scripts](https://www.npmjs.com/package/publish-scripts) | 38,509 | 3,223 | 1,957 |
| [@pyramation/babel-preset-env](https://www.npmjs.com/package/@pyramation/babel-preset-env) | 35,220 | 1,095 | 191 |
| [symlink-workspace](https://www.npmjs.com/package/symlink-workspace) | 32,347 | 1,537 | 231 |
| [json-schema-patch](https://www.npmjs.com/package/json-schema-patch) | 24,783 | 743 | 194 |
| [file-ts](https://www.npmjs.com/package/file-ts) | 24,037 | 497 | 136 |
| [etag-stream](https://www.npmjs.com/package/etag-stream) | 14,471 | 2,143 | 821 |
| [@constructive-io/pnpm-policy-graphile](https://www.npmjs.com/package/@constructive-io/pnpm-policy-graphile) | 14,093 | 7,043 | 1,102 |
| [uuid-stream](https://www.npmjs.com/package/uuid-stream) | 14,001 | 2,035 | 507 |
| [schema-sdk](https://www.npmjs.com/package/schema-sdk) | 9,747 | 1,096 | 228 |
| [storybook-addon-chakra-theme](https://www.npmjs.com/package/storybook-addon-chakra-theme) | 7,055 | 91 | 11 |
| [@yamlize/cli](https://www.npmjs.com/package/@yamlize/cli) | 6,413 | 1,055 | 118 |
| [jsonldjs](https://www.npmjs.com/package/jsonldjs) | 5,262 | 987 | 163 |
| [@schema-typescript/cli](https://www.npmjs.com/package/@schema-typescript/cli) | 4,528 | 711 | 71 |
| [@wavegrid/layout](https://www.npmjs.com/package/@wavegrid/layout) | 4,440 | 2,393 | 817 |
| [@wavegrid/cli](https://www.npmjs.com/package/@wavegrid/cli) | 3,975 | 1,774 | 477 |
| [@wavegrid/animations](https://www.npmjs.com/package/@wavegrid/animations) | 3,777 | 1,922 | 620 |
| [@wavegrid/server](https://www.npmjs.com/package/@wavegrid/server) | 3,643 | 1,861 | 488 |
| [@wavegrid/settings](https://www.npmjs.com/package/@wavegrid/settings) | 3,591 | 1,986 | 612 |
| [@wavegrid/receiver](https://www.npmjs.com/package/@wavegrid/receiver) | 3,457 | 1,768 | 442 |
| [@wavegrid/ui](https://www.npmjs.com/package/@wavegrid/ui) | 2,770 | 1,863 | 557 |
| [@wavegrid/osc](https://www.npmjs.com/package/@wavegrid/osc) | 2,753 | 1,349 | 438 |
| [backoff-script](https://www.npmjs.com/package/backoff-script) | 2,642 | 106 | 11 |
| [niftymagick](https://www.npmjs.com/package/niftymagick) | 2,639 | 229 | 22 |
| [@wavegrid/extensions](https://www.npmjs.com/package/@wavegrid/extensions) | 2,558 | 2,558 | 839 |
| [@wavegrid/fixture-bindings](https://www.npmjs.com/package/@wavegrid/fixture-bindings) | 2,546 | 2,546 | 851 |
| [@wavegrid/aircraft-notifications](https://www.npmjs.com/package/@wavegrid/aircraft-notifications) | 2,490 | 2,490 | 804 |
| [@wavegrid/aircraft-lockout](https://www.npmjs.com/package/@wavegrid/aircraft-lockout) | 2,478 | 2,478 | 794 |
| [decryption](https://www.npmjs.com/package/decryption) | 2,402 | 1,296 | 662 |
| [latex-kit](https://www.npmjs.com/package/latex-kit) | 2,362 | 746 | 63 |
| [@latex-kit/template](https://www.npmjs.com/package/@latex-kit/template) | 2,342 | 785 | 70 |
| [@decryption/webauthn](https://www.npmjs.com/package/@decryption/webauthn) | 2,341 | 1,306 | 736 |
| [@wavegrid/stations](https://www.npmjs.com/package/@wavegrid/stations) | 2,314 | 2,314 | 795 |
| [@decryption/accounts](https://www.npmjs.com/package/@decryption/accounts) | 2,298 | 1,291 | 711 |
| [@wavegrid/doctor](https://www.npmjs.com/package/@wavegrid/doctor) | 2,292 | 1,607 | 432 |
| [gen-llm-md](https://www.npmjs.com/package/gen-llm-md) | 2,233 | 583 | 87 |
| [json-stringify-simple](https://www.npmjs.com/package/json-stringify-simple) | 2,016 | 53 | 9 |
| [@wavegrid/pool](https://www.npmjs.com/package/@wavegrid/pool) | 1,925 | 1,448 | 483 |
| [@latex-kit/render](https://www.npmjs.com/package/@latex-kit/render) | 1,909 | 486 | 57 |
| [@latex-kit/components](https://www.npmjs.com/package/@latex-kit/components) | 1,845 | 644 | 60 |
| [@wavegrid/debug](https://www.npmjs.com/package/@wavegrid/debug) | 1,760 | 1,138 | 403 |
| [@latex-kit/escape](https://www.npmjs.com/package/@latex-kit/escape) | 1,708 | 453 | 46 |
| [airpage-cli](https://www.npmjs.com/package/airpage-cli) | 1,696 | 74 | 11 |
| [toml-ast](https://www.npmjs.com/package/toml-ast) | 1,691 | 638 | 64 |
| [@wavegrid/scene](https://www.npmjs.com/package/@wavegrid/scene) | 1,690 | 1,690 | 510 |
| [@wavegrid/discovery](https://www.npmjs.com/package/@wavegrid/discovery) | 1,677 | 1,325 | 464 |
| [@wavegrid/shelly](https://www.npmjs.com/package/@wavegrid/shelly) | 1,621 | 1,621 | 475 |
| [ws-changed](https://www.npmjs.com/package/ws-changed) | 1,611 | 673 | 35 |
| [@wavegrid/tablet-controller](https://www.npmjs.com/package/@wavegrid/tablet-controller) | 1,609 | 1,609 | 533 |
| [@wavegrid/blocks-scene](https://www.npmjs.com/package/@wavegrid/blocks-scene) | 1,599 | 1,599 | 407 |
| [airpage](https://www.npmjs.com/package/airpage) | 1,588 | 63 | 9 |
| [@pyramation/storybook-addon-chakra-theme](https://www.npmjs.com/package/@pyramation/storybook-addon-chakra-theme) | 1,584 | 124 | 14 |
| [@latex-kit/schema](https://www.npmjs.com/package/@latex-kit/schema) | 1,578 | 407 | 48 |
| [@wavegrid/sandbox](https://www.npmjs.com/package/@wavegrid/sandbox) | 1,551 | 1,551 | 495 |
| [@wavegrid/shelly-ui](https://www.npmjs.com/package/@wavegrid/shelly-ui) | 1,517 | 1,517 | 483 |
| [@wavegrid/lockout-permits](https://www.npmjs.com/package/@wavegrid/lockout-permits) | 1,503 | 1,503 | 505 |
| [@wavegrid/scene-viewer](https://www.npmjs.com/package/@wavegrid/scene-viewer) | 1,478 | 1,478 | 422 |
| [@wavegrid/multiview](https://www.npmjs.com/package/@wavegrid/multiview) | 1,382 | 1,382 | 430 |
| [@wavegrid/aircraft-simulation](https://www.npmjs.com/package/@wavegrid/aircraft-simulation) | 1,263 | 1,263 | 417 |
| [babel-slim](https://www.npmjs.com/package/babel-slim) | 1,153 | 58 | 10 |
| [@latex-kit/sign-web](https://www.npmjs.com/package/@latex-kit/sign-web) | 1,127 | 337 | 49 |
| [@wavegrid/vim3d](https://www.npmjs.com/package/@wavegrid/vim3d) | 1,117 | 1,117 | 25 |
| [@wavegrid/canvas](https://www.npmjs.com/package/@wavegrid/canvas) | 1,098 | 119 | 30 |
| [@latex-kit/sign](https://www.npmjs.com/package/@latex-kit/sign) | 1,094 | 295 | 38 |
| [airdb](https://www.npmjs.com/package/airdb) | 1,052 | 28 | 5 |
| [@wavegrid/fbp](https://www.npmjs.com/package/@wavegrid/fbp) | 1,049 | 1,049 | 482 |
| [babel-plugin-icon-property-package-name](https://www.npmjs.com/package/babel-plugin-icon-property-package-name) | 1,040 | 26 | 3 |
| [@wavegrid/jetstream](https://www.npmjs.com/package/@wavegrid/jetstream) | 1,013 | 1,013 | 531 |
| *19 packages hidden (< 1,000 downloads)* | | | |

### kubernetesjs

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 163,103 | 38,646 | 11,838 |
| [kubernetesjs](https://www.npmjs.com/package/kubernetesjs) | 56,597 | 13,950 | 4,140 |
| [@kubernetesjs/ops](https://www.npmjs.com/package/@kubernetesjs/ops) | 55,741 | 11,337 | 3,307 |
| [@kubernetesjs/manifests](https://www.npmjs.com/package/@kubernetesjs/manifests) | 38,924 | 11,421 | 3,317 |
| [@kubernetesjs/client](https://www.npmjs.com/package/@kubernetesjs/client) | 3,243 | 484 | 268 |
| [@kubernetesjs/cli](https://www.npmjs.com/package/@kubernetesjs/cli) | 3,071 | 525 | 274 |
| [@kubernetesjs/ops-cli](https://www.npmjs.com/package/@kubernetesjs/ops-cli) | 3,013 | 483 | 268 |
| [@kubernetesjs/react](https://www.npmjs.com/package/@kubernetesjs/react) | 2,514 | 446 | 264 |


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
| _Total_ | 6,085,981 | 85,788 | 31,050 |
| [@cosmology/protobufjs](https://www.npmjs.com/package/@cosmology/protobufjs) | 1,509,456 | 24,472 | 14,129 |
| [@protobufs/google](https://www.npmjs.com/package/@protobufs/google) | 635,573 | 8,374 | 2,525 |
| [@protobufs/gogoproto](https://www.npmjs.com/package/@protobufs/gogoproto) | 635,306 | 8,326 | 2,481 |
| [@protobufs/cosmos](https://www.npmjs.com/package/@protobufs/cosmos) | 617,371 | 8,311 | 2,443 |
| [@protobufs/cosmos_proto](https://www.npmjs.com/package/@protobufs/cosmos_proto) | 615,925 | 8,070 | 2,426 |
| [@protobufs/tendermint](https://www.npmjs.com/package/@protobufs/tendermint) | 610,835 | 8,112 | 2,456 |
| [@pyramation/protobufjs](https://www.npmjs.com/package/@pyramation/protobufjs) | 445,253 | 6,452 | 1,899 |
| [@protobufs/confio](https://www.npmjs.com/package/@protobufs/confio) | 242,711 | 2,405 | 515 |
| [@protobufs/ibc](https://www.npmjs.com/package/@protobufs/ibc) | 239,908 | 2,507 | 519 |
| [@protobufs/amino](https://www.npmjs.com/package/@protobufs/amino) | 235,777 | 2,671 | 632 |
| [@protobufs/cosmwasm](https://www.npmjs.com/package/@protobufs/cosmwasm) | 223,461 | 2,498 | 509 |
| [@protobufs/osmosis](https://www.npmjs.com/package/@protobufs/osmosis) | 32,038 | 675 | 127 |
| [@protobufs/juno](https://www.npmjs.com/package/@protobufs/juno) | 4,489 | 200 | 26 |
| [@protobufs/injective](https://www.npmjs.com/package/@protobufs/injective) | 3,872 | 63 | 9 |
| [@protobufs/akash](https://www.npmjs.com/package/@protobufs/akash) | 2,879 | 170 | 23 |
| [@protobufs/stargaze](https://www.npmjs.com/package/@protobufs/stargaze) | 2,677 | 210 | 27 |
| [@protobufs/regen](https://www.npmjs.com/package/@protobufs/regen) | 2,498 | 195 | 18 |
| [@protobufs/secret](https://www.npmjs.com/package/@protobufs/secret) | 2,458 | 244 | 34 |
| [@protobufs/bcna](https://www.npmjs.com/package/@protobufs/bcna) | 2,130 | 155 | 18 |
| [@protobufs/pylons](https://www.npmjs.com/package/@protobufs/pylons) | 2,026 | 167 | 12 |
| [@protobufs/comdex](https://www.npmjs.com/package/@protobufs/comdex) | 1,672 | 119 | 19 |
| [@protobufs/axelar](https://www.npmjs.com/package/@protobufs/axelar) | 1,467 | 126 | 13 |
| [@protobufs/evmos](https://www.npmjs.com/package/@protobufs/evmos) | 1,432 | 119 | 23 |
| *27 packages hidden (< 1,000 downloads)* | | | |

### chain-registry

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 17,965,693 | 644,218 | 185,820 |
| [@chain-registry/types](https://www.npmjs.com/package/@chain-registry/types) | 5,723,003 | 156,197 | 46,040 |
| [chain-registry](https://www.npmjs.com/package/chain-registry) | 2,820,535 | 91,948 | 25,473 |
| [@chain-registry/keplr](https://www.npmjs.com/package/@chain-registry/keplr) | 2,201,787 | 71,627 | 18,726 |
| [@chain-registry/utils](https://www.npmjs.com/package/@chain-registry/utils) | 1,939,383 | 70,173 | 23,927 |
| [@chain-registry/client](https://www.npmjs.com/package/@chain-registry/client) | 1,661,385 | 63,584 | 18,770 |
| [@chain-registry/cosmostation](https://www.npmjs.com/package/@chain-registry/cosmostation) | 1,483,670 | 45,184 | 11,457 |
| [@chain-registry/v2](https://www.npmjs.com/package/@chain-registry/v2) | 461,326 | 19,037 | 5,693 |
| [@chain-registry/v2-types](https://www.npmjs.com/package/@chain-registry/v2-types) | 428,723 | 17,635 | 5,263 |
| [@chain-registry/assets](https://www.npmjs.com/package/@chain-registry/assets) | 286,466 | 21,880 | 5,915 |
| [@chain-registry/osmosis](https://www.npmjs.com/package/@chain-registry/osmosis) | 236,980 | 18,185 | 4,641 |
| [@chain-registry/juno](https://www.npmjs.com/package/@chain-registry/juno) | 177,117 | 18,430 | 5,746 |
| [@chain-registry/interfaces](https://www.npmjs.com/package/@chain-registry/interfaces) | 116,418 | 9,132 | 1,476 |
| [@chain-registry/workflows](https://www.npmjs.com/package/@chain-registry/workflows) | 105,826 | 9,616 | 1,975 |
| [@chain-registry/cli](https://www.npmjs.com/package/@chain-registry/cli) | 102,855 | 10,189 | 2,552 |
| [@chain-registry/v2-keplr](https://www.npmjs.com/package/@chain-registry/v2-keplr) | 64,693 | 3,755 | 1,171 |
| [@chain-registry/v2-utils](https://www.npmjs.com/package/@chain-registry/v2-utils) | 56,265 | 5,900 | 2,146 |
| [@chain-registry/v2-client](https://www.npmjs.com/package/@chain-registry/v2-client) | 53,146 | 6,401 | 2,642 |
| [@chain-registry/v2-cosmostation](https://www.npmjs.com/package/@chain-registry/v2-cosmostation) | 46,115 | 5,345 | 2,207 |

### cosmos-kit

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 3,842,672 | 124,088 | 35,347 |
| [@cosmos-kit/core](https://www.npmjs.com/package/@cosmos-kit/core) | 1,474,361 | 38,551 | 10,955 |
| [@cosmos-kit/walletconnect](https://www.npmjs.com/package/@cosmos-kit/walletconnect) | 1,006,884 | 25,956 | 8,258 |
| [@cosmos-kit/react-lite](https://www.npmjs.com/package/@cosmos-kit/react-lite) | 626,800 | 25,048 | 6,742 |
| [@cosmos-kit/react](https://www.npmjs.com/package/@cosmos-kit/react) | 606,430 | 27,528 | 7,462 |
| [cosmos-kit](https://www.npmjs.com/package/cosmos-kit) | 128,197 | 7,005 | 1,930 |

### cosmos-kit-wallets

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 17,565,398 | 458,982 | 137,735 |
| [@cosmos-kit/keplr-extension](https://www.npmjs.com/package/@cosmos-kit/keplr-extension) | 984,993 | 29,970 | 9,070 |
| [@cosmos-kit/keplr-mobile](https://www.npmjs.com/package/@cosmos-kit/keplr-mobile) | 930,729 | 26,068 | 8,671 |
| [@cosmos-kit/keplr](https://www.npmjs.com/package/@cosmos-kit/keplr) | 913,562 | 21,173 | 6,595 |
| [@cosmos-kit/leap-extension](https://www.npmjs.com/package/@cosmos-kit/leap-extension) | 828,457 | 14,892 | 4,543 |
| [@cosmos-kit/leap](https://www.npmjs.com/package/@cosmos-kit/leap) | 792,687 | 14,301 | 4,423 |
| [@cosmos-kit/cosmostation-extension](https://www.npmjs.com/package/@cosmos-kit/cosmostation-extension) | 778,101 | 20,426 | 7,114 |
| [@cosmos-kit/leap-mobile](https://www.npmjs.com/package/@cosmos-kit/leap-mobile) | 744,581 | 12,393 | 4,153 |
| [@cosmos-kit/leap-metamask-cosmos-snap](https://www.npmjs.com/package/@cosmos-kit/leap-metamask-cosmos-snap) | 701,699 | 11,843 | 4,017 |
| [@cosmos-kit/cosmostation](https://www.npmjs.com/package/@cosmos-kit/cosmostation) | 689,620 | 11,416 | 3,109 |
| [@cosmos-kit/cosmostation-mobile](https://www.npmjs.com/package/@cosmos-kit/cosmostation-mobile) | 672,257 | 11,174 | 3,229 |
| [@cosmos-kit/okxwallet-extension](https://www.npmjs.com/package/@cosmos-kit/okxwallet-extension) | 601,248 | 8,694 | 2,476 |
| [@cosmos-kit/xdefi-extension](https://www.npmjs.com/package/@cosmos-kit/xdefi-extension) | 582,447 | 6,760 | 2,131 |
| [@cosmos-kit/trust-extension](https://www.npmjs.com/package/@cosmos-kit/trust-extension) | 562,751 | 9,404 | 2,411 |
| [@cosmos-kit/station-extension](https://www.npmjs.com/package/@cosmos-kit/station-extension) | 558,869 | 7,467 | 2,170 |
| [@cosmos-kit/trust](https://www.npmjs.com/package/@cosmos-kit/trust) | 553,280 | 9,589 | 2,700 |
| [@cosmos-kit/trust-mobile](https://www.npmjs.com/package/@cosmos-kit/trust-mobile) | 552,676 | 9,550 | 2,881 |
| [@cosmos-kit/station](https://www.npmjs.com/package/@cosmos-kit/station) | 532,965 | 6,785 | 2,049 |
| [@cosmos-kit/xdefi](https://www.npmjs.com/package/@cosmos-kit/xdefi) | 526,186 | 5,075 | 1,773 |
| [@cosmos-kit/cdcwallet-extension](https://www.npmjs.com/package/@cosmos-kit/cdcwallet-extension) | 492,083 | 5,758 | 1,574 |
| [@cosmos-kit/okxwallet](https://www.npmjs.com/package/@cosmos-kit/okxwallet) | 473,583 | 2,878 | 723 |
| [@cosmos-kit/cdcwallet](https://www.npmjs.com/package/@cosmos-kit/cdcwallet) | 467,636 | 5,023 | 1,407 |
| [@cosmos-kit/omni-mobile](https://www.npmjs.com/package/@cosmos-kit/omni-mobile) | 163,521 | 8,811 | 2,395 |
| [@cosmos-kit/omni](https://www.npmjs.com/package/@cosmos-kit/omni) | 159,228 | 8,889 | 2,555 |
| [@cosmos-kit/compass-extension](https://www.npmjs.com/package/@cosmos-kit/compass-extension) | 158,783 | 9,884 | 3,174 |
| [@cosmos-kit/ledger](https://www.npmjs.com/package/@cosmos-kit/ledger) | 154,875 | 8,457 | 2,413 |
| [@cosmos-kit/compass](https://www.npmjs.com/package/@cosmos-kit/compass) | 150,833 | 9,762 | 3,067 |
| [@cosmos-kit/coin98](https://www.npmjs.com/package/@cosmos-kit/coin98) | 144,173 | 8,217 | 2,514 |
| [@cosmos-kit/fin-extension](https://www.npmjs.com/package/@cosmos-kit/fin-extension) | 143,281 | 7,534 | 2,179 |
| [@cosmos-kit/coin98-extension](https://www.npmjs.com/package/@cosmos-kit/coin98-extension) | 142,922 | 8,169 | 2,508 |
| [@cosmos-kit/fin](https://www.npmjs.com/package/@cosmos-kit/fin) | 137,341 | 7,255 | 2,202 |
| [@cosmos-kit/exodus-extension](https://www.npmjs.com/package/@cosmos-kit/exodus-extension) | 136,910 | 7,723 | 2,300 |
| [@cosmos-kit/shell-extension](https://www.npmjs.com/package/@cosmos-kit/shell-extension) | 136,133 | 7,863 | 2,402 |
| [@cosmos-kit/exodus](https://www.npmjs.com/package/@cosmos-kit/exodus) | 134,728 | 7,690 | 2,263 |
| [@cosmos-kit/shell](https://www.npmjs.com/package/@cosmos-kit/shell) | 133,706 | 7,453 | 2,224 |
| [@cosmos-kit/vectis](https://www.npmjs.com/package/@cosmos-kit/vectis) | 122,823 | 5,891 | 1,694 |
| [@cosmos-kit/vectis-extension](https://www.npmjs.com/package/@cosmos-kit/vectis-extension) | 119,747 | 5,816 | 1,547 |
| [@cosmos-kit/owallet](https://www.npmjs.com/package/@cosmos-kit/owallet) | 111,188 | 6,090 | 1,817 |
| [@cosmos-kit/owallet-extension](https://www.npmjs.com/package/@cosmos-kit/owallet-extension) | 110,479 | 5,958 | 1,800 |
| [@cosmos-kit/tailwind-extension](https://www.npmjs.com/package/@cosmos-kit/tailwind-extension) | 105,675 | 5,829 | 1,728 |
| [@cosmos-kit/tailwind](https://www.npmjs.com/package/@cosmos-kit/tailwind) | 105,656 | 5,871 | 1,757 |
| [@cosmos-kit/frontier-extension](https://www.npmjs.com/package/@cosmos-kit/frontier-extension) | 100,683 | 5,415 | 1,659 |
| [@cosmos-kit/frontier](https://www.npmjs.com/package/@cosmos-kit/frontier) | 98,882 | 5,147 | 1,457 |
| [@cosmos-kit/cosmos-extension-metamask](https://www.npmjs.com/package/@cosmos-kit/cosmos-extension-metamask) | 92,635 | 4,584 | 1,750 |
| [@cosmos-kit/galaxy-station-extension](https://www.npmjs.com/package/@cosmos-kit/galaxy-station-extension) | 80,619 | 4,862 | 1,491 |
| [@cosmos-kit/galaxy-station](https://www.npmjs.com/package/@cosmos-kit/galaxy-station) | 80,455 | 4,808 | 1,492 |
| [@cosmos-kit/owallet-mobile](https://www.npmjs.com/package/@cosmos-kit/owallet-mobile) | 69,276 | 3,874 | 1,102 |
| [@cosmos-kit/web3auth](https://www.npmjs.com/package/@cosmos-kit/web3auth) | 58,566 | 4,280 | 1,139 |
| [@cosmos-kit/ctrl-extension](https://www.npmjs.com/package/@cosmos-kit/ctrl-extension) | 54,650 | 3,242 | 843 |
| [@cosmos-kit/ctrl](https://www.npmjs.com/package/@cosmos-kit/ctrl) | 54,592 | 3,303 | 868 |
| [@cosmos-kit/galaxy-station-mobile](https://www.npmjs.com/package/@cosmos-kit/galaxy-station-mobile) | 47,783 | 3,453 | 998 |
| [@cosmos-kit/okto-extension](https://www.npmjs.com/package/@cosmos-kit/okto-extension) | 44,212 | 584 | 161 |
| [@cosmos-kit/bitgetwallet-extension](https://www.npmjs.com/package/@cosmos-kit/bitgetwallet-extension) | 21,626 | 2,179 | 422 |
| [@cosmos-kit/ninji-extension](https://www.npmjs.com/package/@cosmos-kit/ninji-extension) | 19,514 | 1,351 | 409 |
| [@cosmos-kit/imtoken-extension](https://www.npmjs.com/package/@cosmos-kit/imtoken-extension) | 18,758 | 524 | 97 |
| [@cosmos-kit/imtoken](https://www.npmjs.com/package/@cosmos-kit/imtoken) | 18,479 | 518 | 76 |
| [@cosmos-kit/ninji](https://www.npmjs.com/package/@cosmos-kit/ninji) | 18,345 | 1,414 | 453 |
| [@cosmos-kit/ins](https://www.npmjs.com/package/@cosmos-kit/ins) | 16,138 | 1,160 | 267 |
| [@cosmos-kit/leap-capsule-social-login](https://www.npmjs.com/package/@cosmos-kit/leap-capsule-social-login) | 15,248 | 839 | 164 |
| [@cosmos-kit/initia-extension](https://www.npmjs.com/package/@cosmos-kit/initia-extension) | 11,784 | 1,443 | 507 |
| [@cosmos-kit/initia](https://www.npmjs.com/package/@cosmos-kit/initia) | 11,139 | 1,493 | 474 |
| [@cosmos-kit/gatewallet-extension](https://www.npmjs.com/package/@cosmos-kit/gatewallet-extension) | 10,889 | 2,471 | 480 |
| [@cosmos-kit/walletconnect-v1](https://www.npmjs.com/package/@cosmos-kit/walletconnect-v1) | 8,307 | 257 | 56 |
| [@cosmos-wallet/react](https://www.npmjs.com/package/@cosmos-wallet/react) | 7,986 | 244 | 34 |
| [@cosmos-wallet/core](https://www.npmjs.com/package/@cosmos-wallet/core) | 7,536 | 247 | 58 |
| [@cosmos-wallet/registry](https://www.npmjs.com/package/@cosmos-wallet/registry) | 5,355 | 115 | 26 |
| [@cosmos-kit/types](https://www.npmjs.com/package/@cosmos-kit/types) | 5,167 | 94 | 21 |
| [@cosmos-wallet/keplr](https://www.npmjs.com/package/@cosmos-wallet/keplr) | 5,132 | 94 | 25 |
| [@cosmos-wallet/types](https://www.npmjs.com/package/@cosmos-wallet/types) | 4,970 | 93 | 23 |
| [@cosmos-kit/registry](https://www.npmjs.com/package/@cosmos-kit/registry) | 4,731 | 304 | 56 |
| [@cosmos-kit/config](https://www.npmjs.com/package/@cosmos-kit/config) | 4,414 | 269 | 69 |
| [@cosmos-kit/arculus-mobile](https://www.npmjs.com/package/@cosmos-kit/arculus-mobile) | 4,337 | 454 | 148 |
| [@cosmos-kit/arculus](https://www.npmjs.com/package/@cosmos-kit/arculus) | 4,188 | 390 | 85 |
| [@cosmos-kit/aria-extension](https://www.npmjs.com/package/@cosmos-kit/aria-extension) | 3,897 | 511 | 77 |
| [@cosmos-kit/prax-extension](https://www.npmjs.com/package/@cosmos-kit/prax-extension) | 3,797 | 499 | 70 |
| [@cosmos-kit/walletconnect-v2](https://www.npmjs.com/package/@cosmos-kit/walletconnect-v2) | 3,638 | 181 | 36 |
| [@cosmos-kit/gatewallet](https://www.npmjs.com/package/@cosmos-kit/gatewallet) | 3,560 | 518 | 116 |
| [@cosmos-kit/wallets](https://www.npmjs.com/package/@cosmos-kit/wallets) | 3,036 | 133 | 35 |
| [@cosmos-kit/aria-mobile](https://www.npmjs.com/package/@cosmos-kit/aria-mobile) | 2,910 | 456 | 89 |
| [@cosmos-kit/aria](https://www.npmjs.com/package/@cosmos-kit/aria) | 2,711 | 372 | 56 |
| [@cosmos-kit/terrastation-extension](https://www.npmjs.com/package/@cosmos-kit/terrastation-extension) | 2,670 | 156 | 41 |
| [@cosmos-kit/terrastation](https://www.npmjs.com/package/@cosmos-kit/terrastation) | 2,638 | 142 | 26 |
| [@cosmos-kit/bitgetwallet](https://www.npmjs.com/package/@cosmos-kit/bitgetwallet) | 2,581 | 376 | 55 |
| [@cosmos-kit/vultisig-extension](https://www.npmjs.com/package/@cosmos-kit/vultisig-extension) | 2,525 | 502 | 108 |
| [@cosmos-kit/foxwallet-extension](https://www.npmjs.com/package/@cosmos-kit/foxwallet-extension) | 2,365 | 326 | 63 |
| [@cosmos-kit/figure-markets-mobile](https://www.npmjs.com/package/@cosmos-kit/figure-markets-mobile) | 2,262 | 325 | 64 |
| [@cosmos-kit/vultisig](https://www.npmjs.com/package/@cosmos-kit/vultisig) | 2,254 | 433 | 89 |
| [@cosmos-kit/figure-markets](https://www.npmjs.com/package/@cosmos-kit/figure-markets) | 2,156 | 345 | 67 |
| [@cosmos-kit/foxwallet](https://www.npmjs.com/package/@cosmos-kit/foxwallet) | 2,152 | 310 | 52 |
| *2 packages hidden (< 1,000 downloads)* | | | |

### telescope

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 16,580,225 | 430,525 | 115,719 |
| [@osmonauts/lcd](https://www.npmjs.com/package/@osmonauts/lcd) | 6,331,188 | 238,432 | 24,428 |
| [@cosmology/utils](https://www.npmjs.com/package/@cosmology/utils) | 1,342,414 | 24,561 | 14,277 |
| [@cosmology/types](https://www.npmjs.com/package/@cosmology/types) | 1,341,377 | 24,522 | 14,214 |
| [@cosmology/proto-parser](https://www.npmjs.com/package/@cosmology/proto-parser) | 1,312,112 | 24,434 | 14,150 |
| [@cosmology/lcd](https://www.npmjs.com/package/@cosmology/lcd) | 1,096,577 | 17,868 | 4,845 |
| [@cosmology/ast](https://www.npmjs.com/package/@cosmology/ast) | 1,011,697 | 25,147 | 14,199 |
| [@cosmology/telescope](https://www.npmjs.com/package/@cosmology/telescope) | 859,113 | 20,655 | 13,470 |
| [@osmonauts/helpers](https://www.npmjs.com/package/@osmonauts/helpers) | 838,205 | 10,704 | 3,695 |
| [@osmonauts/telescope](https://www.npmjs.com/package/@osmonauts/telescope) | 513,108 | 10,668 | 2,919 |
| [@osmonauts/ast](https://www.npmjs.com/package/@osmonauts/ast) | 494,317 | 9,240 | 2,422 |
| [@osmonauts/proto-parser](https://www.npmjs.com/package/@osmonauts/proto-parser) | 491,480 | 8,161 | 2,246 |
| [@osmonauts/types](https://www.npmjs.com/package/@osmonauts/types) | 485,033 | 7,889 | 2,255 |
| [@osmonauts/utils](https://www.npmjs.com/package/@osmonauts/utils) | 463,604 | 8,244 | 2,599 |

### cosmwasm

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 3,952,967 | 85,936 | 40,812 |
| [@cosmwasm/ts-codegen](https://www.npmjs.com/package/@cosmwasm/ts-codegen) | 1,873,930 | 38,236 | 18,841 |
| [wasm-ast-types](https://www.npmjs.com/package/wasm-ast-types) | 1,714,180 | 28,850 | 15,662 |
| [@cosmwasm/ts-codegen-types](https://www.npmjs.com/package/@cosmwasm/ts-codegen-types) | 164,973 | 8,269 | 2,945 |
| [@cosmwasm/ts-codegen-ast](https://www.npmjs.com/package/@cosmwasm/ts-codegen-ast) | 160,489 | 8,635 | 3,044 |
| [cosmwasm-typescript-gen](https://www.npmjs.com/package/cosmwasm-typescript-gen) | 24,924 | 1,000 | 123 |
| [@cosmjson/wasmswap](https://www.npmjs.com/package/@cosmjson/wasmswap) | 3,159 | 67 | 12 |
| [@cosmjson/stargaze-minter](https://www.npmjs.com/package/@cosmjson/stargaze-minter) | 1,421 | 103 | 14 |
| [@cosmjson/stargaze-sg721](https://www.npmjs.com/package/@cosmjson/stargaze-sg721) | 1,399 | 107 | 25 |
| [@cosmjson/stargaze-whitelist](https://www.npmjs.com/package/@cosmjson/stargaze-whitelist) | 1,071 | 92 | 22 |
| *12 packages hidden (< 1,000 downloads)* | | | |

### interchain-js

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 4,031,829 | 158,068 | 35,344 |
| [@interchainjs/auth](https://www.npmjs.com/package/@interchainjs/auth) | 416,716 | 13,461 | 3,004 |
| [@interchainjs/types](https://www.npmjs.com/package/@interchainjs/types) | 389,885 | 12,856 | 2,956 |
| [@interchainjs/utils](https://www.npmjs.com/package/@interchainjs/utils) | 388,286 | 13,037 | 2,966 |
| [@interchainjs/math](https://www.npmjs.com/package/@interchainjs/math) | 351,924 | 11,885 | 2,602 |
| [@interchainjs/crypto](https://www.npmjs.com/package/@interchainjs/crypto) | 349,046 | 11,792 | 2,493 |
| [@interchainjs/encoding](https://www.npmjs.com/package/@interchainjs/encoding) | 348,746 | 11,558 | 2,532 |
| [@interchainjs/cosmos](https://www.npmjs.com/package/@interchainjs/cosmos) | 345,409 | 14,555 | 3,129 |
| [@interchainjs/cosmos-types](https://www.npmjs.com/package/@interchainjs/cosmos-types) | 344,586 | 13,221 | 3,205 |
| [@interchainjs/pubkey](https://www.npmjs.com/package/@interchainjs/pubkey) | 308,385 | 12,140 | 2,703 |
| [@interchainjs/amino](https://www.npmjs.com/package/@interchainjs/amino) | 308,273 | 11,849 | 2,633 |
| [interchainjs](https://www.npmjs.com/package/interchainjs) | 229,431 | 7,980 | 2,624 |
| [@interchainjs/ethereum](https://www.npmjs.com/package/@interchainjs/ethereum) | 98,561 | 9,316 | 1,793 |
| [injectivejs](https://www.npmjs.com/package/injectivejs) | 25,463 | 1,587 | 244 |
| [@interchainjs/injective](https://www.npmjs.com/package/@interchainjs/injective) | 23,311 | 1,845 | 201 |
| [@interchainjs/solana](https://www.npmjs.com/package/@interchainjs/solana) | 19,007 | 2,433 | 776 |
| [@interchainjs/react](https://www.npmjs.com/package/@interchainjs/react) | 15,206 | 1,385 | 305 |
| [injective-react](https://www.npmjs.com/package/injective-react) | 14,008 | 1,534 | 308 |
| [injective-vue](https://www.npmjs.com/package/injective-vue) | 12,444 | 1,243 | 192 |
| [@interchainjs/vue](https://www.npmjs.com/package/@interchainjs/vue) | 12,337 | 1,599 | 203 |
| [interchain-rpc](https://www.npmjs.com/package/interchain-rpc) | 8,563 | 310 | 54 |
| [interchain46](https://www.npmjs.com/package/interchain46) | 2,858 | 213 | 27 |
| [interchain-react](https://www.npmjs.com/package/interchain-react) | 2,016 | 236 | 35 |
| [@interchainjs/ethermint](https://www.npmjs.com/package/@interchainjs/ethermint) | 1,873 | 135 | 14 |
| [interchain-vue](https://www.npmjs.com/package/interchain-vue) | 1,500 | 184 | 20 |
| [interchain-registry](https://www.npmjs.com/package/interchain-registry) | 1,422 | 597 | 32 |
| [interchain-lcd](https://www.npmjs.com/package/interchain-lcd) | 1,179 | 97 | 21 |
| [interchain-connect](https://www.npmjs.com/package/interchain-connect) | 1,080 | 54 | 11 |
| *21 packages hidden (< 1,000 downloads)* | | | |

### hyperwebjs

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 76,022 | 6,541 | 1,717 |
| [@hyperweb/telescope](https://www.npmjs.com/package/@hyperweb/telescope) | 58,418 | 4,562 | 755 |
| [hyperwebjs](https://www.npmjs.com/package/hyperwebjs) | 5,953 | 435 | 163 |
| [@hyperweb/build](https://www.npmjs.com/package/@hyperweb/build) | 3,759 | 294 | 136 |
| [@hyperweb/mcp-server](https://www.npmjs.com/package/@hyperweb/mcp-server) | 1,828 | 299 | 147 |
| [create-hyperweb-app](https://www.npmjs.com/package/create-hyperweb-app) | 1,645 | 150 | 34 |
| [@hyperweb/parse](https://www.npmjs.com/package/@hyperweb/parse) | 1,525 | 215 | 110 |
| *5 packages hidden (< 1,000 downloads)* | | | |

### interchain-kit

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 263,719 | 16,693 | 3,413 |
| [@interchain-kit/core](https://www.npmjs.com/package/@interchain-kit/core) | 163,475 | 7,138 | 1,262 |
| [@interchain-kit/react](https://www.npmjs.com/package/@interchain-kit/react) | 58,910 | 4,595 | 1,146 |
| [@interchain-kit/vue](https://www.npmjs.com/package/@interchain-kit/vue) | 21,103 | 2,577 | 444 |
| [interchain-kit](https://www.npmjs.com/package/interchain-kit) | 20,231 | 2,383 | 561 |

### interchain-kit-wallets

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 616,289 | 54,075 | 10,528 |
| [@interchain-kit/keplr-extension](https://www.npmjs.com/package/@interchain-kit/keplr-extension) | 107,517 | 5,507 | 960 |
| [@interchain-kit/leap-extension](https://www.npmjs.com/package/@interchain-kit/leap-extension) | 88,207 | 4,507 | 783 |
| [@interchain-kit/okx-extension](https://www.npmjs.com/package/@interchain-kit/okx-extension) | 69,804 | 3,337 | 790 |
| [@interchain-kit/cosmostation-extension](https://www.npmjs.com/package/@interchain-kit/cosmostation-extension) | 31,246 | 3,048 | 745 |
| [@interchain-kit/store](https://www.npmjs.com/package/@interchain-kit/store) | 27,594 | 2,374 | 553 |
| [@interchain-kit/keplr-mobile](https://www.npmjs.com/package/@interchain-kit/keplr-mobile) | 22,224 | 2,640 | 511 |
| [@interchain-kit/coin98-extension](https://www.npmjs.com/package/@interchain-kit/coin98-extension) | 21,093 | 2,730 | 608 |
| [@interchain-kit/leap-mobile](https://www.npmjs.com/package/@interchain-kit/leap-mobile) | 20,809 | 2,395 | 504 |
| [@interchain-kit/cosmos-extension-metamask](https://www.npmjs.com/package/@interchain-kit/cosmos-extension-metamask) | 20,347 | 2,182 | 427 |
| [@interchain-kit/ledger](https://www.npmjs.com/package/@interchain-kit/ledger) | 19,807 | 2,222 | 442 |
| [@interchain-kit/mock-wallet](https://www.npmjs.com/package/@interchain-kit/mock-wallet) | 17,847 | 2,295 | 457 |
| [@interchain-kit/leap-cosmos-extension-metamask](https://www.npmjs.com/package/@interchain-kit/leap-cosmos-extension-metamask) | 17,400 | 1,896 | 292 |
| [@interchain-kit/frontier-extension](https://www.npmjs.com/package/@interchain-kit/frontier-extension) | 17,271 | 2,034 | 344 |
| [@interchain-kit/galaxy-station-extension](https://www.npmjs.com/package/@interchain-kit/galaxy-station-extension) | 17,211 | 2,159 | 471 |
| [@interchain-kit/station-extension](https://www.npmjs.com/package/@interchain-kit/station-extension) | 17,136 | 2,109 | 388 |
| [@interchain-kit/trust-extension](https://www.npmjs.com/package/@interchain-kit/trust-extension) | 15,674 | 2,076 | 350 |
| [@interchain-kit/xdefi-extension](https://www.npmjs.com/package/@interchain-kit/xdefi-extension) | 13,614 | 1,433 | 285 |
| [@interchain-kit/metamask-extension](https://www.npmjs.com/package/@interchain-kit/metamask-extension) | 11,460 | 1,353 | 286 |
| [@interchain-kit/compass-extension](https://www.npmjs.com/package/@interchain-kit/compass-extension) | 11,289 | 1,449 | 211 |
| [@interchain-kit/fin-extension](https://www.npmjs.com/package/@interchain-kit/fin-extension) | 9,881 | 1,205 | 264 |
| [@interchain-kit/exodus-extension](https://www.npmjs.com/package/@interchain-kit/exodus-extension) | 9,556 | 1,275 | 264 |
| [@interchain-kit/ninji-extension](https://www.npmjs.com/package/@interchain-kit/ninji-extension) | 8,365 | 1,130 | 238 |
| [@interchain-kit/shell-extension](https://www.npmjs.com/package/@interchain-kit/shell-extension) | 7,570 | 963 | 116 |
| [@interchain-kit/phantom-extension](https://www.npmjs.com/package/@interchain-kit/phantom-extension) | 4,068 | 501 | 71 |
| [@interchain-kit/backpack-extension](https://www.npmjs.com/package/@interchain-kit/backpack-extension) | 3,032 | 414 | 53 |
| [@interchain-kit/solflare-extension](https://www.npmjs.com/package/@interchain-kit/solflare-extension) | 2,738 | 391 | 59 |
| [@interchain-kit/vultisig-extension](https://www.npmjs.com/package/@interchain-kit/vultisig-extension) | 2,676 | 304 | 34 |
| *1 package hidden (< 1,000 downloads)* | | | |

### interchain-ui

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 659,913 | 31,330 | 7,409 |
| [@interchain-ui/react](https://www.npmjs.com/package/@interchain-ui/react) | 616,930 | 27,093 | 6,610 |
| [@interchain-ui/vue](https://www.npmjs.com/package/@interchain-ui/vue) | 25,878 | 2,857 | 521 |
| [@interchain-ui/react-no-ssr](https://www.npmjs.com/package/@interchain-ui/react-no-ssr) | 14,364 | 1,070 | 205 |
| [@interweb-ui/cli](https://www.npmjs.com/package/@interweb-ui/cli) | 1,348 | 147 | 36 |
| [@interweb-ui/compiler](https://www.npmjs.com/package/@interweb-ui/compiler) | 1,015 | 125 | 25 |
| *1 package hidden (< 1,000 downloads)* | | | |

### osmosis

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 994,448 | 25,519 | 6,501 |
| [osmojs](https://www.npmjs.com/package/osmojs) | 844,082 | 20,973 | 5,437 |
| [osmo-query](https://www.npmjs.com/package/osmo-query) | 66,336 | 2,313 | 607 |
| [@osmonauts/math](https://www.npmjs.com/package/@osmonauts/math) | 44,331 | 815 | 204 |
| [@osmosis-labs/math](https://www.npmjs.com/package/@osmosis-labs/math) | 15,227 | 309 | 44 |
| [@osmosis-labs/pools](https://www.npmjs.com/package/@osmosis-labs/pools) | 8,904 | 278 | 49 |
| [@osmosis-labs/stores](https://www.npmjs.com/package/@osmosis-labs/stores) | 5,483 | 289 | 47 |
| [@osmosis-labs/proto-codecs](https://www.npmjs.com/package/@osmosis-labs/proto-codecs) | 5,130 | 91 | 15 |
| [osmojs-rc](https://www.npmjs.com/package/osmojs-rc) | 1,771 | 134 | 20 |
| *6 packages hidden (< 1,000 downloads)* | | | |

### starship

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 179,891 | 9,941 | 1,547 |
| [@starship-ci/client](https://www.npmjs.com/package/@starship-ci/client) | 57,449 | 3,260 | 544 |
| [@starship-ci/cli](https://www.npmjs.com/package/@starship-ci/cli) | 55,425 | 3,181 | 493 |
| [starshipjs](https://www.npmjs.com/package/starshipjs) | 53,711 | 2,548 | 418 |
| [@starship-ci/types](https://www.npmjs.com/package/@starship-ci/types) | 11,880 | 816 | 62 |
| [@starship-ci/generator](https://www.npmjs.com/package/@starship-ci/generator) | 1,426 | 136 | 30 |

### cosmology

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 627,913 | 28,775 | 6,611 |
| [interchain](https://www.npmjs.com/package/interchain) | 108,868 | 2,051 | 395 |
| [@cosmology/core](https://www.npmjs.com/package/@cosmology/core) | 64,331 | 3,052 | 734 |
| [cosmjs-utils](https://www.npmjs.com/package/cosmjs-utils) | 56,916 | 1,097 | 212 |
| [@cosmology/cli](https://www.npmjs.com/package/@cosmology/cli) | 49,046 | 2,212 | 561 |
| [cosmology](https://www.npmjs.com/package/cosmology) | 48,124 | 3,467 | 611 |
| [@cosmology-ui/react](https://www.npmjs.com/package/@cosmology-ui/react) | 35,421 | 1,120 | 342 |
| [@cosmology-ui/utils](https://www.npmjs.com/package/@cosmology-ui/utils) | 27,772 | 720 | 211 |
| [interchain-query](https://www.npmjs.com/package/interchain-query) | 25,379 | 1,138 | 254 |
| [thorchain](https://www.npmjs.com/package/thorchain) | 16,707 | 258 | 29 |
| [@cosmonauts/osmosis](https://www.npmjs.com/package/@cosmonauts/osmosis) | 11,234 | 945 | 182 |
| [@cosmonauts/telescope](https://www.npmjs.com/package/@cosmonauts/telescope) | 10,384 | 746 | 149 |
| [@osmonauts/osmosis](https://www.npmjs.com/package/@osmonauts/osmosis) | 7,921 | 574 | 85 |
| [@osmonauts/babel](https://www.npmjs.com/package/@osmonauts/babel) | 7,047 | 466 | 80 |
| [create-cosmwasm-app](https://www.npmjs.com/package/create-cosmwasm-app) | 7,010 | 643 | 117 |
| [@cosmology/cosmos-registry](https://www.npmjs.com/package/@cosmology/cosmos-registry) | 6,552 | 294 | 46 |
| [@pyramation/crypto-keys](https://www.npmjs.com/package/@pyramation/crypto-keys) | 6,109 | 186 | 42 |
| [@pyramation/crypto-coins](https://www.npmjs.com/package/@pyramation/crypto-coins) | 5,197 | 120 | 33 |
| [@pyramation/crypto-networks](https://www.npmjs.com/package/@pyramation/crypto-networks) | 4,766 | 93 | 28 |
| [stargaze-zone](https://www.npmjs.com/package/stargaze-zone) | 4,764 | 259 | 37 |
| [cosmscript](https://www.npmjs.com/package/cosmscript) | 3,868 | 265 | 24 |
| [@osmonauts/ast-gen](https://www.npmjs.com/package/@osmonauts/ast-gen) | 3,784 | 151 | 24 |
| [@cosmology-ui/connect-modal](https://www.npmjs.com/package/@cosmology-ui/connect-modal) | 3,638 | 248 | 117 |
| [@cosmology-ui/chain-dropdown](https://www.npmjs.com/package/@cosmology-ui/chain-dropdown) | 3,626 | 250 | 129 |
| [@cosmology-ui/theme](https://www.npmjs.com/package/@cosmology-ui/theme) | 3,601 | 256 | 135 |
| [dydx](https://www.npmjs.com/package/dydx) | 3,598 | 45 | 19 |
| [@cosmology-ui/buttons](https://www.npmjs.com/package/@cosmology-ui/buttons) | 3,593 | 244 | 124 |
| [@cosmology-ui/copy-address-button](https://www.npmjs.com/package/@cosmology-ui/copy-address-button) | 3,583 | 239 | 113 |
| [@pyramation/crypto-cli](https://www.npmjs.com/package/@pyramation/crypto-cli) | 3,540 | 283 | 41 |
| [@cosmology-ui/base](https://www.npmjs.com/package/@cosmology-ui/base) | 3,505 | 226 | 114 |
| [@cosmology-ui/animation](https://www.npmjs.com/package/@cosmology-ui/animation) | 3,503 | 256 | 138 |
| [@cosmology-ui/swap](https://www.npmjs.com/package/@cosmology-ui/swap) | 3,218 | 218 | 116 |
| [badkidsjs](https://www.npmjs.com/package/badkidsjs) | 2,888 | 313 | 65 |
| [@cosmonauts/ast-gen](https://www.npmjs.com/package/@cosmonauts/ast-gen) | 2,742 | 162 | 36 |
| [@cosmonauts/protobuf](https://www.npmjs.com/package/@cosmonauts/protobuf) | 2,666 | 225 | 35 |
| [@cosmology/react](https://www.npmjs.com/package/@cosmology/react) | 2,301 | 152 | 29 |
| [dexmos](https://www.npmjs.com/package/dexmos) | 2,209 | 198 | 45 |
| [@uni-sign/cosmos-msgs](https://www.npmjs.com/package/@uni-sign/cosmos-msgs) | 2,100 | 170 | 37 |
| [@cosmology/protobufs](https://www.npmjs.com/package/@cosmology/protobufs) | 2,081 | 131 | 15 |
| [@pyramation/cosmos-registry](https://www.npmjs.com/package/@pyramation/cosmos-registry) | 2,066 | 150 | 23 |
| [@cosmology/ts-codegen-types](https://www.npmjs.com/package/@cosmology/ts-codegen-types) | 1,840 | 118 | 37 |
| [@uni-sign/types](https://www.npmjs.com/package/@uni-sign/types) | 1,793 | 172 | 50 |
| [@uni-sign/cosmos-query](https://www.npmjs.com/package/@uni-sign/cosmos-query) | 1,788 | 147 | 40 |
| [chain-registry-utils](https://www.npmjs.com/package/chain-registry-utils) | 1,787 | 134 | 21 |
| [@cosmology/cosmjs](https://www.npmjs.com/package/@cosmology/cosmjs) | 1,759 | 154 | 32 |
| [@uni-sign/cosmos](https://www.npmjs.com/package/@uni-sign/cosmos) | 1,759 | 133 | 27 |
| [cosmoscript](https://www.npmjs.com/package/cosmoscript) | 1,663 | 116 | 16 |
| [@uni-sign/utils](https://www.npmjs.com/package/@uni-sign/utils) | 1,654 | 135 | 25 |
| [mesh-security](https://www.npmjs.com/package/mesh-security) | 1,621 | 134 | 21 |
| [@cosmonauts/cosmos](https://www.npmjs.com/package/@cosmonauts/cosmos) | 1,572 | 128 | 29 |
| [teslapi](https://www.npmjs.com/package/teslapi) | 1,507 | 89 | 14 |
| [teritorijs](https://www.npmjs.com/package/teritorijs) | 1,454 | 91 | 15 |
| [teritori](https://www.npmjs.com/package/teritori) | 1,339 | 133 | 22 |
| [@uni-sign/auth](https://www.npmjs.com/package/@uni-sign/auth) | 1,302 | 138 | 34 |
| [@uni-sign/ethereum](https://www.npmjs.com/package/@uni-sign/ethereum) | 1,265 | 140 | 31 |
| [@cosmonauts/cosmos-msgs](https://www.npmjs.com/package/@cosmonauts/cosmos-msgs) | 1,244 | 100 | 26 |
| [cpbf](https://www.npmjs.com/package/cpbf) | 1,239 | 103 | 19 |
| [@pyramation/osmojs](https://www.npmjs.com/package/@pyramation/osmojs) | 1,193 | 32 | 7 |
| [connect-interchain](https://www.npmjs.com/package/connect-interchain) | 1,166 | 121 | 17 |
| [@cosmonauts/cosmjs](https://www.npmjs.com/package/@cosmonauts/cosmjs) | 1,158 | 118 | 25 |
| [terrascope](https://www.npmjs.com/package/terrascope) | 1,121 | 125 | 24 |
| [@cosmonauts/auth](https://www.npmjs.com/package/@cosmonauts/auth) | 1,099 | 117 | 29 |
| [daodao](https://www.npmjs.com/package/daodao) | 1,091 | 107 | 26 |
| [@pyramation/cosmonautsjs](https://www.npmjs.com/package/@pyramation/cosmonautsjs) | 1,071 | 116 | 21 |
| [cosmos-connect](https://www.npmjs.com/package/cosmos-connect) | 1,066 | 47 | 7 |
| [juno-rpc](https://www.npmjs.com/package/juno-rpc) | 1,026 | 86 | 16 |
| [@pyramation/osmosis-protobufs](https://www.npmjs.com/package/@pyramation/osmosis-protobufs) | 1,006 | 71 | 8 |
| [@uni-sign/injective](https://www.npmjs.com/package/@uni-sign/injective) | 1,003 | 94 | 19 |
| *42 packages hidden (< 1,000 downloads)* | | | |

### stride

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 40,297 | 820 | 197 |
| [stridejs](https://www.npmjs.com/package/stridejs) | 40,297 | 820 | 197 |

### juno

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 51,081 | 1,703 | 452 |
| [juno-network](https://www.npmjs.com/package/juno-network) | 41,283 | 1,138 | 323 |
| [@juno-network/assets](https://www.npmjs.com/package/@juno-network/assets) | 9,798 | 565 | 129 |

### stargaze

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 39,520 | 2,293 | 950 |
| [stargazejs](https://www.npmjs.com/package/stargazejs) | 24,566 | 795 | 327 |
| [@stargaze-zone/contracts](https://www.npmjs.com/package/@stargaze-zone/contracts) | 5,897 | 697 | 279 |
| [@stargaze-zone/chain](https://www.npmjs.com/package/@stargaze-zone/chain) | 5,379 | 516 | 215 |
| [stargaze-query](https://www.npmjs.com/package/stargaze-query) | 3,218 | 255 | 124 |
| *1 package hidden (< 1,000 downloads)* | | | |

### dydx

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 4,794,993 | 218,160 | 17,533 |
| [@dydxprotocol/v4-client-js](https://www.npmjs.com/package/@dydxprotocol/v4-client-js) | 4,794,993 | 218,160 | 17,533 |

### chain

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 16,122 | 1,058 | 182 |
| [@juno-network/swap](https://www.npmjs.com/package/@juno-network/swap) | 5,592 | 370 | 61 |
| [akashjs](https://www.npmjs.com/package/akashjs) | 4,364 | 100 | 27 |
| [autosmosis](https://www.npmjs.com/package/autosmosis) | 1,923 | 158 | 11 |
| [kavajs](https://www.npmjs.com/package/kavajs) | 1,294 | 86 | 16 |
| [eve-network](https://www.npmjs.com/package/eve-network) | 1,210 | 127 | 23 |
| *3 packages hidden (< 1,000 downloads)* | | | |

### create-cosmos-app

| Name | Total | Monthly | Weekly |
| ------- | ------ | ------- | ----- |
| _Total_ | 24,086 | 1,356 | 224 |
| [create-cosmos-app](https://www.npmjs.com/package/create-cosmos-app) | 20,512 | 1,091 | 174 |
| [create-interchain-app](https://www.npmjs.com/package/create-interchain-app) | 3,574 | 265 | 50 |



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


<!-- README.md automatically generated on 2026-12-28T23:24:16.294Z from lib-count repository with latest download stats -->
