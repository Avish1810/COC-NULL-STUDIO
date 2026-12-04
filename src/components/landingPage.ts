import { TEMPLATES_GALLERY } from '../templates/gallery';
import { getTheme, toggleTheme } from '../utils/theme';
import { initScrollReveals, initCardHoverEffects, initScrollProgress } from '../utils/motion';

export interface LandingPageCallbacks {
  onCreateWorkspace: () => void;
  onOpenDashboard: () => void;
  onOpenTemplate: (templateKey: string) => void;
  onReplayIntro?: () => void;
}

const ICONS = {
  grid: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  sync: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>',
  workflow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M8.5 7.5 11 15.5"/><path d="M15.5 7.5 13 15.5"/></svg>',
  diagram: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  database: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>',
  export: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
};

export class LandingPage {
  private container: HTMLElement;
  private callbacks: LandingPageCallbacks;
  private cleanupMotion: Array<() => void> = [];

  constructor(container: HTMLElement, callbacks: LandingPageCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.render();
  }

  private render(): void {
    const templateKeys = Object.keys(TEMPLATES_GALLERY).slice(0, 6);
    const isDark = getTheme() === 'dark';

    this.container.innerHTML = `
      <div class="landing-root">
        <nav class="landing-nav" aria-label="Primary Navigation">
          <div class="landing-nav-inner">
            <a href="#top" class="landing-brand">
              <img src="/icon.svg" alt="NullStudio" width="24" height="24" />
              <span class="brand-wordmark">Null<span class="brand-wordmark-accent">Studio</span></span>
            </a>

            <div class="landing-nav-links">
              <a href="#features">Features</a>
              <a href="#architecture">Specifications</a>
              <a href="#ai-intelligence">Intelligence</a>
              <a href="#collaboration">Collaboration</a>
              <a href="#templates">Templates</a>
            </div>

            <div class="landing-nav-actions">
              <button id="landingReplayIntro" class="nav-text-link" title="Replay launch intro">Replay intro</button>
              <button id="landingBtnDashboard" class="nav-text-link">Dashboard</button>
              <button id="landingThemeToggle" class="btn-obs-ghost btn-obs-icon" title="Toggle theme" aria-label="Toggle theme">
                ${isDark ? ICONS.sun : ICONS.moon}
              </button>
              <button id="landingBtnCreateNav" class="btn-obs-primary">Open workspace</button>
            </div>
          </div>
          <div class="landing-scroll-progress" aria-hidden="true"></div>
        </nav>

        <section id="top" class="landing-section landing-hero">
          <div class="hero-split">
            <div class="hero-animate-in">
              <h1 class="hero-title">
                <span class="mask-rise-wrap"><span class="mask-rise-line">Offline-first canvas for</span></span><br>
                <span class="mask-rise-wrap"><span class="mask-rise-line delay-1">CRDT diagrams and DAGs</span></span>
              </h1>
              <p class="hero-subtitle">
                NullStudio renders 10,000+ objects at 60 fps, merges peer edits with Yjs, and runs topological node workflows directly from the board.
              </p>
              <div class="hero-cta-row">
                <button id="landingHeroCreate" class="btn-obs-primary">Open workspace</button>
                <a href="#features" class="btn-obs-ghost" style="text-decoration:none;">Explore features</a>
              </div>
            </div>

            <div class="hero-canvas-frame hero-animate-in-delay" aria-label="NullStudio collaborative canvas preview">
              <div class="preview-topbar">
                <div class="preview-dots"><span></span><span></span><span></span></div>
                <div class="preview-room-pill">room://architecture-sprint</div>
                <div class="preview-room-pill">3 nodes • 60 fps</div>
              </div>
              <div class="preview-stage">
                <svg width="100%" height="100%" style="position:absolute;inset:0;pointer-events:none;">
                  <defs>
                    <marker id="heroArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
                    </marker>
                  </defs>
                  <path d="M 224 88 C 256 88, 260 144, 296 144" stroke="var(--accent-primary)" stroke-width="1.5" fill="none" marker-end="url(#heroArrow)"/>
                  <path d="M 394 196 C 394 232, 272 216, 272 248" stroke="var(--text-muted)" stroke-width="1.5" fill="none" marker-end="url(#heroArrow)"/>
                </svg>

                <div class="preview-node" data-coords="x: 28, y: 40" style="left:28px;top:40px;">
                  <div class="preview-node-tag"><span class="preview-status-dot"></span>Trigger</div>
                  <div class="preview-node-title">PR Merged Webhook</div>
                  <div class="preview-node-desc">Validates payload and runs Kahn topological sort</div>
                </div>

                <div class="preview-node selected" data-coords="x: 296, y: 100" style="left:296px;top:100px;">
                  <div class="preview-node-tag" style="color:var(--accent-primary);"><span class="preview-status-dot"></span>Synthesis</div>
                  <div class="preview-node-title">Cluster &amp; Extract Tasks</div>
                  <div class="preview-node-desc">Groups notes into Kanban action items inside Y.Doc</div>
                </div>

                <div class="preview-node" data-coords="x: 172, y: 248" style="left:172px;top:248px;">
                  <div class="preview-node-tag"><span class="preview-status-dot" style="background:var(--accent-success);"></span>Synced</div>
                  <div class="preview-node-title">CRDT Merge Check</div>
                  <div class="preview-node-desc">Deterministic state convergence with 1-click restore</div>
                </div>

                <div class="preview-cursor" style="left:252px;top:52px;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#3B82F6"><path d="M3 3l7 18 3-7 7-3L3 3z"/></svg>
                  <span class="cursor-label" style="background:#3B82F6;">Alice</span>
                </div>

                <div class="preview-cursor" style="left:416px;top:248px;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#16A34A"><path d="M3 3l7 18 3-7 7-3L3 3z"/></svg>
                  <span class="cursor-label" style="background:#16A34A;">Bob</span>
                </div>

                <div class="preview-coords-bar">
                  <span>100%</span>
                  <span id="previewCoordsReadout">x: 296, y: 100</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" class="landing-section">
          <div>
            <div class="section-kicker" data-reveal-lines data-line-delay="0">Architecture</div>
            <h2 class="section-heading" data-reveal-lines data-line-delay="60">Built for speed, scale, and offline durability</h2>
            <p class="section-lead" data-reveal-lines data-line-delay="140">
              Every interaction runs optimistically with a 2D Spatial Grid index while Yjs CRDTs and append-only binary journals preserve edits offline and online.
            </p>
          </div>
          <div class="grid-3" data-reveal data-stagger>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.grid}</div>
              <h3>Spatial grid culling</h3>
              <p>Constant-time viewport culling across 10,000+ objects with offscreen-cached dot grids and minimap radar.</p>
            </div>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.sync}</div>
              <h3>Yjs CRDT and isolated undo</h3>
              <p>Character-level Y.Text merging, soft-tombstone deletion, and user-scoped Ctrl+Z that leaves peer edits untouched.</p>
            </div>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.workflow}</div>
              <h3>Runnable DAG workflows</h3>
              <p>Topological execution via Kahn's algorithm, cycle detection, dry-run vs live HTTP, chaos mode, and DLQ replay.</p>
            </div>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.diagram}</div>
              <h3>Precision diagramming</h3>
              <p>Eight-point resize, rotation, marquee selection, alignment guides, snap-to-grid, and straight, elbow, or curved connectors.</p>
            </div>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.database}</div>
              <h3>Offline-first persistence</h3>
              <p>Browser IndexedDB persistence paired with server-side append-only .bin journals and snapshot compaction.</p>
            </div>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.export}</div>
              <h3>Multi-format export</h3>
              <p>Export boards to vector SVG, high-resolution PNG, printable PDF, Markdown, schema v2 JSON, and task CSV.</p>
            </div>
          </div>
        </section>

        <section id="architecture" class="landing-section">
          <div>
            <div class="section-kicker" data-reveal-lines data-line-delay="0">Benchmarks and controls</div>
            <h2 class="section-heading" data-reveal-lines data-line-delay="60">Measured system invariants</h2>
            <p class="section-lead" data-reveal-lines data-line-delay="140">
              Figures below come from the SpatialGrid engine, Yjs CRDT acceptance suite, and Node.js persistence layer.
            </p>
          </div>
          <div class="grid-4" data-reveal data-stagger>
            <div class="obs-card spec-stat-card">
              <div class="spec-stat-num is-accent" data-count-to="0.06" data-count-decimals="2" data-count-suffix=" ms">0.06 ms</div>
              <div class="spec-stat-label">Spatial grid query</div>
              <div class="spec-stat-sub">250x250 world-unit cells evaluate only visible bounds at 10,000 objects.</div>
            </div>
            <div class="obs-card spec-stat-card">
              <div class="spec-stat-num" data-count-to="500" data-count-decimals="0" data-count-suffix=" ops">500 ops</div>
              <div class="spec-stat-label">Snapshot compaction</div>
              <div class="spec-stat-sub">Batched async writes to .bin journals with atomic snapshot compaction.</div>
            </div>
            <div class="obs-card spec-stat-card">
              <div class="spec-stat-num" data-count-to="7" data-count-decimals="0" data-count-suffix=" / 7">7 / 7</div>
              <div class="spec-stat-label">CRDT invariants</div>
              <div class="spec-stat-sub">Y.Text merging, scalar conflict badges, LOCAL_ORIGIN undo, and soft tombstones.</div>
            </div>
            <div class="obs-card spec-stat-card">
              <div class="spec-stat-num" data-count-to="6" data-count-decimals="0" data-count-suffix="">6</div>
              <div class="spec-stat-label">Export formats</div>
              <div class="spec-stat-sub">Vector SVG, PNG, printable PDF, Markdown, schema v2 JSON, and tasks CSV.</div>
            </div>
          </div>

          <div class="shortcut-grid" data-reveal data-stagger aria-label="Keyboard shortcuts overview">
            <div class="shortcut-chip"><span>Select &amp; marquee</span><kbd>V</kbd></div>
            <div class="shortcut-chip"><span>Sticky note</span><kbd>N</kbd></div>
            <div class="shortcut-chip"><span>Rectangle</span><kbd>R</kbd></div>
            <div class="shortcut-chip"><span>Circle</span><kbd>C</kbd></div>
            <div class="shortcut-chip"><span>Connector</span><kbd>L</kbd></div>
            <div class="shortcut-chip"><span>Slide frame</span><kbd>F</kbd></div>
            <div class="shortcut-chip"><span>Isolated undo</span><kbd>Ctrl+Z</kbd></div>
            <div class="shortcut-chip"><span>Fit to content</span><kbd>0</kbd></div>
          </div>
        </section>

        <section id="ai-intelligence" class="landing-section">
          <div>
            <div class="section-kicker" data-reveal-lines data-line-delay="0">Canvas intelligence</div>
            <h2 class="section-heading" data-reveal-lines data-line-delay="60">Turn brainstorms into structured execution</h2>
            <p class="section-lead" data-reveal-lines data-line-delay="140">
              Built-in synthesis runs inside isolated CRDT transactions with a deterministic local fallback when offline.
            </p>
          </div>
          <div class="grid-3" data-reveal data-stagger>
            <div class="obs-card">
              <h3>Executive summarizer</h3>
              <p>Synthesizes canvas notes into decisions, risks, and next steps with Markdown export.</p>
            </div>
            <div class="obs-card">
              <h3>Mind map and workflow builder</h3>
              <p>Generates radial mind maps and multi-step DAG workflows from plain-text prompts.</p>
            </div>
            <div class="obs-card">
              <h3>Clustering and task extraction</h3>
              <p>Groups related sticky notes, flags near-duplicates for safe merge, and extracts Kanban tasks.</p>
            </div>
          </div>
        </section>

        <section id="collaboration" class="landing-section">
          <div>
            <div class="section-kicker" data-reveal-lines data-line-delay="0">Multiplayer and verification</div>
            <h2 class="section-heading" data-reveal-lines data-line-delay="60">Built for shared technical decisions</h2>
          </div>
          <div class="grid-2" data-reveal data-stagger>
            <div class="obs-card">
              <h3>Live cursors, comments, and voting</h3>
              <p>Inspect teammate cursors in real time, resolve object-level comment threads, and run capped voting sessions with ranked results.</p>
            </div>
            <div class="obs-card">
              <h3>Dual-client and 1,000-worker simulation</h3>
              <p>Test CRDT convergence side-by-side in-page with Alice and Bob, or benchmark 1,000 simulated concurrent workers.</p>
            </div>
          </div>
        </section>

        <section id="templates" class="landing-section">
          <div>
            <div class="section-kicker" data-reveal-lines data-line-delay="0">Blueprints</div>
            <h2 class="section-heading" data-reveal-lines data-line-delay="60">Start from structured board templates</h2>
            <p class="section-lead" data-reveal-lines data-line-delay="140">Open any blueprint to launch a workspace pre-loaded with nodes and connectors.</p>
          </div>
          <div class="grid-3" data-reveal data-stagger>
            ${templateKeys
              .map((key) => {
                const tpl = TEMPLATES_GALLERY[key];
                return `
                  <div class="obs-card template-preview-card" data-template-key="${key}">
                    <div>
                      <div class="template-badge-mono">${tpl.category} • ${tpl.nodes.length} nodes</div>
                      <h3 style="margin-top:8px;">${tpl.title}</h3>
                      <p style="margin-top:8px;">${tpl.description}</p>
                    </div>
                    <span style="font-size:0.8125rem;font-weight:500;color:var(--accent-primary);">Use template <span class="tpl-arrow">→</span></span>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>

        <section class="landing-section">
          <div class="cta-banner" data-reveal>
            <div>
              <h2 class="section-heading" data-reveal-lines data-line-delay="0" style="margin-bottom:8px;">Start a collaborative workspace</h2>
              <p data-reveal-lines data-line-delay="80" style="color:var(--text-secondary);font-size:0.9375rem;">
                Open a NullStudio board immediately with offline IndexedDB sync and CRDT history
              </p>
            </div>
            <button id="landingFooterCreate" class="btn-obs-primary">Open workspace</button>
          </div>
        </section>

        <footer class="landing-footer">
          <span>NullStudio</span>
          <span>Yjs CRDT • SpatialGrid 60 fps • Offline-first PWA</span>
        </footer>
      </div>
    `;

    this.cleanupMotion.forEach((fn) => fn());
    this.cleanupMotion = [];
    this.bindEvents();
    this.cleanupMotion.push(
      initScrollReveals(this.container),
      initCardHoverEffects(this.container),
      initScrollProgress(this.container)
    );
  }

  private bindEvents(): void {
    const coordsEl = document.getElementById('previewCoordsReadout');
    this.container.querySelectorAll('.preview-node').forEach((node) => {
      node.addEventListener('click', () => {
        this.container.querySelectorAll('.preview-node').forEach((n) => n.classList.remove('selected'));
        node.classList.add('selected');
        const coords = node.getAttribute('data-coords');
        if (coords && coordsEl) coordsEl.textContent = coords;
      });
      node.addEventListener('mouseenter', () => {
        const coords = node.getAttribute('data-coords');
        if (coords && coordsEl) coordsEl.textContent = coords;
      });
    });
    document.getElementById('landingThemeToggle')?.addEventListener('click', () => {
      const next = toggleTheme();
      const btn = document.getElementById('landingThemeToggle');
      if (btn) {
        btn.innerHTML = next === 'dark' ? ICONS.sun : ICONS.moon;
      }
    });

    document.getElementById('landingReplayIntro')?.addEventListener('click', () => this.callbacks.onReplayIntro?.());
    document.getElementById('landingBtnDashboard')?.addEventListener('click', () => this.callbacks.onOpenDashboard());
    document.getElementById('landingBtnCreateNav')?.addEventListener('click', () => this.callbacks.onCreateWorkspace());
    document.getElementById('landingHeroCreate')?.addEventListener('click', () => this.callbacks.onCreateWorkspace());
    document.getElementById('landingFooterCreate')?.addEventListener('click', () => this.callbacks.onCreateWorkspace());

    this.container.querySelectorAll('.template-preview-card').forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.getAttribute('data-template-key');
        if (key) this.callbacks.onOpenTemplate(key);
      });
    });
  }
}
