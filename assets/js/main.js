(async () => {
  if (!globalThis.PORTFOLIO_DATA) {
    await import('./data.js');
  }
  const DATA = globalThis.PORTFOLIO_DATA;
  const SHARED = DATA.shared;

  const h = (tag, attrs = {}, children = []) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'text') el.textContent = String(v);
      else if (k === 'className') el.className = v;
      else if (k === 'hidden') el.hidden = Boolean(v);
      else if (k.startsWith('data-')) el.setAttribute(k, String(v));
      else el.setAttribute(k, v === true ? '' : String(v));
    }
    (Array.isArray(children) ? children : [children]).forEach((c) => {
      if (c === null || c === undefined || c === false) return;
      el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
    return el;
  };

  const svgEl = (tag, attrs = {}, children = []) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) el.setAttribute(k, String(v));
    }
    (Array.isArray(children) ? children : [children]).forEach((c) => {
      if (c) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return el;
  };

  const resolveInitialLang = () => {
    try {
      const q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'vi') return q;
    } catch {}
    if (document.documentElement.lang === 'en') return 'en';
    try {
      const saved = localStorage.getItem('portfolio-lang');
      if (saved === 'en' || saved === 'vi') return saved;
    } catch {}
    return 'vi';
  };

  let currentLang = resolveInitialLang();
  let activeExpIdx = 0;
  let activeProjIdx = 0;
  let activeRepoIdx = 0;
  let activeSkillIdx = 0;
  let activeCluster = 'all';

  const reduceQuery = matchMedia('(prefers-reduced-motion: reduce)');
  let reduceMotion = reduceQuery.matches;

  const isDarkMode = () => {
    const m = document.documentElement.dataset.mode;
    if (m === 'dark') return true;
    if (m === 'light') return false;
    return matchMedia('(prefers-color-scheme: dark)').matches;
  };

  const formatCount = (val, decimals, suffix = '') => {
    const s = decimals > 0
      ? val.toFixed(decimals).replace('.', currentLang === 'vi' ? ',' : '.')
      : Math.round(val).toLocaleString(currentLang === 'vi' ? 'vi-VN' : 'en-US');
    return s + suffix;
  };

  const animateCount = (el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) {
      el.textContent = formatCount(target, decimals, suffix);
      return;
    }
    const dur = 760;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = formatCount(target * ease, decimals, suffix);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = formatCount(target, decimals, suffix);
    };
    requestAnimationFrame(step);
  };

  const makeWordmarkSvg = () => svgEl('svg', { class: 'wordmark__mark', width: 20, height: 20, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': 'true' }, [
    svgEl('rect', { x: 2, y: 2, width: 6, height: 6, stroke: 'currentColor', 'stroke-width': 1.5 }),
    svgEl('rect', { x: 12, y: 12, width: 6, height: 6, fill: 'currentColor' }),
    svgEl('path', { d: 'M12 5h6M5 12v6', stroke: 'currentColor', 'stroke-width': 1.5 })
  ]);

  const makeModeSvg = () => svgEl('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.75, 'aria-hidden': 'true' }, [
    svgEl('circle', { cx: 12, cy: 12, r: 4 }),
    svgEl('path', { d: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41' })
  ]);

  const makeControlsGroup = (t) => [
    h('div', { className: 'seg-switch', role: 'group', 'aria-label': t.ui.langGroupAria }, [
      h('button', { type: 'button', 'data-set-lang': 'vi', 'aria-pressed': String(currentLang === 'vi'), text: 'Việt' }),
      h('button', { type: 'button', 'data-set-lang': 'en', 'aria-pressed': String(currentLang === 'en'), text: 'Eng' })
    ]),
    h('button', { className: 'mode-btn', type: 'button', 'data-toggle-mode': '', 'aria-label': t.ui.modeAria, 'aria-pressed': String(isDarkMode()) }, [
      makeModeSvg(),
      h('span', { 'data-mode-label': '', text: isDarkMode() ? t.ui.modeToLight : t.ui.modeToDark })
    ])
  ];

  const makeChips = (tags = []) => h('ul', { className: 'stack-chips' }, tags.map((tag) =>
    h('li', { className: 'stack-chip', text: tag })
  ));

  const makeArchDiagram = (item) => h('div', { className: 'arch-diagram' }, [
    svgEl('svg', { viewBox: '0 0 540 76', role: 'img', 'aria-label': item.svgAria }, [
      ...item.svgLines.map(([x1, x2]) => svgEl('line', {
        x1, y1: 38, x2, y2: 38, stroke: 'var(--color-signal)', 'stroke-width': 1.5, class: 'arch-flow-line'
      })),
      svgEl('circle', { cx: item.packetStartX, cy: 38, r: 3.5, fill: 'var(--color-signal)', class: 'arch-packet' }),
      svgEl('circle', { cx: item.packetStartX, cy: 38, r: 2.4, fill: 'var(--color-ink)', class: 'arch-packet arch-packet--trail' }),
      ...item.svgBoxes.flatMap((b) => [
        svgEl('rect', {
          x: b.x, y: 16, width: b.w, height: 44, rx: 4,
          fill: 'var(--color-paper-2)', stroke: b.highlight ? 'var(--color-signal)' : 'var(--color-rule-2)'
        }),
        svgEl('text', {
          x: b.x + b.w / 2, y: 42, 'text-anchor': 'middle',
          fill: b.highlight ? 'var(--color-signal)' : 'var(--color-ink)', 'font-size': 11,
          'font-family': 'var(--font-mono)'
        }, b.label)
      ])
    ])
  ]);

  const makeGithubSvg = () => svgEl('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' }, [
    svgEl('path', { d: 'M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.36 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z' })
  ]);

  let cloudController = null;
  let cachedThree = null;
  let tickerState = { seen: true, hover: false, focus: false, held: reduceMotion };

  const renderPage = () => {
    const t = DATA[currentLang] || DATA.vi;
    document.documentElement.lang = currentLang;
    document.title = t.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.meta.description);

    if (cloudController && cloudController.dispose) {
      cloudController.dispose();
      cloudController = null;
    }

    const mount = document.getElementById('app-root');
    mount.textContent = '';

    // Skip & spine
    mount.appendChild(h('a', { className: 'skip', href: '#main', text: t.ui.skip }));
    mount.appendChild(h('div', { className: 'spine', 'aria-hidden': 'true' }));

    // Header (3.0)
    const header = h('header', { className: 'nav-wrap' }, [
      h('div', { className: 'container' }, [
        h('nav', { className: 'nav', 'aria-label': t.ui.navAria }, [
          h('a', { className: 'wordmark', href: '#top', 'aria-label': t.ui.homeAria }, [
            makeWordmarkSvg(),
            h('span', { text: SHARED.brandName })
          ]),
          h('ul', { className: 'nav__links' }, t.nav.map((n) => h('li', {}, h('a', { href: n.href, text: n.label })))),
          h('div', { className: 'nav__right' }, [
            h('div', { className: 'nav__tools' }, [
              ...makeControlsGroup(t),
              h('a', { className: 'btn btn--line btn--quiet nav__cta', href: SHARED.cvUrl, target: '_blank', rel: 'noopener', download: 'Nguyen-Phan-Anh-Duc-AI-Engineer.pdf', text: t.ui.downloadCv })
            ]),
            h('a', { className: 'btn btn--line nav__mobile-cv', href: SHARED.cvUrl, target: '_blank', rel: 'noopener', download: 'Nguyen-Phan-Anh-Duc-AI-Engineer.pdf', text: t.ui.downloadCvShort }),
            h('button', { className: 'btn btn--quiet nav__menu-btn', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'mobile-nav', text: t.ui.menuLabel })
          ])
        ])
      ]),
      h('div', { className: 'nav-drawer', id: 'mobile-nav', hidden: true }, [
        h('div', { className: 'container' }, [
          h('ul', {}, t.nav.map((n) => h('li', {}, h('a', { href: n.href, text: n.label })))),
          h('div', { className: 'nav-drawer__tools' }, [
            ...makeControlsGroup(t),
            h('a', { className: 'btn btn--line', href: `mailto:${SHARED.email}`, text: t.navEmailLabel })
          ])
        ])
      ])
    ]);
    mount.appendChild(header);

    // Hero Section (3.1 — 7-second scan)
    const curCallout = t.hero.callouts[activeCluster] || t.hero.callouts.all;
    const heroSection = h('section', { className: 'hero', 'aria-labelledby': 'hero-title' }, [
      h('div', { className: 'container' }, [
        h('div', { className: 'hero__grid' }, [
          h('div', { className: 'hero__copy' }, [
            h('h1', { id: 'hero-title' }, [
              h('span', { className: 'hero__identity', text: t.hero.identity }),
              h('span', { className: 'hero__headline', text: t.hero.title })
            ]),
            h('p', { className: 'lead', 'data-reveal': '', style: '--i:1', text: t.hero.lead }),
            h('div', { className: 'hero__actions', 'data-reveal': '', style: '--i:2' }, [
              h('a', { className: 'btn btn--primary', href: `mailto:${SHARED.email}`, text: t.hero.ctaPrimary }),
              h('a', { className: 'btn btn--line', href: '#projects', text: t.hero.ctaSecondary }),
              h('a', { className: 'icon-btn', href: SHARED.githubUrl, target: '_blank', rel: 'noopener', 'aria-label': t.ui.githubIconAria }, makeGithubSvg())
            ]),
            h('dl', { className: 'hero__metrics ticks', 'data-reveal': '', style: '--i:3' }, t.hero.metrics.map((m) =>
              h('div', {}, [
                h('dt', { text: m.label }),
                h('dd', { className: 'num' }, [
                  h('span', { 'data-count': m.count, 'data-decimals': m.decimals, 'data-suffix': m.suffix, text: m.value })
                ])
              ])
            ))
          ]),
          h('figure', { className: 'cloud-stage', 'data-loop': '', 'data-reveal': '', style: '--i:2' }, [
            h('div', { className: 'cloud-stage__viewport' }, [
              h('img', {
                className: 'cloud-fallback-img', id: 'cloud-fallback-img',
                src: isDarkMode() ? SHARED.cloudFallbackDark : SHARED.cloudFallbackLight,
                width: SHARED.cloudWidth, height: SHARED.cloudHeight,
                alt: t.hero.fallbackAlt, fetchpriority: 'high', decoding: 'async'
              }),
              h('canvas', { className: 'cloud-stage__canvas', id: 'embedding-cloud', role: 'img', 'aria-label': t.hero.canvasAria }),
              svgEl('svg', { class: 'callout-svg', id: 'callout-svg', 'aria-hidden': 'true' }, [
                svgEl('polyline', { id: 'leader-line-1', fill: 'none', stroke: 'var(--color-rule-2)', 'stroke-width': 1 }),
                svgEl('circle', { id: 'leader-dot-1', r: 3, fill: 'var(--color-ink)' }),
                svgEl('polyline', { id: 'leader-line-2', fill: 'none', stroke: 'var(--color-signal)', 'stroke-width': 1 }),
                svgEl('circle', { id: 'leader-dot-2', r: 3, fill: 'var(--color-signal)' })
              ]),
              h('div', { className: 'callout callout--rag', id: 'callout-primary' }, [
                h('span', { className: 'callout__name', text: curCallout.pName }),
                h('span', { className: 'callout__val num', text: curCallout.pVal })
              ]),
              h('div', { className: 'callout callout--ft', id: 'callout-secondary' }, [
                h('span', { className: 'callout__name', text: curCallout.sName }),
                h('span', { className: 'callout__val num', text: curCallout.sVal })
              ])
            ]),
            h('div', { className: 'cloud-mobile-readout', 'aria-hidden': 'true' }, [
              h('div', {}, [
                h('span', { className: 'cloud-mobile-readout__name', id: 'mob-p-name', text: curCallout.pName }),
                h('span', { className: 'cloud-mobile-readout__val', id: 'mob-p-val', text: curCallout.pVal })
              ]),
              h('div', {}, [
                h('span', { className: 'cloud-mobile-readout__name', id: 'mob-s-name', text: curCallout.sName }),
                h('span', { className: 'cloud-mobile-readout__val', id: 'mob-s-val', text: curCallout.sVal })
              ])
            ]),
            h('figcaption', { className: 'cloud-stage__controls' }, [
              h('div', { className: 'cloud-layers', role: 'group', 'aria-label': t.hero.clustersAria }, t.hero.clusters.map((cl, idx) =>
                h('button', { className: 'layer-btn', type: 'button', 'data-cluster': cl.id, 'aria-pressed': String(activeCluster === cl.id), tabindex: (activeCluster === cl.id || (activeCluster === 'all' && idx === 0)) ? '0' : undefined }, [
                  h('span', { className: 'layer-btn__swatch', 'aria-hidden': 'true' }),
                  h('span', { text: cl.label })
                ])
              )),
              h('button', { className: 'btn btn--quiet', type: 'button', 'data-loop-toggle': '', 'aria-pressed': String(!reduceMotion), text: t.ui.pause })
            ])
          ])
        ])
      ])
    ]);

    // Ticker
    const tickerBand = h('div', { className: 'ticker-band', 'data-loop': '', 'aria-label': t.ui.tickerAria }, [
      h('div', { className: 'container ticker-wrap' }, [
        h('div', { className: 'ticker-viewport' }, [
          h('div', { className: 'ticker-track' }, [
            h('ul', { className: 'ticker-list' }, SHARED.tickerItems.map((it) => h('li', { text: it }))),
            h('ul', { className: 'ticker-list', 'aria-hidden': 'true' }, SHARED.tickerItems.map((it) => h('li', { text: it })))
          ])
        ]),
        h('button', { className: 'btn btn--quiet', type: 'button', 'data-loop-toggle': '', text: tickerState.held ? t.ui.play : t.ui.pause })
      ])
    ]);

    // 1. Experience
    const expSection = h('section', { className: 'sec--exp', id: 'experience', 'aria-labelledby': 'exp-title' }, [
      h('div', { className: 'container' }, [
        h('div', { className: 'sec__head', 'data-reveal': '', style: '--i:0' }, [
          h('h2', { id: 'exp-title', text: t.experience.heading }),
          h('p', { className: 'lead', text: t.experience.lead })
        ]),
        h('div', { className: 'exp-split' }, [
          h('aside', { className: 'exp-meta', 'data-reveal': '', style: '--i:1' }, [
            h('dl', { className: 'exp-meta__list' }, t.experience.meta.map((row) =>
              h('div', {}, [
                h('dt', { text: row.label }),
                h('dd', { className: row.num ? 'num' : '', text: row.value })
              ])
            ))
          ]),
          h('div', { className: 'inspector ticks', 'data-switch': 'exp', 'data-reveal': '', style: '--i:2' }, [
            h('div', { className: 'tablist', role: 'tablist', 'aria-label': t.experience.tabsAria }, [
              ...t.experience.tabs.map((tab, i) =>
                h('button', {
                  className: 'layer-btn', type: 'button', role: 'tab',
                  'aria-selected': String(i === activeExpIdx), 'aria-controls': tab.panelId,
                  id: tab.id, tabindex: i === activeExpIdx ? undefined : '-1'
                }, [
                  h('span', { className: 'layer-btn__swatch', 'aria-hidden': 'true' }),
                  h('span', { text: tab.tabLabel })
                ])
              ),
              h('span', { className: 'tab-glider', 'aria-hidden': 'true' })
            ]),
            ...t.experience.tabs.map((tab, i) =>
              h('section', { className: 'panel', role: 'tabpanel', id: tab.panelId, 'aria-labelledby': tab.id, hidden: i !== activeExpIdx }, [
                h('div', { className: 'panel__head' }, [
                  h('h3', { text: tab.heading }),
                  h('span', { className: 'panel__stat', text: tab.stat })
                ]),
                makeArchDiagram(tab),
                h('ul', { className: 'panel__list' }, tab.bullets.map((b) => h('li', { text: b }))),
                makeChips(tab.tags)
              ])
            )
          ])
        ])
      ])
    ]);

    // 2. Projects (7-part structured case study)
    const lb = t.projects.labels;
    const projSection = h('section', { className: 'sec--l', id: 'projects', 'aria-labelledby': 'proj-title' }, [
      h('div', { className: 'container' }, [
        h('div', { className: 'sec__head', 'data-reveal': '', style: '--i:0' }, [
          h('h2', { id: 'proj-title', text: t.projects.heading }),
          h('p', { className: 'lead', text: t.projects.lead })
        ]),
        h('div', { className: 'case-split', 'data-switch': 'proj' }, [
          h('div', { className: 'case-detail ticks', 'data-reveal': '', style: '--i:1' }, t.projects.items.map((item, i) => {
            const hasLinks = Boolean(item.repoUrl || item.demoUrl);
            return h('section', { className: 'panel', role: 'tabpanel', id: item.panelId, 'aria-labelledby': item.id, hidden: i !== activeProjIdx }, [
              h('h3', { text: item.heading }),
              h('div', { className: 'case-study-grid' }, [
                h('div', { className: 'case-block' }, [
                  h('span', { className: 'case-label', text: lb.problem }),
                  h('p', { text: item.problem })
                ]),
                h('div', { className: 'case-block' }, [
                  h('span', { className: 'case-label', text: lb.approach }),
                  h('p', { text: item.approach })
                ]),
                h('div', { className: 'case-block' }, [
                  h('span', { className: 'case-label', text: lb.arch }),
                  makeArchDiagram(item)
                ]),
                h('div', { className: 'case-block' }, [
                  h('span', { className: 'case-label', text: lb.results }),
                  h('dl', { className: 'case-detail__metrics' }, item.results.map((r) =>
                    h('div', {}, [
                      h('dt', { text: r.label }),
                      h('dd', { className: 'num', text: r.value })
                    ])
                  ))
                ]),
                item.previewImg ? h('figure', { className: 'case-preview' }, [
                  h('img', { src: item.previewImg, width: 720, height: 480, alt: item.heading, loading: 'lazy' })
                ]) : null,
                h('div', { className: 'case-block' }, [
                  h('span', { className: 'case-label', text: lb.limits }),
                  h('p', { text: item.limits })
                ]),
                h('div', { className: 'case-block' }, [
                  h('span', { className: 'case-label', text: lb.stack }),
                  makeChips(item.tags)
                ])
              ]),
              hasLinks ? h('div', { className: 'case-detail__foot' }, [
                h('div', { className: 'case-links' }, [
                  item.repoUrl ? h('a', { className: 'btn btn--line btn--quiet', href: item.repoUrl, target: '_blank', rel: 'noopener', text: lb.repoLink }) : null,
                  item.demoUrl ? h('a', { className: 'btn btn--line btn--quiet', href: item.demoUrl, target: '_blank', rel: 'noopener', text: lb.demoLink }) : null
                ])
              ]) : null
            ]);
          })),
          h('div', { className: 'case-nav', role: 'tablist', 'aria-label': t.projects.tabsAria, 'data-reveal': '', style: '--i:2' }, t.projects.items.map((item, i) =>
            h('button', {
              className: 'case-row', type: 'button', role: 'tab',
              'aria-selected': String(i === activeProjIdx), 'aria-controls': item.panelId,
              id: item.id, tabindex: i === activeProjIdx ? undefined : '-1'
            }, [
              h('span', { className: 'case-row__title', text: item.rowTitle }),
              h('span', { className: `case-row__meta${item.rowMetaNum ? ' num' : ''}`, text: item.rowMeta })
            ])
          ))
        ])
      ])
    ]);

    // 3. Repos
    const reposSection = h('section', { className: 'sec--band', id: 'repos', 'aria-labelledby': 'repos-title' }, [
      h('div', { className: 'container' }, [
        h('div', { className: 'sec__head sec__head--stack', 'data-reveal': '', style: '--i:0' }, [
          h('h2', { id: 'repos-title', text: t.repos.heading }),
          h('p', { className: 'lead', text: SHARED.githubHandle })
        ]),
        h('div', { className: 'repo-controls', 'data-switch': 'repos', 'data-reveal': '', style: '--i:1' }, [
          h('div', { className: 'cloud-layers', role: 'tablist', 'aria-label': t.repos.tabsAria }, t.repos.groups.map((grp, i) =>
            h('button', {
              className: 'layer-btn', type: 'button', role: 'tab',
              'aria-selected': String(i === activeRepoIdx), 'aria-controls': grp.panelId,
              id: grp.id, tabindex: i === activeRepoIdx ? undefined : '-1'
            }, [
              h('span', { className: 'layer-btn__swatch', 'aria-hidden': 'true' }),
              h('span', { text: grp.label })
            ])
          )),
          h('a', { className: 'btn btn--line btn--quiet', href: SHARED.githubReposUrl, target: '_blank', rel: 'noopener', text: t.ui.openGithub })
        ]),
        ...t.repos.groups.map((grp, i) =>
          h('div', { role: 'tabpanel', id: grp.panelId, 'aria-labelledby': grp.id, hidden: i !== activeRepoIdx }, [
            h('div', { className: 'repo-table-wrap' }, [
              h('table', { className: 'repo-table' }, [
                h('thead', {}, h('tr', {}, t.repos.columns.map((c) => h('th', { scope: 'col', text: c })))),
                h('tbody', {}, grp.rows.map((r) =>
                  h('tr', {}, [
                    h('td', { className: 'repo-name' }, h('a', { href: r.url, target: '_blank', rel: 'noopener', text: r.name })),
                    h('td', { text: r.purpose }),
                    h('td', { text: r.stack }),
                    h('td', { className: `repo-vis${r.priv ? ' repo-vis--private' : ''}`, text: r.vis })
                  ])
                ))
              ])
            ])
          ])
        )
      ])
    ]);

    // 4. Skills
    const skillsSection = h('section', { className: 'sec--m', id: 'skills', 'aria-labelledby': 'skills-title' }, [
      h('div', { className: 'container' }, [
        h('div', { className: 'sec__head', 'data-reveal': '', style: '--i:0' }, [
          h('h2', { id: 'skills-title', text: t.skills.heading }),
          h('p', { className: 'lead', text: t.skills.lead })
        ]),
        h('div', { className: 'skills-split' }, [
          h('div', { className: 'skills-main' }, [
            h('div', { 'data-switch': 'skills', 'data-reveal': '', style: '--i:1' }, [
              h('div', { className: 'cloud-layers', role: 'tablist', 'aria-label': t.skills.tabsAria }, t.skills.tabs.map((tab, i) =>
                h('button', {
                  className: 'layer-btn', type: 'button', role: 'tab',
                  'aria-selected': String(i === activeSkillIdx), 'aria-controls': tab.panelId,
                  id: tab.id, tabindex: i === activeSkillIdx ? undefined : '-1'
                }, [
                  h('span', { className: 'layer-btn__swatch', 'aria-hidden': 'true' }),
                  h('span', { text: tab.label })
                ])
              )),
              ...t.skills.tabs.map((tab, i) =>
                h('div', { role: 'tabpanel', id: tab.panelId, 'aria-labelledby': tab.id, hidden: i !== activeSkillIdx }, [
                  h('table', { className: 'skills-table' }, [
                    h('tbody', {}, tab.rows.map((r) =>
                      h('tr', {}, [
                        h('th', { scope: 'row', text: r.k }),
                        h('td', { text: r.v })
                      ])
                    ))
                  ])
                ])
              )
            ]),
            h('dl', { className: 'edu-rows', 'data-reveal': '', style: '--i:2' }, t.skills.edu.map((e) =>
              h('div', {}, [
                h('dt', { text: e.k }),
                h('dd', { text: e.v })
              ])
            ))
          ]),
          h('div', { className: 'bench-col', 'data-reveal': '', style: '--i:2' }, [
            h('div', {}, [
              h('figure', { className: 'photo ticks', 'data-slot': 'bench', 'data-alt': t.skills.photoSlotAlt }, [
                h('img', {
                  src: SHARED.photoSrc, width: SHARED.photoWidth, height: SHARED.photoHeight,
                  alt: t.skills.photoAlt, style: 'object-position: 60% 50%', loading: 'lazy'
                })
              ]),
              h('p', { className: 'caption', text: t.skills.photoCaption })
            ])
          ])
        ])
      ])
    ]);

    // 5. Contact
    const contactSection = h('section', { className: 'contact-wrap', id: 'contact', 'aria-labelledby': 'contact-title' }, [
      h('div', { className: 'container' }, [
        h('div', { className: 'contact-grid' }, [
          h('div', { className: 'contact-copy', 'data-reveal': '', style: '--i:0' }, [
            h('h2', { id: 'contact-title', text: t.contact.heading }),
            h('p', { className: 'lead', text: t.contact.lead }),
            h('div', { className: 'hero__actions' }, [
              h('a', { className: 'btn btn--primary', href: `mailto:${SHARED.email}`, text: t.contact.ctaLabel })
            ])
          ]),
          h('div', { className: 'contact-rows', 'data-reveal': '', style: '--i:1' }, [
            h('div', { className: 'contact-row' }, [
              h('div', { className: 'contact-row__info' }, [
                h('span', { className: 'contact-row__label', text: 'Email' }),
                h('a', { className: 'contact-row__val', href: `mailto:${SHARED.email}`, text: SHARED.email })
              ]),
              h('button', { className: 'btn btn--quiet', type: 'button', 'data-copy': SHARED.email, text: t.ui.copy })
            ]),
            h('div', { className: 'contact-row' }, [
              h('div', { className: 'contact-row__info' }, [
                h('span', { className: 'contact-row__label', text: t.contact.phoneLabel }),
                h('a', { className: 'contact-row__val num', href: SHARED.phoneHref, text: SHARED.phoneDisplay })
              ]),
              h('button', { className: 'btn btn--quiet', type: 'button', 'data-copy': SHARED.phoneDisplay.replace(/\s+/g, ''), text: t.ui.copy })
            ]),
            h('div', { className: 'contact-row' }, [
              h('div', { className: 'contact-row__info' }, [
                h('span', { className: 'contact-row__label', text: 'GitHub' }),
                h('span', { className: 'contact-row__val', text: SHARED.githubHandle })
              ]),
              h('a', { className: 'btn btn--quiet', href: SHARED.githubUrl, target: '_blank', rel: 'noopener', text: t.ui.openProfile })
            ]),
            h('div', { className: 'contact-row' }, [
              h('div', { className: 'contact-row__info' }, [
                h('span', { className: 'contact-row__label', text: t.contact.locLabel }),
                h('span', { className: 'contact-row__val', text: t.contact.locValue })
              ])
            ])
          ])
        ])
      ])
    ]);

    const mainEl = h('main', { id: 'main' }, [
      heroSection, tickerBand, expSection, projSection, reposSection, skillsSection, contactSection
    ]);
    mount.appendChild(mainEl);

    // Footer
    const footer = h('footer', { className: 'footer' }, [
      h('div', { className: 'container' }, [
        h('div', { className: 'footer__grid' }, [
          h('div', { className: 'footer__colophon' }, [
            h('a', { className: 'wordmark', href: '#top' }, [
              makeWordmarkSvg(),
              h('span', { text: SHARED.brandName })
            ]),
            h('p', { text: t.footer.location })
          ]),
          h('ul', { className: 'footer__links' }, t.nav.map((n) => h('li', {}, h('a', { href: n.href, text: n.label }))))
        ]),
        h('p', { className: 'footer__credits' }, [
          h('span', { text: `${t.ui.footerUpdatedLabel} ${t.ui.footerUpdatedValue}` })
        ])
      ])
    ]);
    mount.appendChild(footer);

    wireInteractions();
  };

  const wireInteractions = () => {
    const t = DATA[currentLang] || DATA.vi;

    const navWrap = document.querySelector('.nav-wrap');
    const syncScrollHeader = () => {
      if (navWrap) navWrap.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    syncScrollHeader();
    window.addEventListener('scroll', syncScrollHeader, { passive: true });

    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.setLang;
        if (nextLang === currentLang) return;
        currentLang = nextLang;
        try { localStorage.setItem('portfolio-lang', currentLang); } catch {}
        try {
          const url = new URL(location.href);
          url.searchParams.set('lang', currentLang);
          history.replaceState(null, '', url.toString());
        } catch {}
        renderPage();
        document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
      });
    });

    document.querySelectorAll('[data-toggle-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = isDarkMode() ? 'light' : 'dark';
        document.documentElement.dataset.mode = next;
        try { localStorage.setItem('portfolio-mode', next); } catch {}
        const dict = DATA[currentLang].ui;
        const dark = next === 'dark';
        document.querySelectorAll('[data-mode-label]').forEach((el) => {
          el.textContent = dark ? dict.modeToLight : dict.modeToDark;
        });
        document.querySelectorAll('[data-toggle-mode]').forEach((b) => {
          b.setAttribute('aria-pressed', String(dark));
        });
        const fbImg = document.getElementById('cloud-fallback-img');
        if (fbImg) fbImg.src = dark ? SHARED.cloudFallbackDark : SHARED.cloudFallbackLight;
        if (cloudController) cloudController.refreshPalette();
      });
    });

    const menuBtn = document.querySelector('.nav__menu-btn');
    const drawer = document.getElementById('mobile-nav');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const open = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', String(!open));
        drawer.hidden = open;
      });
      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          menuBtn.setAttribute('aria-expanded', 'false');
          drawer.hidden = true;
        });
      });
    }

    const reveals = document.querySelectorAll('[data-reveal]');
    const revealAboveFold = () => {
      reveals.forEach((el) => {
        if (el.classList.contains('is-in')) return;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
          el.classList.add('is-in');
          el.querySelectorAll('[data-count]').forEach(animateCount);
        }
      });
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            revealAboveFold();
            io.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -4% 0px' });
      reveals.forEach((el) => io.observe(el));
      window.addEventListener('scroll', revealAboveFold, { passive: true });
      window.addEventListener('hashchange', () => setTimeout(revealAboveFold, 60));

      const navLinks = [...document.querySelectorAll('.nav__links a[href^="#"]')];
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          if (e.target.classList.contains('hero')) {
            navLinks.forEach((a) => a.removeAttribute('aria-current'));
            return;
          }
          const id = '#' + e.target.id;
          navLinks.forEach((a) => {
            if (a.getAttribute('href') === id) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-28% 0px -55% 0px' });
      document.querySelectorAll('.hero, main > section[id]').forEach((s) => spy.observe(s));
    } else {
      reveals.forEach((el) => {
        el.classList.add('is-in');
        el.querySelectorAll('[data-count]').forEach(animateCount);
      });
    }

    document.querySelectorAll('[data-switch]').forEach((root) => {
      const kind = root.dataset.switch;
      const tabs = [...root.querySelectorAll('[role="tab"]')];
      const glider = root.querySelector('.tab-glider');
      const positionGlider = (tab) => {
        if (!glider || !tab) return;
        const pr = glider.parentElement.getBoundingClientRect();
        const tr = tab.getBoundingClientRect();
        if (!tr.width) return;
        glider.style.transform = `translateX(${tr.left - pr.left}px) scaleX(${tr.width / 100})`;
      };
      const selectTab = (tab, idx) => {
        if (kind === 'exp') activeExpIdx = idx;
        else if (kind === 'proj') activeProjIdx = idx;
        else if (kind === 'repos') activeRepoIdx = idx;
        else if (kind === 'skills') activeSkillIdx = idx;

        tabs.forEach((tb) => {
          const active = tb === tab;
          tb.setAttribute('aria-selected', String(active));
          tb.tabIndex = active ? 0 : -1;
          const panel = document.getElementById(tb.getAttribute('aria-controls'));
          if (panel) panel.hidden = !active;
        });
        positionGlider(tab);
      };
      const initial = tabs.find((tb) => tb.getAttribute('aria-selected') === 'true') || tabs[0];
      if (glider && initial) {
        requestAnimationFrame(() => positionGlider(initial));
        window.addEventListener('resize', () => {
          const cur = tabs.find((tb) => tb.getAttribute('aria-selected') === 'true');
          if (cur) positionGlider(cur);
        });
      }
      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => selectTab(tab, idx));
        tab.addEventListener('keydown', (e) => {
          let nextIdx = -1;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIdx = (idx + 1) % tabs.length;
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIdx = (idx - 1 + tabs.length) % tabs.length;
          if (nextIdx >= 0) {
            e.preventDefault();
            selectTab(tabs[nextIdx], nextIdx);
            tabs[nextIdx].focus();
          }
        });
      });
    });

    const ticker = document.querySelector('.ticker-band[data-loop]');
    if (ticker) {
      const btn = ticker.querySelector('[data-loop-toggle]');
      const sync = () => {
        const run = tickerState.seen && !tickerState.hover && !tickerState.focus && !tickerState.held;
        ticker.classList.toggle('is-running', run);
        const dict = DATA[currentLang].ui;
        if (btn) btn.textContent = tickerState.held ? dict.play : dict.pause;
      };
      if (btn) btn.addEventListener('click', () => { tickerState.held = !tickerState.held; sync(); });
      [['pointerenter', 'hover', true], ['pointerleave', 'hover', false], ['focusin', 'focus', true], ['focusout', 'focus', false]]
        .forEach(([ev, k, v]) => ticker.addEventListener(ev, () => { tickerState[k] = v; sync(); }));
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => { tickerState.seen = e.isIntersecting; sync(); }).observe(ticker);
      }
      sync();
    }

    document.querySelectorAll('[data-copy]').forEach((btn) => {
      let timer = null;
      btn.addEventListener('click', async () => {
        const val = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(val);
          btn.textContent = DATA[currentLang].ui.copied;
          clearTimeout(timer);
          timer = setTimeout(() => { btn.textContent = DATA[currentLang].ui.copy; }, 2500);
        } catch {
          btn.textContent = val;
        }
      });
    });

    document.querySelectorAll('[data-slot] img').forEach((im) => {
      if (im.complete && !im.naturalWidth) im.remove();
      else im.addEventListener('error', () => im.remove(), { once: true });
    });

    initCloud();
  };

  const loadThreeLib = async () => {
    if (cachedThree) return cachedThree;
    if (globalThis.THREE) {
      cachedThree = globalThis.THREE;
      return cachedThree;
    }
    if (location.protocol !== 'file:') {
      const mod = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js');
      cachedThree = mod;
      return cachedThree;
    }
    await new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js';
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('Three.js load failed'));
      document.head.appendChild(s);
    });
    cachedThree = globalThis.THREE;
    return cachedThree;
  };

  const canUseThreeCloud = () => {
    if (reduceMotion || window.innerWidth < 768) return false;
    try {
      if (navigator.connection && navigator.connection.saveData) return false;
      if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return false;
      if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false;
    } catch {}
    return true;
  };

  const initCloud = () => {
    const canvas = document.getElementById('embedding-cloud');
    const stage = canvas && canvas.closest('[data-loop]');
    const toggleBtn = stage && stage.querySelector('[data-loop-toggle]');
    const fallbackImg = document.getElementById('cloud-fallback-img');
    if (!canvas || !stage || !toggleBtn) return;

    const calloutPrimary = document.getElementById('callout-primary');
    const calloutSecondary = document.getElementById('callout-secondary');
    const line1 = document.getElementById('leader-line-1');
    const dot1 = document.getElementById('leader-dot-1');
    const line2 = document.getElementById('leader-line-2');
    const dot2 = document.getElementById('leader-dot-2');
    const mobPName = document.getElementById('mob-p-name');
    const mobPVal = document.getElementById('mob-p-val');
    const mobSName = document.getElementById('mob-s-name');
    const mobSVal = document.getElementById('mob-s-val');

    const updateCallouts = () => {
      const langMap = DATA[currentLang].hero.callouts;
      const c = langMap[activeCluster] || langMap.all;
      if (calloutPrimary) {
        calloutPrimary.querySelector('.callout__name').textContent = c.pName;
        calloutPrimary.querySelector('.callout__val').textContent = c.pVal;
      }
      if (calloutSecondary) {
        calloutSecondary.querySelector('.callout__name').textContent = c.sName;
        calloutSecondary.querySelector('.callout__val').textContent = c.sVal;
      }
      if (mobPName) mobPName.textContent = c.pName;
      if (mobPVal) mobPVal.textContent = c.pVal;
      if (mobSName) mobSName.textContent = c.sName;
      if (mobSVal) mobSVal.textContent = c.sVal;
    };

    const clusterBtns = [...document.querySelectorAll('[data-cluster]')];
    const activateCluster = (btn) => {
      activeCluster = btn.dataset.cluster;
      clusterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      updateCallouts();
      if (!reduceMotion && cloudController && cloudController.onCluster) {
        cloudController.onCluster();
      }
      if (!reduceMotion) {
        [calloutPrimary, calloutSecondary].forEach((c) => {
          if (!c) return;
          c.classList.remove('is-flash');
          void c.offsetWidth;
          c.classList.add('is-flash');
        });
        [line1, line2].forEach((ln) => {
          if (!ln) return;
          ln.style.strokeDashoffset = '260';
          requestAnimationFrame(() => { ln.style.strokeDashoffset = '0'; });
        });
      }
    };
    clusterBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => activateCluster(btn));
      btn.addEventListener('keydown', (e) => {
        let next = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % clusterBtns.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + clusterBtns.length) % clusterBtns.length;
        if (next >= 0) {
          e.preventDefault();
          activateCluster(clusterBtns[next]);
          clusterBtns[next].focus();
        }
      });
    });

    if (!canUseThreeCloud()) {
      updateCallouts();
      if (fallbackImg) fallbackImg.classList.remove('is-hidden');
      return;
    }

    let initialized = false;
    let disposed = false;

    const startThree = async () => {
      if (initialized || disposed) return;
      initialized = true;
      let THREE;
      try {
        THREE = await loadThreeLib();
        if (!THREE || disposed) return;
      } catch {
        if (fallbackImg) fallbackImg.classList.remove('is-hidden');
        return;
      }

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
      } catch {
        if (fallbackImg) fallbackImg.classList.remove('is-hidden');
        return;
      }

      if (fallbackImg) fallbackImg.classList.add('is-hidden');

      const readPalette = () => {
        const s = getComputedStyle(document.documentElement);
        return {
          lo: new THREE.Color(s.getPropertyValue('--point-lo').trim() || '#B5AEA0'),
          mid: new THREE.Color(s.getPropertyValue('--point-mid').trim() || '#555E61'),
          hi: new THREE.Color(s.getPropertyValue('--point-hi').trim() || '#161A1B'),
          sig: new THREE.Color(s.getPropertyValue('--color-signal').trim() || '#0C6F73')
        };
      };
      let pal = readPalette();

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.1, 20);
      camera.position.set(0, 0.45, 3.25);

      const dotTex = (() => {
        const c = document.createElement('canvas');
        c.width = 32; c.height = 32;
        const g = c.getContext('2d');
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(16, 16, 13, 0, Math.PI * 2); g.fill();
        const tx = new THREE.CanvasTexture(c);
        return tx;
      })();

      let seed = 9187;
      const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      const gauss = () => Math.sqrt(-2 * Math.log(Math.max(1e-6, rand()))) * Math.cos(2 * Math.PI * rand());

      const meta = [];
      for (let i = 0; i < 1050; i++) {
        const th = (i / 1050) * Math.PI * 2 + gauss() * 0.05, r = 0.68 + gauss() * 0.065;
        meta.push({ cl: 'rag', x: Math.cos(th) * r - 0.1, y: -0.16 + Math.sin(th * 2) * 0.1 + gauss() * 0.03, z: Math.sin(th) * r });
      }
      for (let i = 0; i < 810; i++) {
        const l = (i % 3) - 1, gx = ((i % 27) / 26 - 0.5) * 0.84 + gauss() * 0.01, gz = ((Math.floor(i / 27) % 10) / 9 - 0.5) * 0.6 + gauss() * 0.01;
        meta.push({ cl: 'ft', x: gx + 0.3, y: l * 0.16 + 0.18, z: gz - 0.14 });
      }
      for (let i = 0; i < 740; i++) {
        const u = (rand() - 0.5) * 1.18, v = (rand() - 0.5) * 0.88;
        meta.push({ cl: 'cv', x: u - 0.06, y: -0.46 + (u * u + v * v) * 0.34, z: v + 0.1 });
      }
      for (let i = 0; i < 600; i++) {
        const u = ((i % 30) / 29 - 0.5) * 1.46, v = (Math.floor(i / 30) / 19 - 0.5) * 1.14;
        meta.push({ cl: 'web', x: u, y: 0.45 + gauss() * 0.008, z: v });
      }

      const N = meta.length;
      const basePos = new Float32Array(N * 3);
      const posArr = new Float32Array(N * 3);
      const colArr = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        basePos[i * 3] = meta[i].x; basePos[i * 3 + 1] = -meta[i].y; basePos[i * 3 + 2] = meta[i].z;
        posArr[i * 3] = basePos[i * 3]; posArr[i * 3 + 1] = basePos[i * 3 + 1]; posArr[i * 3 + 2] = basePos[i * 3 + 2];
      }

      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      geom.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
      const mat = new THREE.PointsMaterial({ size: 0.038, vertexColors: true, map: dotTex, transparent: true, alphaTest: 0.3, sizeAttenuation: true });
      const cloudGroup = new THREE.Group();
      const cloudMesh = new THREE.Points(geom, mat);
      cloudGroup.add(cloudMesh);
      scene.add(cloudGroup);

      const satN = 32;
      const satPos = new Float32Array(satN * 3);
      const satData = Array.from({ length: satN }, (_, i) => ({
        phase: (i / satN) * Math.PI * 2, speed: 0.72 + (i % 4) * 0.24, radius: 0.8 + (i % 5) * 0.085, elev: ((i % 7) - 3) * 0.14
      }));
      const satGeom = new THREE.BufferGeometry();
      satGeom.setAttribute('position', new THREE.BufferAttribute(satPos, 3));
      const satMat = new THREE.PointsMaterial({ size: 0.056, color: pal.sig, map: dotTex, transparent: true, alphaTest: 0.3, sizeAttenuation: true });
      const satMesh = new THREE.Points(satGeom, satMat);
      cloudGroup.add(satMesh);

      const anchorCoords = {
        all: { a1: new THREE.Vector3(-0.46, 0.2, 0.44), a2: new THREE.Vector3(0.46, -0.24, -0.22) },
        rag: { a1: new THREE.Vector3(-0.52, 0.22, 0.38), a2: new THREE.Vector3(0.28, 0.14, -0.44) },
        ft: { a1: new THREE.Vector3(0.16, -0.02, 0.08), a2: new THREE.Vector3(0.56, -0.34, -0.28) },
        cv: { a1: new THREE.Vector3(-0.34, 0.41, 0.28), a2: new THREE.Vector3(0.24, 0.38, -0.14) }
      };
      const cameraTargets = {
        all: { yaw: 0.58, pitch: 0.24, zoom: 3.1 },
        rag: { yaw: 1.16, pitch: 0.32, zoom: 2.75 },
        ft: { yaw: -0.14, pitch: 0.14, zoom: 2.7 },
        cv: { yaw: 0.78, pitch: 0.58, zoom: 2.75 }
      };

      const recolor = (sweepX) => {
        for (let i = 0; i < N; i++) {
          const m = meta[i], x = posArr[i * 3];
          let c = m.y < 0 ? pal.mid : pal.lo;
          if (activeCluster !== 'all') c = m.cl === activeCluster ? pal.sig : pal.lo;
          else if (Math.abs(x - sweepX) < 0.18) c = pal.sig;
          colArr[i * 3] = c.r; colArr[i * 3 + 1] = c.g; colArr[i * 3 + 2] = c.b;
        }
        geom.attributes.color.needsUpdate = true;
      };
      recolor(-0.4);

      const resizeRenderer = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resizeRenderer();
      window.addEventListener('resize', resizeRenderer);

      let tiltX = 0, tiltY = 0, targetTiltX = 0, targetTiltY = 0;
      let camZ = 3.1, curYaw = 0.58, curPitch = 0.24;
      let ripple = 0, sweep = 0.24, orbitTime = 0, rafId = null, lastTs = performance.now();
      const loopState = { seen: true, hover: false, focus: false, held: reduceMotion };

      const syncCalloutLines = () => {
        const vr = canvas.getBoundingClientRect();
        if (!vr.width || !vr.height) return;
        const anchors = anchorCoords[activeCluster] || anchorCoords.all;
        const proj = (vec) => {
          const v = vec.clone().applyMatrix4(cloudGroup.matrixWorld).project(camera);
          return { sx: (v.x * 0.5 + 0.5) * vr.width, sy: (-v.y * 0.5 + 0.5) * vr.height };
        };
        const p1 = proj(anchors.a1), p2 = proj(anchors.a2);
        if (line1 && dot1 && calloutPrimary) {
          const r1 = calloutPrimary.getBoundingClientRect();
          const xs = (r1.right - vr.left) + 4, ys = r1.bottom - vr.top, xe = Math.max(xs + 22, p1.sx - 22);
          line1.setAttribute('points', `${xs.toFixed(1)},${ys.toFixed(1)} ${xe.toFixed(1)},${ys.toFixed(1)} ${p1.sx.toFixed(1)},${p1.sy.toFixed(1)}`);
          dot1.setAttribute('cx', p1.sx.toFixed(1)); dot1.setAttribute('cy', p1.sy.toFixed(1));
        }
        if (line2 && dot2 && calloutSecondary) {
          const r2 = calloutSecondary.getBoundingClientRect();
          const xs = (r2.left - vr.left) - 4, ys = r2.bottom - vr.top, xe = Math.min(xs - 22, p2.sx + 22);
          line2.setAttribute('points', `${xs.toFixed(1)},${ys.toFixed(1)} ${xe.toFixed(1)},${ys.toFixed(1)} ${p2.sx.toFixed(1)},${p2.sy.toFixed(1)}`);
          dot2.setAttribute('cx', p2.sx.toFixed(1)); dot2.setAttribute('cy', p2.sy.toFixed(1));
        }
      };

      const drawOnce = () => {
        cloudGroup.updateMatrixWorld();
        renderer.render(scene, camera);
        syncCalloutLines();
      };

      const tick = (now) => {
        if (disposed) return;
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        lastTs = now;
        const shouldRun = loopState.seen && !loopState.held && !reduceMotion;
        if (shouldRun) {
          orbitTime += dt;
          if (!loopState.hover && !loopState.focus) sweep = (sweep + dt / 3.8) % 1;
          const tg = cameraTargets[activeCluster] || cameraTargets.all;
          curYaw += (tg.yaw - curYaw) * 0.08 + dt * 0.28;
          curPitch += (tg.pitch - curPitch) * 0.08;
          camZ += (tg.zoom - camZ) * 0.08;
          tiltX += (targetTiltX - tiltX) * 0.12;
          tiltY += (targetTiltY - tiltY) * 0.12;

          cloudGroup.rotation.y = curYaw + tiltY;
          cloudGroup.rotation.x = curPitch + tiltX + Math.sin(orbitTime * 0.6) * 0.06;
          camera.position.z = camZ;

          if (ripple > 0.01) {
            ripple = Math.max(0, ripple - dt * 1.4);
            const amp = Math.sin(ripple * Math.PI) * 0.09;
            for (let i = 0; i < N; i++) {
              posArr[i * 3] = basePos[i * 3] * (1 + amp);
              posArr[i * 3 + 1] = basePos[i * 3 + 1] * (1 + amp);
              posArr[i * 3 + 2] = basePos[i * 3 + 2] * (1 + amp);
            }
            geom.attributes.position.needsUpdate = true;
          }
          for (let s = 0; s < satN; s++) {
            const st = satData[s], ang = st.phase + orbitTime * st.speed;
            satPos[s * 3] = Math.cos(ang) * st.radius;
            satPos[s * 3 + 1] = -st.elev + Math.sin(ang * 2) * 0.06;
            satPos[s * 3 + 2] = Math.sin(ang) * st.radius;
          }
          satGeom.attributes.position.needsUpdate = true;
          recolor(-1.2 + sweep * 2.4);
          drawOnce();
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
          drawOnce();
        }
      };

      const syncLoop = () => {
        const run = loopState.seen && !loopState.held && !reduceMotion;
        stage.classList.toggle('is-running', run);
        const dict = DATA[currentLang].ui;
        toggleBtn.textContent = loopState.held ? dict.play : dict.pause;
        toggleBtn.setAttribute('aria-pressed', String(!loopState.held));
        if (run && !rafId) { lastTs = performance.now(); rafId = requestAnimationFrame(tick); }
        else if (!run && rafId) { cancelAnimationFrame(rafId); rafId = null; drawOnce(); }
      };

      toggleBtn.addEventListener('click', () => { loopState.held = !loopState.held; syncLoop(); });
      canvas.addEventListener('pointermove', (e) => {
        if (reduceMotion) return;
        const rect = canvas.getBoundingClientRect();
        targetTiltY = (e.clientX - rect.left) / rect.width * 0.6 - 0.3;
        targetTiltX = (e.clientY - rect.top) / rect.height * 0.4 - 0.2;
      });
      canvas.addEventListener('pointerdown', () => { if (!reduceMotion) ripple = 1; });
      stage.addEventListener('pointerleave', () => { targetTiltX = 0; targetTiltY = 0; });
      [['pointerenter', 'hover', true], ['pointerleave', 'hover', false], ['focusin', 'focus', true], ['focusout', 'focus', false]]
        .forEach(([evt, key, val]) => stage.addEventListener(evt, () => { loopState[key] = val; }));

      cloudController = {
        refreshPalette: () => {
          pal = readPalette();
          satMat.color.copy(pal.sig);
          recolor(-1.2 + sweep * 2.4);
          drawOnce();
        },
        setReduced: (rm) => {
          loopState.held = rm;
          syncLoop();
          if (fallbackImg) fallbackImg.classList.toggle('is-hidden', !rm && initialized);
        },
        onCluster: () => {
          ripple = 0.85;
          recolor(-1.2 + sweep * 2.4);
          drawOnce();
        },
        dispose: () => {
          disposed = true;
          if (rafId) cancelAnimationFrame(rafId);
          window.removeEventListener('resize', resizeRenderer);
          geom.dispose(); mat.dispose(); satGeom.dispose(); satMat.dispose(); dotTex.dispose();
          renderer.dispose();
        }
      };

      drawOnce();
      syncLoop();
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          startThree();
          obs.disconnect();
        }
      }, { rootMargin: '80px' });
      obs.observe(stage);
    } else {
      startThree();
    }
  };

  reduceQuery.addEventListener('change', (e) => {
    reduceMotion = e.matches;
    tickerState.held = reduceMotion;
    if (cloudController) cloudController.setReduced(reduceMotion);
  });

  globalThis.hallmarkSlots = (m) => {
    for (const [k, v] of Object.entries(m)) {
      const s = document.querySelector(`[data-slot="${k}"]`);
      if (!s) continue;
      const im = new Image();
      im.src = typeof v === 'string' ? v : v.src;
      im.alt = (typeof v === 'object' && v.alt) || s.dataset.alt || '';
      s.querySelectorAll(':scope > img').forEach((o) => o.remove());
      s.prepend(im);
    }
  };

  renderPage();
})();
