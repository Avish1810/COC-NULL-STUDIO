import { TEMPLATES_GALLERY } from '../templates/gallery';
import { getTheme, toggleTheme } from '../utils/theme';
import { initScrollReveals, initMagneticControls } from '../utils/motion';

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
        <!-- Navigation -->
        <nav class="landing-nav" aria-label="Primary Navigation">
          <div class="landing-nav-inner">
            <a href="#top" class="landing-brand">
              <img src="/icon.svg" alt="Clash of Commit 4K" width="24" height="24" />
              <span>Clash of Commit 4K</span>
            </a>

            <div class="landing-nav-links">
              <a href="#features">Features</a>
              <a href="#architecture">Specifications</a>
              <a href="#ai-intelligence">AI Intelligence</a>
              <a href="#collaboration">Collaboration</a>
              <a href="#templates">Templates</a>
            </div>

            <div class="landing-nav-actions">
              <button id="landingReplayIntro" class="btn-obs-ghost" title="Replay Launch Animation">Replay Intro</button>
              <button id="landingThemeToggle" class="btn-obs-ghost" title="Toggle Dark/Light Theme" aria-label="Toggle theme">
                ${isDark ? ICONS.sun : ICONS.moon}
                <span>${isDark ? 'Light' : 'Dark'}</span>
              </button>
              <button id="landingBtnDashboard" class="btn-obs-ghost">Dashboard</button>
              <button id="landingBtnCreateNav" class="btn-obs-primary">Enter Workspace</button>
            </div>
          </div>
        </nav>

        <!-- Hero Section -->
        <section id="top" class="landing-section landing-hero">
          <div class="hero-split">
            <div class="hero-animate-in">
              <div class="hero-eyebrow morph-pill">
                <span class="hero-dot-live"></span>
                <span>Yjs CRDT • SpatialGrid 60 FPS • DAG Engine</span>
              </div>
              <h1 class="hero-title">
                <span class="mask-rise-wrap"><span class="mask-rise-line">Where Ideas Become</span></span><br>
                <span class="mask-rise-wrap"><span class="mask-rise-line delay-1">Collective Intelligence</span></span>
              </h1>
              <p class="hero-subtitle">
                An offline-first collaborative canvas built for 10,000+ objects at 60 FPS,
                deterministic CRDT conflict resolution, executable workflows, and local-first AI synthesis.
              </p>
              <div class="hero-cta-row">
                <button id="landingHeroCreate" class="btn-obs-primary btn-magnetic">Create Workspace</button>
                <a href="#features" class="btn-obs-ghost" style="text-decoration:none;">Explore Features</a>
              </div>
            </div>

            <!-- Real Product Canvas Preview -->
            <div class="hero-canvas-frame hero-animate-in-delay" aria-label="Collaborative canvas preview">
              <div class="preview-topbar">
                <div class="preview-dots"><span></span><span></span><span></span></div>
                <div class="preview-room-pill">room: architecture-sprint</div>
                <div class="preview-room-pill" style="color:var(--accent-success);">60 FPS • Synced</div>
              </div>
              <div class="preview-stage">
                <svg width="100%" height="100%" style="position:absolute;inset:0;pointer-events:none;">
                  <path class="dag-flow-line" d="M 212 88 C 250 88, 255 152, 294 152" stroke="#8B5CF6" stroke-width="1.5" fill="none"/>
                  <path class="dag-flow-line" d="M 386 198 C 386 226, 260 226, 260 248" stroke="#22D3EE" stroke-width="1.5" fill="none"/>
                </svg>

                <div class="preview-node" style="left:28px;top:40px;">
                  <div class="preview-node-tag" style="display:flex;align-items:center;gap:6px;"><span class="morph-badge-shape"></span>Trigger • Webhook</div>
                  <div class="preview-node-title">PR Merged Event</div>
                  <div class="preview-node-desc">Validates payload and runs Kahn topological sort</div>
                </div>

                <div class="preview-node selected" style="left:294px;top:110px;">
                  <div class="preview-node-tag" style="color:var(--accent-primary);display:flex;align-items:center;gap:6px;"><span class="morph-badge-shape"></span>AI Synthesis</div>
                  <div class="preview-node-title">Cluster &amp; Extract Tasks</div>
                  <div class="preview-node-desc">Groups notes into Kanban action items inside Y.Doc</div>
                </div>

                <div class="preview-node" style="left:168px;top:216px;">
                  <div class="preview-node-tag" style="color:var(--accent-success);display:flex;align-items:center;gap:6px;"><span class="morph-badge-shape"></span>Synced • CRDT</div>
                  <div class="preview-node-title">Conflict Badge</div>
                  <div class="preview-node-desc">Deterministic merge with 1-click restore</div>
                </div>

                <div class="preview-cursor" style="left:256px;top:64px;">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="#8B5CF6"><path d="M3 3l7 18 3-7 7-3L3 3z"/></svg>
                  <span class="cursor-label" style="background:#8B5CF6;">Alice</span>
                </div>

                <div class="preview-cursor" style="left:412px;top:236px;">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="#0891B2"><path d="M3 3l7 18 3-7 7-3L3 3z"/></svg>
                  <span class="cursor-label" style="background:#0891B2;">Bob</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Features Showcase -->
        <section id="features" class="landing-section">
          <div data-reveal>
            <div class="section-kicker">Core Architecture</div>
            <h2 class="section-heading">Engineered for Speed, Scale, and Zero Data Loss</h2>
            <p class="section-lead">
              Every interaction runs optimistically at 60 FPS with a 2D Spatial Grid index while Yjs CRDTs
              and append-only binary journals guarantee durability offline and online.
            </p>
          </div>
          <div class="grid-3" data-reveal data-stagger>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.grid}</div>
              <h3>60 FPS Spatial Grid</h3>
              <p>O(1) viewport frustum culling across 10,000+ objects with offscreen-cached dot grids and minimap radar.</p>
            </div>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.sync}</div>
              <h3>Yjs CRDT &amp; Isolated Undo</h3>
              <p>Character-level Y.Text merging, soft-tombstone deletion, and user-scoped Ctrl+Z that never touches peer edits.</p>
            </div>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.workflow}</div>
              <h3>Executable DAG Workflows</h3>
              <p>Topological execution via Kahn's algorithm, cycle detection, Dry-Run vs Live HTTP, Chaos mode, and DLQ replay.</p>
            </div>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.diagram}</div>
              <h3>Precision Diagramming</h3>
              <p>8-point resize, rotation, marquee selection, smart alignment guides, snap-to-grid, and straight/elbow/curved connectors.</p>
            </div>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.database}</div>
              <h3>Offline-First Persistence</h3>
              <p>Browser IndexedDB persistence paired with server-side append-only .bin journals and automatic snapshot compaction.</p>
            </div>
            <div class="obs-card">
              <div class="obs-card-icon">${ICONS.export}</div>
              <h3>Multi-Format Portability</h3>
              <p>Export boards to Vector SVG, High-Res PNG, Printable PDF, Markdown, Schema v2 JSON, and Jira/Linear-ready CSV.</p>
            </div>
          </div>
        </section>

        <!-- Technical Specifications & Guarantees (Added Front-Page Details) -->
        <section id="architecture" class="landing-section">
          <div data-reveal>
            <div class="section-kicker">Verified Benchmarks &amp; Controls</div>
            <h2 class="section-heading">Built Around Measurable Invariants</h2>
            <p class="section-lead">
              Every figure below comes directly from the SpatialGrid engine, Yjs CRDT acceptance suite, and Node.js persistence layer.
            </p>
          </div>
          <div class="grid-4" data-reveal data-stagger>
            <div class="obs-card flip-card" tabindex="0" aria-label="Spatial Grid Query benchmark">
              <div class="flip-card-inner">
                <div class="flip-card-face">
                  <div class="spec-stat-num">0.06 ms</div>
                  <div class="spec-stat-label">Spatial Grid Query</div>
                  <div class="spec-stat-sub">Hover or focus for architecture detail</div>
                </div>
                <div class="flip-card-face flip-card-back">
                  <div class="spec-stat-label">2D Hash Grid Culling</div>
                  <div class="spec-stat-sub">250x250 world-unit cells evaluate only visible bounds vs 8.5 ms linear scan at 10,000 objects.</div>
                </div>
              </div>
            </div>
            <div class="obs-card flip-card" tabindex="0" aria-label="Snapshot Compaction specification">
              <div class="flip-card-inner">
                <div class="flip-card-face">
                  <div class="spec-stat-num">500 ops</div>
                  <div class="spec-stat-label">Snapshot Compaction</div>
                  <div class="spec-stat-sub">Hover or focus for architecture detail</div>
                </div>
                <div class="flip-card-face flip-card-back">
                  <div class="spec-stat-label">Append-Only Journal</div>
                  <div class="spec-stat-sub">Batched async writes to .bin journals with atomic snapshot compaction every 500 updates.</div>
                </div>
              </div>
            </div>
            <div class="obs-card flip-card" tabindex="0" aria-label="CRDT Invariants specification">
              <div class="flip-card-inner">
                <div class="flip-card-face">
                  <div class="spec-stat-num">7 / 7</div>
                  <div class="spec-stat-label">CRDT Invariants</div>
                  <div class="spec-stat-sub">Hover or focus for architecture detail</div>
                </div>
                <div class="flip-card-face flip-card-back">
                  <div class="spec-stat-label">Zero-Loss Convergence</div>
                  <div class="spec-stat-sub">Y.Text merging, scalar conflict badges, LOCAL_ORIGIN undo, and atomic soft tombstones.</div>
                </div>
              </div>
            </div>
            <div class="obs-card flip-card" tabindex="0" aria-label="Lossless Export formats">
              <div class="flip-card-inner">
                <div class="flip-card-face">
                  <div class="spec-stat-num">6 formats</div>
                  <div class="spec-stat-label">Lossless Export</div>
                  <div class="spec-stat-sub">Hover or focus for architecture detail</div>
                </div>
                <div class="flip-card-face flip-card-back">
                  <div class="spec-stat-label">Multi-Format Output</div>
                  <div class="spec-stat-sub">Vector SVG, High-Res PNG, Printable PDF, Markdown, Schema v2 JSON, and Tasks CSV.</div>
                </div>
              </div>
            </div>
          </div>

          <div class="shortcut-grid" data-reveal data-stagger aria-label="Keyboard shortcuts overview">
            <div class="shortcut-chip"><span>Select &amp; Marquee</span><kbd>V</kbd></div>
            <div class="shortcut-chip"><span>Sticky Note</span><kbd>N</kbd></div>
            <div class="shortcut-chip"><span>Rectangle / Box</span><kbd>R</kbd></div>
            <div class="shortcut-chip"><span>Circle</span><kbd>C</kbd></div>
            <div class="shortcut-chip"><span>Connector Arrow</span><kbd>L</kbd></div>
            <div class="shortcut-chip"><span>Slide Frame</span><kbd>F</kbd></div>
            <div class="shortcut-chip"><span>Isolated Undo</span><kbd>Ctrl+Z</kbd></div>
            <div class="shortcut-chip"><span>Fit Process</span><kbd>0</kbd></div>
          </div>
        </section>

        <!-- AI Intelligence Section -->
        <section id="ai-intelligence" class="landing-section">
          <div data-reveal>
            <div class="section-kicker">AI Canvas Intelligence</div>
            <h2 class="section-heading">Turn Messy Brainstorms Into Structured Execution</h2>
            <p class="section-lead">
              Built-in AI synthesis operates inside isolated CRDT transactions—with a deterministic local fallback engine when offline.
            </p>
          </div>
          <div class="grid-3" data-reveal data-stagger>
            <div class="obs-card">
              <h3>Executive Summarizer</h3>
              <p>Synthesizes canvas notes into decisions, risks, and next steps with one-click Markdown export.</p>
            </div>
            <div class="obs-card">
              <h3>Mind Map &amp; Workflow Builder</h3>
              <p>Generates radial mind maps and multi-step DAG workflows from natural language prompts.</p>
            </div>
            <div class="obs-card">
              <h3>Clustering, Duplicates &amp; Tasks</h3>
              <p>Groups related sticky notes, flags near-duplicates for safe merge, and extracts Kanban tasks automatically.</p>
            </div>
          </div>
        </section>

        <!-- Collaboration Demonstration -->
        <section id="collaboration" class="landing-section">
          <div data-reveal>
            <div class="section-kicker">Multiplayer &amp; Governance</div>
            <h2 class="section-heading">Built for High-Signal Team Decisions</h2>
          </div>
          <div class="grid-2" data-reveal data-stagger>
            <div class="obs-card">
              <h3>Live Cursors, Comments &amp; Voting</h3>
              <p>Inspect teammate cursors in real time, resolve object-level comment threads, react with emojis, and run capped voting sessions with live leaderboards.</p>
            </div>
            <div class="obs-card">
              <h3>Dual-Client &amp; 1,000-Worker Simulation</h3>
              <p>Test CRDT convergence side-by-side in-page with Client A (Alice) &amp; Client B (Bob), or benchmark 1,000 simulated concurrent workers.</p>
            </div>
          </div>
        </section>

        <!-- Template Showcase -->
        <section id="templates" class="landing-section">
          <div data-reveal>
            <div class="section-kicker">Studio Templates</div>
            <h2 class="section-heading">Start Fast with Production Blueprints</h2>
            <p class="section-lead">Click any template to launch a workspace pre-loaded with structured nodes and connectors.</p>
          </div>
          <div class="grid-3" data-reveal data-stagger>
            ${templateKeys
              .map((key) => {
                const tpl = TEMPLATES_GALLERY[key];
                return `
                  <div class="obs-card template-preview-card" data-template-key="${key}">
                    <div>
                      <div class="template-badge-mono">${tpl.category} • ${tpl.nodes.length} nodes</div>
                      <h3 style="margin-top:6px;">${tpl.title}</h3>
                      <p style="margin-top:6px;">${tpl.description}</p>
                    </div>
                    <span style="font-size:0.78rem;font-weight:500;color:var(--accent-primary);">Use Template <span class="tpl-arrow">→</span></span>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>

        <!-- Final CTA -->
        <section class="landing-section">
          <div class="cta-banner">
            <div>
              <h2 class="section-heading" style="margin-bottom:6px;">Start a Collaborative Workspace</h2>
              <p style="color:var(--text-muted);font-size:0.92rem;">
                Open an Obsidian Studio board immediately with offline IndexedDB sync and CRDT history.
              </p>
            </div>
            <button id="landingFooterCreate" class="btn-obs-primary btn-magnetic">Create Workspace</button>
          </div>
        </section>

        <footer class="landing-footer">
          <span>Clash of Commit 4K • Obsidian Studio</span>
          <span>Yjs CRDT • SpatialGrid 60 FPS • Offline-First PWA</span>
        </footer>
      </div>
    `;

    this.bindEvents();
    initScrollReveals(this.container);
    initMagneticControls(this.container);
  }

  private bindEvents(): void {
    this.container.querySelectorAll('.preview-node').forEach((node) => {
      node.addEventListener('click', () => {
        this.container.querySelectorAll('.preview-node').forEach((n) => n.classList.remove('selected'));
        node.classList.add('selected');
      });
    });
    document.getElementById('landingThemeToggle')?.addEventListener('click', () => {
      const next = toggleTheme();
      const btn = document.getElementById('landingThemeToggle');
      if (btn) {
        btn.innerHTML = `${next === 'dark' ? ICONS.sun : ICONS.moon}<span>${next === 'dark' ? 'Light' : 'Dark'}</span>`;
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
