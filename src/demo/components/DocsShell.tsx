import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { useLocation, NavLink } from 'react-router-dom';
import { DOC_NAV, isWidePath } from '../nav/config';
import { ModeSwitcher } from './ModeSwitcher';
import { Text } from '../../primitives/Text';
import { cn } from '../../lib/cn';

function groupContainsPath(groupId: string, pathname: string): boolean {
  const group = DOC_NAV.find((g) => g.id === groupId);
  if (!group) return false;
  return group.items.some((item) =>
    item.path === '/' ? pathname === '/' : pathname.startsWith(item.path),
  );
}

export function DocsShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const wide = isWidePath(pathname);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(DOC_NAV.map((group) => [group.id, true])),
  );

  useEffect(() => {
    setOpenGroups((prev) => {
      const next = { ...prev };
      for (const group of DOC_NAV) {
        if (groupContainsPath(group.id, pathname)) next[group.id] = true;
      }
      return next;
    });
  }, [pathname]);

  return (
    <div className={cn('ws-docs', wide && 'ws-docs--wide')}>
      <aside className="ws-docs__sidebar" aria-label="Design system navigation">
        <div className="ws-docs__brand">
          <Text variant="meta" tone="muted">
            worksurface-ui · v0.1
          </Text>
          <p className="ws-docs__product">Worksurface UI</p>
          <Text variant="body" tone="muted" className="ws-docs__tagline">
            A React system for dense operational interfaces, demonstrated through Relay Operations.
          </Text>
        </div>

        <nav className="ws-docs__nav">
          {DOC_NAV.map((group) => {
            const open = openGroups[group.id] ?? true;
            return (
              <div key={group.id} className="ws-docs__group">
                <button
                  type="button"
                  className="ws-docs__group-toggle"
                  aria-expanded={open}
                  onClick={() =>
                    setOpenGroups((prev) => ({ ...prev, [group.id]: !prev[group.id] }))
                  }
                >
                  <span>{group.label}</span>
                  <span aria-hidden="true">{open ? '–' : '+'}</span>
                </button>
                {open ? (
                  <ul className="ws-docs__list">
                    {group.items.map((item) => (
                      <li key={item.path}>
                        <NavLink
                          to={item.path}
                          end={item.path === '/'}
                          className={({ isActive }) =>
                            cn('ws-docs__link', isActive && 'ws-docs__link--active')
                          }
                        >
                          {item.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </nav>
      </aside>

      <div className="ws-docs__main">
        <header className="ws-docs__topbar">
          <ModeSwitcher />
        </header>
        <div className={cn('ws-docs__content', wide ? 'ws-docs__content--wide' : 'ws-docs__content--narrow')}>
          {children}
        </div>
      </div>
    </div>
  );
}
