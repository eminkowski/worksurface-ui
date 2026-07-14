import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { DOC_NAV } from './config';

const here = dirname(fileURLToPath(import.meta.url));

describe('docs navigation', () => {
  it('every nav path has a matching route in App.tsx', () => {
    const appSource = readFileSync(resolve(here, '../App.tsx'), 'utf8');
    const navPaths = DOC_NAV.flatMap((group) => group.items.map((item) => item.path));

    for (const path of navPaths) {
      expect(appSource).toContain(`path="${path}"`);
    }
  });

  it('keeps unique nav paths', () => {
    const paths = DOC_NAV.flatMap((group) => group.items.map((item) => item.path));
    expect(new Set(paths).size).toBe(paths.length);
  });
});
