import { TEMPLATES_GALLERY } from '../templates/gallery';
import { getTheme, toggleTheme } from '../utils/theme';
import { initCardHoverEffects } from '../utils/motion';

export interface BoardRecord {
  id: string;
  name: string;
  workspace: string;
  updatedAt: string;
  shared?: boolean;
  role?: string;
}

export interface DashboardCallbacks {
  onOpenBoard: (roomId: string, templateKey?: string) => void;
  onGoLanding: () => void;
}

const BOARDS_STORAGE_KEY = 'obsidian-studio-boards';
const USER_STORAGE_KEY = 'obsidian-studio-user';
const WORKSPACES = ['Core Studio', 'Architecture Lab', 'Sprint Planning'];

const DASH_ICONS = {
  recent: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  shared: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  activity: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  templates: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
  settings: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  bell: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
  chevronLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
  chevronRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  trash: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>'
};

export class DashboardView {
  private container: HTMLElement;
  private callbacks: DashboardCallbacks;
  private activeTab: 'recent' | 'shared' | 'activity' | 'templates' | 'settings' = 'recent';
  private activeWorkspace = WORKSPACES[0];
  private searchQuery = '';
  private sidebarCollapsed = false;
  private showNotifications = false;
  private boards: BoardRecord[] = [];
  private isLoading = true;
  private cleanupCardHover: (() => void) | null = null;

  constructor(container: HTMLElement, callbacks: DashboardCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.loadBoards();
  }

  private getUserName(): string {
    return localStorage.getItem(USER_STORAGE_KEY) || 'Alice (Client A)';
  }

