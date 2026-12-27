/**
 * Standalone/static DocStore: seeds a built-in starter deck so opening the editor directly
 * (local dev, GitHub Pages, Vercel — no popost.ai backend, no `file=` project in IndexedDB)
 * lands on an editable template instead of "Project not found".
 *
 * Persistence still uses the normal browser IndexedDB workspace, so edits, undo history,
 * "reset to initial layout" and saves work exactly as in browser mode. If IndexedDB is
 * unavailable (private mode / restricted file:// origin), the store degrades to an in-memory
 * session with the same template so the canvas remains usable.
 */
import type { DocStore, InitialDoc, LoadedDoc } from '../contracts';
import { ConflictError } from '../contracts';
import { DEFAULT_DECK_HTML, DEFAULT_DECK_NAME, DEFAULT_PROJECT_ID } from '../template/default-deck';
import { createBrowserStore, projectIdFromFile } from './browser-store';
import { flushStorage, initStorage, readStored, writeStored } from './browser-storage';
import type { BrowserStoreOptions } from './browser-store';

interface ProjectRecord {
  id: string;
  name?: string;
}

interface InitialRecord {
  content: string;
  source: string;
  createdAt: string;
}

export function createStandaloneStore(file: string | null = null, name: string | null = null, options: BrowserStoreOptions = {}): DocStore {
  const id = file ? projectIdFromFile(file) : DEFAULT_PROJECT_ID;
  const path = `${id}.html`;
  const displayName = name || DEFAULT_DECK_NAME;
  const base = createBrowserStore({ file: path, name: displayName }, options);

  /** Seed the workspace records only when absent; never overwrite a user's existing saved deck. */
  async function seed(): Promise<void> {
    await initStorage();
    const state = readStored<{ projects: ProjectRecord[] }>('state', { projects: [] });
    const decks = readStored<Record<string, string>>('decks', {});
    const initial = readStored<Record<string, InitialRecord>>('initial-decks', {});
    let changed = false;
    if (!state.projects.some((p) => p.id === id)) {
      state.projects.push({ id, name: displayName });
      changed = true;
    }
    if (!decks[id]) {
      decks[id] = DEFAULT_DECK_HTML;
      changed = true;
    }
    if (!initial[id]) {
      initial[id] = { content: DEFAULT_DECK_HTML, source: 'create', createdAt: new Date().toISOString() };
      changed = true;
    }
    if (changed) {
      writeStored('state', state);
      writeStored('decks', decks);
      writeStored('initial-decks', initial);
      await flushStorage();
    }
  }

  let memoryContent = DEFAULT_DECK_HTML;
  let memoryRev = '1';
  const fallbackDoc = (): LoadedDoc => ({ content: memoryContent, rev: memoryRev, name: displayName, path });

  return {
    get mode() {
      return base.mode;
    },
    get cloud() {
      return base.cloud;
    },
    async load(): Promise<LoadedDoc> {
      try {
        await seed();
        const doc = await base.load();
        memoryContent = doc.content;
        memoryRev = doc.rev;
        return doc;
      } catch (error) {
        if (error instanceof ConflictError) throw error;
        return fallbackDoc();
      }
    },
    async save(content: string, opts: { rev: string; force?: boolean }): Promise<{ rev: string }> {
      try {
        await seed();
        const result = await base.save(content, opts);
        memoryContent = content;
        memoryRev = result.rev;
        return result;
      } catch (error) {
        if (error instanceof ConflictError) throw error;
        memoryContent = content;
        memoryRev = opts.rev || '1';
        return { rev: memoryRev };
      }
    },
    async initial(): Promise<InitialDoc> {
      try {
        await seed();
        return await base.initial();
      } catch (error) {
        if (error instanceof ConflictError) throw error;
        return { content: DEFAULT_DECK_HTML, available: true, reliable: true, source: 'create', createdAt: '' };
      }
    },
    preview: (html, nonce) => base.preview(html, nonce),
    fontPalette: () => base.fontPalette(),
    fontCSS: (roleIds, ctx) => base.fontCSS(roleIds, ctx),
    downloadAll: (content, ctx) => base.downloadAll(content, ctx),
    uploadImage: base.uploadImage ? (file, ctx) => base.uploadImage!(file, ctx) : undefined,
  };
}
