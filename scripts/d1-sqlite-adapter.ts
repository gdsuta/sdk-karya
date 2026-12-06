import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Lightweight Cloudflare D1Database adapter backed by Node's built-in node:sqlite.
 * Used for automated E2E verification and local preview on hosts where workerd.exe
 * is restricted by Windows Application Control.
 */
export function createLocalD1(dbPath: string): { db: D1Database; sqlite: DatabaseSync } {
  const dir = path.dirname(dbPath);
  if (dbPath !== ':memory:' && !fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const sqlite = new DatabaseSync(dbPath);
  sqlite.exec('PRAGMA foreign_keys = ON;');

  function makePrepared(query: string, boundParams: unknown[] = []) {
    const stmt: Record<string, unknown> = {
      bind(...values: unknown[]) {
        return makePrepared(query, values);
      },
      async first<T = Record<string, unknown>>(colName?: string): Promise<T | null> {
        const prepared = sqlite.prepare(query);
        const row = prepared.get(...(boundParams as (string | number | null | Uint8Array)[])) as
          | Record<string, unknown>
          | undefined;
        if (!row) return null;
        if (colName) return (row[colName] as T) ?? null;
        return row as T;
      },
      async all<T = Record<string, unknown>>() {
        const prepared = sqlite.prepare(query);
        const rows = prepared.all(...(boundParams as (string | number | null | Uint8Array)[])) as T[];
        return {
          results: rows,
          success: true,
          meta: {
            duration: 0,
            changes: 0,
            last_row_id: 0,
            changed_db: false,
            size_after: 0,
            rows_read: rows.length,
            rows_written: 0,
          },
        };
      },
      async run() {
        const prepared = sqlite.prepare(query);
        const info = prepared.run(...(boundParams as (string | number | null | Uint8Array)[]));
        return {
          results: [],
          success: true,
          meta: {
            duration: 0,
            changes: Number(info.changes || 0),
            last_row_id: Number(info.lastInsertRowid || 0),
            changed_db: Number(info.changes || 0) > 0,
            size_after: 0,
            rows_read: 0,
            rows_written: Number(info.changes || 0),
          },
        };
      },
      async raw() {
        const prepared = sqlite.prepare(query);
        const rows = prepared.all(...(boundParams as (string | number | null | Uint8Array)[])) as Record<
          string,
          unknown
        >[];
        return rows.map((r) => Object.values(r));
      },
    };
    return stmt;
  }

  const db = {
    prepare(query: string) {
      return makePrepared(query);
    },
    async batch(statements: { run: () => Promise<unknown> }[]) {
      const results = [];
      sqlite.exec('BEGIN');
      try {
        for (const s of statements) {
          results.push(await s.run());
        }
        sqlite.exec('COMMIT');
        return results;
      } catch (err) {
        sqlite.exec('ROLLBACK');
        throw err;
      }
    },
    async exec(sql: string) {
      sqlite.exec(sql);
      return { count: 1, duration: 0 };
    },
    async dump() {
      return new ArrayBuffer(0);
    },
  } as unknown as D1Database;

  return { db, sqlite };
}

export function initLocalDatabase(sqlite: DatabaseSync, rootDir: string) {
  const migrationSql = fs.readFileSync(path.join(rootDir, 'migrations', '0001_init.sql'), 'utf-8');
  const seedSql = fs.readFileSync(path.join(rootDir, 'migrations', 'seed.sql'), 'utf-8');
  sqlite.exec(migrationSql);
  sqlite.exec(seedSql);
}