  private loadLocalBoards(): BoardRecord[] {
    try {
      const raw = localStorage.getItem(BOARDS_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return [
      { id: 'hackathon', name: 'Architecture Board', workspace: 'Core Studio', updatedAt: 'Just now', shared: true, role: 'editor' },
      { id: 'architecture-sprint', name: 'System Architecture DAG', workspace: 'Architecture Lab', updatedAt: '2h ago', shared: true, role: 'editor' },
      { id: 'q4-roadmap', name: 'Q4 Product Roadmap', workspace: 'Sprint Planning', updatedAt: 'Yesterday', shared: false, role: 'owner' }
    ];
  }

  private saveLocalBoards(boards: BoardRecord[]): void {
    localStorage.setItem(BOARDS_STORAGE_KEY, JSON.stringify(boards));
  }

  private async loadBoards(): Promise<void> {
    this.isLoading = true;
    this.render();
    const local = this.loadLocalBoards();

    try {
      const res = await fetch('/api/rooms');
      if (res.ok) {
        const data = await res.json();
        const rawRooms = data?.rooms ?? data ?? {};
        const serverRooms = Array.isArray(rawRooms)
          ? rawRooms
          : Object.entries(rawRooms).map(([id, val]: [string, any]) =>
              typeof val === 'object' && val !== null ? { id, ...val } : { id, name: id }
            );
        const mergedMap = new Map<string, BoardRecord>();
        local.forEach((b) => mergedMap.set(b.id, b));
        serverRooms.forEach((r: any) => {
          const id = r.id || r.room || String(r);
          if (!mergedMap.has(id)) {
            mergedMap.set(id, {
              id,
              name: r.name || id,
              workspace: this.activeWorkspace,
              updatedAt: 'Synced on server',
              shared: true,
              role: r.role || 'editor'
            });
          }
        });
        this.boards = Array.from(mergedMap.values());
      } else {
        this.boards = local;
      }
    } catch {
      this.boards = local;
    }

    this.isLoading = false;
    this.render();
  }

  private createNewBoard(): void {
    const slug = `board-${Math.random().toString(36).slice(2, 7)}`;
    const newBoard: BoardRecord = {
      id: slug,
      name: `Untitled Board (${slug})`,
      workspace: this.activeWorkspace,
      updatedAt: 'Just now',
      shared: true,
      role: 'owner'
    };
    this.boards = [newBoard, ...this.boards];
    this.saveLocalBoards(this.boards);
    void fetch('/api/rooms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomId: slug, name: newBoard.name, owner: this.getUserName() })
    }).catch(() => {});
    this.callbacks.onOpenBoard(slug);
  }

  private async deleteBoard(id: string): Promise<void> {
    const board = this.boards.find((b) => b.id === id);
    if (!board) return;
    if (!window.confirm(`Delete board "${board.name}"? This cannot be undone.`)) {
      return;
    }

    this.boards = this.boards.filter((b) => b.id !== id);
    this.saveLocalBoards(this.boards);

    try {
      indexedDB.deleteDatabase(id);
    } catch {
      // ignore IndexedDB cleanup errors
    }

    try {
      await fetch(`/api/rooms/${encodeURIComponent(id)}`, { method: 'DELETE' });
    } catch {
      // offline or server unavailable; local deletion still succeeds
    }

    this.render();
  }

  public render(): void {
    const isDark = getTheme() === 'dark';
    const userName = this.getUserName();

    this.container.innerHTML = `
      <div class="dash-root">
        <!-- Collapsible Sidebar -->
        <aside class="dash-sidebar ${this.sidebarCollapsed ? 'collapsed' : ''}" aria-label="Workspace Sidebar">
          <div class="dash-top">
            <div class="dash-brand-row">
              <button id="dashGoLanding" class="dash-brand-btn" title="NullStudio Dashboard">
                <img src="/icon.svg" alt="NullStudio" width="24" height="24" />
                <span class="dash-label">Null<span style="color:var(--accent-primary);">Studio</span></span>
              </button>
              <button id="dashCollapseSidebar" class="dash-collapse-btn" title="Collapse sidebar" aria-label="Collapse sidebar">
                ${this.sidebarCollapsed ? DASH_ICONS.chevronRight : DASH_ICONS.chevronLeft}
              </button>
            </div>

            <!-- Workspace Switcher -->
            <button id="dashWorkspaceSwitcher" class="dash-ws-switcher" title="Switch workspace">
              <div class="dash-ws-avatar">${this.activeWorkspace[0]}</div>
              <div class="dash-ws-meta">
                <div style="font-size:0.82rem;font-weight:600;">${this.activeWorkspace}</div>
                <div style="font-size:0.7rem;color:var(--text-muted);">Click to switch</div>
              </div>
            </button>

            <nav class="dash-nav">
              <button class="dash-nav-item ${this.activeTab === 'recent' ? 'active' : ''}" data-tab="recent">
                <span style="display:inline-flex;width:16px;justify-content:center;">${DASH_ICONS.recent}</span><span class="dash-label">Recent boards</span>
              </button>
              <button class="dash-nav-item ${this.activeTab === 'shared' ? 'active' : ''}" data-tab="shared">
                <span style="display:inline-flex;width:16px;justify-content:center;">${DASH_ICONS.shared}</span><span class="dash-label">Shared boards</span>
              </button>
              <button class="dash-nav-item ${this.activeTab === 'activity' ? 'active' : ''}" data-tab="activity">
                <span style="display:inline-flex;width:16px;justify-content:center;">${DASH_ICONS.activity}</span><span class="dash-label">Team activity</span>
              </button>
              <button class="dash-nav-item ${this.activeTab === 'templates' ? 'active' : ''}" data-tab="templates">
                <span style="display:inline-flex;width:16px;justify-content:center;">${DASH_ICONS.templates}</span><span class="dash-label">Templates</span>
              </button>
              <button class="dash-nav-item ${this.activeTab === 'settings' ? 'active' : ''}" data-tab="settings">
                <span style="display:inline-flex;width:16px;justify-content:center;">${DASH_ICONS.settings}</span><span class="dash-label">Settings</span>
              </button>
            </nav>
          </div>

          <div class="dash-user-card">
            <div class="dash-ws-avatar">${userName[0]?.toUpperCase() || 'A'}</div>
            <div class="dash-user-meta">
              <div style="font-size:0.8125rem;font-weight:500;">${userName}</div>
              <div style="font-size:0.75rem;color:var(--accent-success);display:flex;align-items:center;gap:6px;"><span style="width:6px;height:6px;border-radius:50%;background:var(--accent-success);"></span>CRDT ready</div>
            </div>
          </div>
        </aside>

        <!-- Main Area -->
        <div class="dash-main">
          <header class="dash-topbar">
            <div class="dash-search-wrap">
              <input id="dashSearchInput" class="dash-search-input" type="search" placeholder="Search" value="${this.searchQuery}" aria-label="Search boards or templates" />
            </div>
            <div class="dash-topbar-actions">
              <div style="display:flex;align-items:center;gap:6px;">
                <input id="dashJoinRoomInput" class="dash-search-input" style="width:150px;height:34px;font-size:0.78rem;" type="text" placeholder="Room ID to join..." aria-label="Join room by ID" />
                <button id="dashJoinRoomBtn" class="btn-obs-ghost" style="height:34px;padding:0 10px;font-size:0.78rem;">Join</button>
              </div>
              <button id="dashThemeBtn" class="btn-obs-ghost btn-obs-icon" title="Toggle theme" aria-label="Toggle theme">${isDark ? DASH_ICONS.sun : DASH_ICONS.moon}</button>
              <button id="dashNotifBtn" class="btn-obs-ghost btn-obs-icon" title="Notifications" aria-label="Notifications">${DASH_ICONS.bell}</button>
              <button id="dashNewBoardBtn" class="btn-obs-primary">New board</button>
              ${
                this.showNotifications
                  ? `<div class="dash-notif-popover">
                      <div style="font-weight:500;font-size:0.875rem;margin-bottom:8px;">Notifications</div>
                      <div style="font-size:0.78rem;color:var(--text-secondary);padding:8px 0;border-bottom:1px solid var(--border-subtle);">
                        CRDT IndexedDB persistence active for offline edits
                      </div>
                      <div style="font-size:0.78rem;color:var(--text-secondary);padding:8px 0 0;">
                        Room <strong>hackathon</strong> ready for collaboration
                      </div>
                    </div>`
                  : ''
              }
            </div>
          </header>

          <main class="dash-content">
            <div class="dash-content-inner">
              ${this.renderTabContent()}
            </div>
          </main>
        </div>
      </div>
    `;

    this.bindEvents();
    this.cleanupCardHover?.();
    this.cleanupCardHover = initCardHoverEffects(this.container);
    this.container.querySelectorAll<HTMLElement>('.dash-boards-grid > .board-card').forEach((card, idx) => {
      card.style.animationDelay = `${Math.min(idx, 6) * 40}ms`;
    });
  }

  private renderTabContent(): string {
    const q = this.searchQuery.trim().toLowerCase();

    if (this.isLoading) {
      return `<div class="dash-empty-state">Loading workspace boards...</div>`;
    }

    if (this.activeTab === 'templates') {
      const keys = Object.keys(TEMPLATES_GALLERY).filter((k) => {
        const t = TEMPLATES_GALLERY[k];
        return !q || t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      });
      return `
        <div class="dash-header-row">
          <div>
            <h1 style="font-size:1.45rem;">Template Gallery</h1>
            <p style="font-size:0.85rem;color:var(--text-muted);">Launch a new collaborative board from ${keys.length} studio blueprints.</p>
          </div>
        </div>
        <div class="dash-boards-grid">
          ${keys
            .map((key) => {
              const t = TEMPLATES_GALLERY[key];
              return `
                <div class="board-card dash-template-card" data-template="${key}">
                  <div class="board-thumb">${t.category} • ${t.nodes.length} nodes</div>
                  <div>
                    <div style="font-weight:600;font-size:0.95rem;">${t.title}</div>
                    <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;">${t.description}</div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }

    if (this.activeTab === 'activity') {
      return `
        <div class="dash-header-row">
          <div>
            <h1 style="font-size:1.45rem;">Team Activity</h1>
            <p style="font-size:0.85rem;color:var(--text-muted);">Recent workspace events and CRDT room sessions.</p>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;max-width:720px;">
          ${this.boards
            .map(
              (b) => `
              <div class="obs-card" style="display:flex;align-items:center;justify-content:space-between;padding:14px 18px;">
                <div>
                  <div style="font-weight:600;font-size:0.9rem;">${b.name}</div>
                  <div style="font-size:0.78rem;color:var(--text-muted);">Workspace: ${b.workspace} • Updated ${b.updatedAt}</div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <button class="btn-obs-ghost dash-open-board-btn" data-board="${b.id}">Open →</button>
                  <button class="btn-obs-ghost btn-obs-icon dash-delete-board-btn" data-board="${b.id}" title="Delete board" aria-label="Delete ${b.name}">${DASH_ICONS.trash}</button>
                </div>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    }

    if (this.activeTab === 'settings') {
      const isDark = getTheme() === 'dark';
      return `
        <div class="dash-header-row">
          <div>
            <h1 style="font-size:1.75rem;font-weight:500;">Workspace settings</h1>
            <p style="font-size:0.875rem;color:var(--text-muted);">Appearance and collaborator identity</p>
          </div>
        </div>
        <div class="obs-card" style="max-width:520px;display:flex;flex-direction:column;gap:16px;">
          <div>
            <label for="dashUserNameInput" style="display:block;font-size:0.8125rem;font-weight:500;margin-bottom:8px;">Display name</label>
            <input id="dashUserNameInput" class="dash-search-input" type="text" value="${this.getUserName()}" />
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div>
              <div style="font-size:0.875rem;font-weight:500;">Theme</div>
              <div style="font-size:0.75rem;color:var(--text-muted);">${isDark ? 'Dark graphite' : 'Light graphite'}</div>
            </div>
            <button id="dashSettingsThemeBtn" class="btn-obs-ghost">Switch to ${isDark ? 'light' : 'dark'}</button>
          </div>
          <div>
            <button id="dashSaveSettingsBtn" class="btn-obs-primary">Save settings</button>
          </div>
        </div>
      `;
    }

    const filtered = this.boards.filter((b) => {
      if (this.activeTab === 'shared' && !b.shared) return false;
      if (q && !b.name.toLowerCase().includes(q) && !b.id.toLowerCase().includes(q)) return false;
      return true;
    });

    return `
      <div class="dash-header-row">
        <div>
          <h1 style="font-size:1.45rem;">${this.activeTab === 'shared' ? 'Shared Boards' : 'Recent Boards'}</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">Workspace: ${this.activeWorkspace}</p>
        </div>
      </div>
      ${
        filtered.length === 0
          ? `<div class="dash-empty-state">
              <p style="margin-bottom:12px;">No boards match "${this.searchQuery}".</p>
              <button id="dashEmptyNewBtn" class="btn-obs-primary">Create New Board</button>
            </div>`
          : `<div class="dash-boards-grid">
              ${filtered
                .map(
                  (b) => `
                  <div class="board-card dash-open-board-btn" data-board="${b.id}">
                    <button class="board-delete-btn dash-delete-board-btn" data-board="${b.id}" title="Delete board" aria-label="Delete ${b.name}">
                      ${DASH_ICONS.trash}
                    </button>
                    <div class="board-thumb">room://${b.id}</div>
                    <div>
                      <div style="font-weight:600;font-size:0.95rem;">${b.name}</div>
                      <div class="board-meta" style="margin-top:6px;">
                        <span>${b.updatedAt}</span>
                        <span>${b.shared ? 'Shared' : 'Private'}</span>
                      </div>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>`
      }
    `;
  }

  private bindEvents(): void {
    document.getElementById('dashGoLanding')?.addEventListener('click', () => this.callbacks.onGoLanding());
    document.getElementById('dashCollapseSidebar')?.addEventListener('click', () => {
      this.sidebarCollapsed = !this.sidebarCollapsed;
      this.render();
    });
    document.getElementById('dashWorkspaceSwitcher')?.addEventListener('click', () => {
      const idx = WORKSPACES.indexOf(this.activeWorkspace);
      this.activeWorkspace = WORKSPACES[(idx + 1) % WORKSPACES.length];
      this.render();
    });
    document.getElementById('dashThemeBtn')?.addEventListener('click', () => {
      toggleTheme();
      this.render();
    });
    document.getElementById('dashNotifBtn')?.addEventListener('click', () => {
      this.showNotifications = !this.showNotifications;
      this.render();
    });
    document.getElementById('dashNewBoardBtn')?.addEventListener('click', () => this.createNewBoard());
    document.getElementById('dashEmptyNewBtn')?.addEventListener('click', () => this.createNewBoard());

    const joinRoom = () => {
      const input = document.getElementById('dashJoinRoomInput') as HTMLInputElement | null;
      const room = input?.value.trim().replace(/[^a-zA-Z0-9_-]/g, '-');
      if (room) this.callbacks.onOpenBoard(room);
    };
    document.getElementById('dashJoinRoomBtn')?.addEventListener('click', joinRoom);
    document.getElementById('dashJoinRoomInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') joinRoom();
    });

    const searchInput = document.getElementById('dashSearchInput') as HTMLInputElement | null;
    searchInput?.addEventListener('input', (e) => {
      this.searchQuery = (e.target as HTMLInputElement).value;
      this.render();
      const restored = document.getElementById('dashSearchInput') as HTMLInputElement | null;
      if (restored) {
        restored.focus();
        restored.setSelectionRange(this.searchQuery.length, this.searchQuery.length);
      }
    });

    this.container.querySelectorAll('.dash-nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab') as any;
        if (tab) {
          this.activeTab = tab;
          this.render();
        }
      });
    });

    this.container.querySelectorAll('.dash-open-board-btn').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-board');
        if (id) this.callbacks.onOpenBoard(id);
      });
    });

    this.container.querySelectorAll('.dash-delete-board-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-board');
        if (id) void this.deleteBoard(id);
      });
    });

    this.container.querySelectorAll('.dash-template-card').forEach((el) => {
      el.addEventListener('click', () => {
        const tpl = el.getAttribute('data-template');
        const slug = `board-${Math.random().toString(36).slice(2, 7)}`;
        if (tpl) this.callbacks.onOpenBoard(slug, tpl);
      });
    });

    document.getElementById('dashSettingsThemeBtn')?.addEventListener('click', () => {
      toggleTheme();
      this.render();
    });

    document.getElementById('dashSaveSettingsBtn')?.addEventListener('click', () => {
      const input = document.getElementById('dashUserNameInput') as HTMLInputElement | null;
      if (input && input.value.trim()) {
        localStorage.setItem(USER_STORAGE_KEY, input.value.trim());
        this.render();
      }
    });
  }
}
