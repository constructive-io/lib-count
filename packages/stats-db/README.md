# stats-db

Database utilities for tracking npm package download statistics and GitHub repository metrics.

## Table of Contents

- [Database Schema Management](#database-schema-management)
  - [Prerequisites](#prerequisites)
  - [Start PostgreSQL (Docker)](#start-postgresql-docker)
  - [Set Environment Variables](#set-environment-variables)
  - [Bootstrap Database Users](#bootstrap-database-users)
  - [Deploy the Database Module](#deploy-the-database-module)
  - [Load the data from before!](#load-the-data-from-before)
- [Running Commands](#running-commands)
  - [Command Options](#command-options)
  - [Understanding Fetch Modes](#understanding-fetch-modes)
- [Managing Package Categories](#managing-package-categories)
  - [Category Configuration File](#category-configuration-file)
  - [Listing Uncategorized Packages](#listing-uncategorized-packages)
  - [Syncing Categories to Database](#syncing-categories-to-database)
  - [Workflow for Categorizing Packages](#workflow-for-categorizing-packages)
- [Initial Setup Order](#initial-setup-order)

---

## Database Schema Management

### Prerequisites

Before deploying the database, ensure you have the required tools installed:

- **Node.js 20+** - Required for pgpm
- **PostgreSQL** - Running locally or via Docker
- **pgpm** - PostgreSQL Package Manager

Install pgpm globally:

```bash
npm install -g pgpm
```

### Start PostgreSQL (Docker)

If using Docker, start PostgreSQL with pgpm:

```bash
pgpm docker start
```

### Set Environment Variables

Configure your PostgreSQL connection using pgpm:

```bash
eval "$(pgpm env)"
```

This automatically sets:
- `PGHOST=localhost`
- `PGPORT=5432`
- `PGUSER=postgres`
- `PGPASSWORD=password`
- `PGDATABASE=postgres`

> **Tip:** Add `eval "$(pgpm env)"` to your shell config (`~/.bashrc`, `~/.zshrc`, etc.) to automatically set these variables in new terminal sessions.

Alternatively, set them manually:

```bash
export PGHOST=localhost
export PGPORT=5432
export PGUSER=postgres
export PGPASSWORD=password
export PGDATABASE=postgres
```

### Bootstrap Database Users

Create database users for testing and development (run once):

```bash
pgpm admin-users bootstrap --yes
```

This creates `anonymous`, `authenticated`, and `administrator` roles.

### Deploy the Database Module

Deploy the stats-db module to create the database schemas (npm and github):

```bash
# Create the database and deploy the module
pgpm deploy --database stats_dev --createdb --yes

# Or deploy to an existing database
pgpm deploy --database stats_dev --yes
```

### Load the data from before!
(TODO BUG) - don't do this yet! 
```sh
pgpm deploy --database stats_dev --yes --package data-loaded
> TopMemoryContext: 8192 total in 1 blocks; 8056 free (0 chunks); 136 used
  pg_query: 884998208 total in 101 blocks; 6426712 free (6 chunks); 878571496 used
  ErrorContext: 8192 total in 1 blocks; 8056 free (0 chunks); 136 used
```

Instead, do this:

```sh
cd packages/stats-db-loaded
psql stats_dev < deploy/data.sql
```

Now export `DATABASE_URL`:

```sh
export DATABASE_URL=postgres://postgres:password@localhost:5432/stats_dev
```

## Running Commands

- **Fetch Packages**: Fetch package data from npm.

  ```sh
  pnpm npm:fetch:packages
  ```

- **Fetch Downloads**: Fetch download statistics.

  **Default (50 concurrent, 200ms delay):**
  ```sh
  pnpm npm:fetch:downloads
  ```

  **Conservative (avoid 429 errors):**

  This is what `update_stats.sh` uses. In Oct 2026 npm blocked `--delay 1500` after
  about 20 packages, while `--delay 3000` fetched 931 packages with no 429s.

  ```sh
  pnpm npm:fetch:downloads -- --concurrent 1 --delay 3000
  # Or using short flags: -c 1 -d 3000
  ```

  **Aggressive (if rate limits improve):**
  ```sh
  pnpm npm:fetch:downloads -- --concurrent 100 --delay 100
  ```

  **Backfill mode (scan for gaps in historical data):**
  ```sh
  pnpm npm:fetch:downloads -- --backfill --concurrent 1 --delay 3000
  # Or using short flag: -b
  ```

### Command Options

| Option | Short | Description |
|--------|-------|-------------|
| `--concurrent` | `-c` | Number of concurrent package downloads (default: 50) |
| `--delay` | `-d` | Delay between requests in milliseconds (default: 200) |
| `--chunk-size` | `-s` | Number of days per chunk (default: 30) |
| `--backfill` | `-b` | Force scan ALL active packages for gaps |
| `--recheck-zeros` | | Ask npm again for every stored `0`, whatever its age (scans all active packages) |

### Understanding Fetch Modes

**Normal mode** (default): Only processes packages where `last_fetched_date < TODAY`. For each one it fetches any missing days **plus the last 30 days**, up to yesterday (UTC).

Why the last 30 days are always re-fetched: npm publishes a day's counts some time after the day ends and reports `0` until then, and it occasionally has outages that it backfills later. Re-fetching the trailing window corrects those days on the next run at no extra cost, since each run already requests the newest days in one call. A stored count is never overwritten with `0`.

Stored zeros are re-checked too. On a day npm is partly down it answers `0` for some packages and real counts for others; the day looks published, so the `0` is stored, and npm fills in the real count later. Every run therefore asks again for zeros from the last 120 days that are out of line (the package's median over the week either side is 10 a day or more). In December 2026 a sweep of all stored zeros found 9,161 such days, worth 2.98 million downloads, going back to October 2025.

**Recheck-zeros mode** (`--recheck-zeros`): asks npm again for every stored `0` of every active package, whatever its age. It is a slow deep clean (about 3,000 requests), worth running a few times a year:

```sh
pnpm npm:fetch:downloads -- --recheck-zeros --chunk-size 365 --concurrent 1 --delay 3000
```

**Backfill mode** (`--backfill`): Scans ALL active packages regardless of `last_fetched_date`. For each package, it:
1. Retrieves all existing download dates from the database
2. Compares against the expected date range (creation date → today)
3. Identifies and fetches only the missing dates (gaps)
4. Updates `last_fetched_date` after successful completion

Use backfill mode when:
- You suspect there are gaps in historical data
- A previous fetch was interrupted by rate limiting (429 errors)
- You want to verify data completeness for all packages


### Dates and the one-day offset fix

Download dates are stored as npm's UTC days. Before September 2026 they were stored one day early: dates were sent to Postgres as JS `Date`s, which node-postgres serializes in local time, so npm's `2026-08-02` became `2026-08-01`. To repair a database, including one loaded from an older dump, run:

```sh
pnpm npm:fix:date-offset -- --dry-run   # compare against npm, change nothing
pnpm npm:fix:date-offset                # shift every row forward one day if needed
```

The task checks the stored counts against npm before it changes anything. If the dates already match, it does nothing. If they match neither npm's days nor npm's days shifted by one, it refuses. That makes it safe to run repeatedly, and `update_stats.sh` runs it on every refresh.

- **Generate Report**: Generate a report based on the fetched data.

  ```sh
  pnpm npm:report
  ```

- **Generate Badges**: Generate badges for npm packages.

  ```sh
  pnpm npm:badges
  ```

- **Generate README**: Generate README files for npm packages.

  ```sh
  pnpm npm:readme
  ```

- **Database Dump**: Create a dump of the current database state.

  ```sh
  pnpm db:dump
  ```

## Managing Package Categories

Packages are organized into categories for reporting and statistics. The category definitions live in `src/config/categories.ts`.

### Category Configuration File

The `src/config/categories.ts` file contains:

- **`packages`**: An object mapping category names to arrays of package names
- **`blacklistConfig`**: Namespaces and packages to exclude from tracking

```typescript
// Example structure
export const packages: Packages = {
  "cosmos-kit": [
    "cosmos-kit",
    "@cosmos-kit/core",
    "@cosmos-kit/react",
    // ...
  ],
  telescope: [
    "@cosmology/telescope",
    "@osmonauts/telescope",
    // ...
  ],
  // ... more categories
};
```

### Listing Uncategorized Packages

Packages that aren't assigned to a specific category end up in "misc". To see what needs categorization:

```sh
pnpm npm:categories:list-misc
```

This outputs:
- A table of uncategorized packages sorted by download count
- A copyable list format for adding to the config file

### Syncing Categories to Database

After editing `src/config/categories.ts`, sync the changes to the database:

```sh
pnpm npm:categories:sync
```

This will:
1. Create any new categories that don't exist in the database
2. Clear all existing package-category associations
3. Re-apply categories based on the config file
4. Assign any remaining packages to "misc"
5. Apply the blacklist (deactivate blacklisted packages)

### Workflow for Categorizing Packages

1. **List uncategorized packages:**
   ```sh
   pnpm npm:categories:list-misc
   ```

2. **Edit the config file** (`src/config/categories.ts`):
   - Add packages to existing categories, or
   - Create new categories as needed

3. **Sync to database:**
   ```sh
   pnpm npm:categories:sync
   ```

4. **Regenerate reports** to reflect the changes:
   ```sh
   pnpm npm:report && pnpm npm:readme
   ```

## Initial Setup Order

To index from scratch, follow these steps in order:

1. Deploy the database module (if not already deployed):

   ```sh
   pgpm deploy --database stats_dev --createdb --yes
   ```

2. Fetch and index the data:

   ```sh
   pnpm npm:fetch:packages && pnpm npm:fetch:downloads
   ```

3. Run reports/badges generation scripts:

   ```sh
   pnpm npm:report && pnpm npm:badges && pnpm npm:readme
   ```