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
          fill: b.highlight ? 'var(--color-signal)' : 'var(--color-ink)', 'font-size': 12
        }, b.label)
      ])
    ])
  ]);

  let cloudController = null;
  let tickerState = { seen: true, hover: false, focus: false, held: reduceMotion };

  const renderPage = () => {
    const t = DATA[currentLang] || DATA.vi;
    document.documentElement.lang = currentLang;
    document.title = t.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.meta.description);

    const mount = document.getElementById('app-root');
    mount.textContent = '';

    // Skip & spine
    mount.appendChild(h('a', { className: 'skip', href: '#main', text: t.ui.skip }));
    mount.appendChild(h('div', { className: 'spine', 'aria-hidden': 'true' }));

    // Header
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
              h('a', { className: 'btn btn--line btn--quiet nav__cta', href: `mailto:${SHARED.email}`, text: t.navEmailLabel })
            ]),
            h('button', { className: 'btn btn--quiet nav__menu-btn', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'mobile-nav', text: t.ui.menuLabel })
          ])
        ])
      ]),
      h('div', { className: 'nav-drawer', id: 'mobile-nav', hidden: true }, [
        h('div', { className: 'container' }, [
          h('ul', {}, t.nav.map((n) => h('li', {}, h('a', { href: n.href, text: n.label })))),
          h('div', { className: 'nav-drawer__tools' }, makeControlsGroup(t))
        ])
      ])
    ]);
    mount.appendChild(header);

    // Hero Section
    const curCallout = t.hero.callouts[activeCluster] || t.hero.callouts.all;
    const heroSection = h('section', { className: 'hero', 'aria-labelledby': 'hero-title' }, [
      h('div', { className: 'container' }, [
        h('div', { className: 'hero__grid' }, [
          h('div', { className: 'hero__copy' }, [
            h('h1', { id: 'hero-title', text: t.hero.title }),
            h('p', { className: 'lead', 'data-reveal': '', style: '--i:1', text: t.hero.lead }),
            h('div', { className: 'hero__actions', 'data-reveal': '', style: '--i:2' }, [
              h('a', { className: 'btn btn--primary', href: '#contact', text: t.hero.ctaPrimary }),
              h('a', { className: 'btn btn--line', href: SHARED.githubUrl, target: '_blank', rel: 'noopener', text: t.hero.ctaSecondary })
            ]),
            h('dl', { className: 'hero__metrics ticks', 'data-reveal': '', style: '--i:3' }, t.hero.metrics.map((m) =>
              h('div', {}, [
                h('dt', { text: m.label }),
                h('dd', { className: 'num' }, [
                  h('span', { 'data-count': m.count, 'data-decimals': m.decimals, 'data-suffix': m.suffix, text: m.value }),
                  ' ',
                  h('span', { className: 'u', text: m.unit })
                ])
              ])
            ))
          ]),
          h('figure', { className: 'cloud-stage', 'data-loop': '', 'data-reveal': '', style: '--i:2' }, [
            h('div', { className: 'cloud-stage__viewport' }, [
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
              h('div', { className: 'cloud-layers', role: 'group', 'aria-label': t.hero.clustersAria }, t.hero.clusters.map((cl) =>
                h('button', { className: 'layer-btn', type: 'button', 'data-cluster': cl.id, 'aria-pressed': String(activeCluster === cl.id) }, [
                  h('span', { className: 'layer-btn__swatch', 'aria-hidden': 'true' }),
                  h('span', { text: cl.label })
                ])
              )),
              h('button', { className: 'btn btn--quiet', type: 'button', 'data-loop-toggle': '', text: t.ui.pause })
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
                h('ul', { className: 'panel__list' }, tab.bullets.map((b) => h('li', { text: b }))),
                h('p', { className: 'panel__stack', text: tab.stack })
              ])
            )
          ])
        ])
      ])
    ]);

    // 2. Projects
    const projSection = h('section', { className: 'sec--l', id: 'projects', 'aria-labelledby': 'proj-title' }, [
      h('div', { className: 'container' }, [
        h('div', { className: 'sec__head', 'data-reveal': '', style: '--i:0' }, [
          h('h2', { id: 'proj-title', text: t.projects.heading }),
          h('p', { className: 'lead', text: t.projects.lead })
        ]),
        h('div', { className: 'case-split', 'data-switch': 'proj' }, [
          h('div', { className: 'case-detail ticks', 'data-reveal': '', style: '--i:1' }, t.projects.items.map((item, i) =>
            h('section', { className: 'panel', role: 'tabpanel', id: item.panelId, 'aria-labelledby': item.id, hidden: i !== activeProjIdx }, [
              h('h3', { text: item.heading }),
              h('p', { text: item.desc }),
              makeArchDiagram(item),
              h('dl', { className: 'case-detail__metrics' }, item.metrics.map((m) =>
                h('div', {}, [
                  h('dt', { text: m.label }),
                  h('dd', { className: m.num ? 'num' : '', text: m.value })
                ])
              )),
              h('div', { className: 'case-detail__foot' }, [
                h('span', { className: 'panel__stack', text: item.stack }),
                item.repoUrl ? h('a', { className: 'btn btn--line btn--quiet', href: item.repoUrl, target: '_blank', rel: 'noopener', text: t.ui.openRepo }) : null
              ])
            ])
          )),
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
        h('p', { className: 'footer__credits', 'data-credits': '' }, [
          h('span', { text: t.ui.footerCreditLabel }),
          ' ',
          h('a', { href: SHARED.photoCreditUrl, target: '_blank', rel: 'noopener', text: SHARED.photoCreditAuthor }),
          ' ',
          t.ui.footerCreditLicense
        ])
      ])
    ]);
    mount.appendChild(footer);

    wireInteractions();
  };

  const wireInteractions = () => {
    const t = DATA[currentLang] || DATA.vi;

    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.setLang;
        if (nextLang === currentLang) return;
        currentLang = nextLang;
        try { localStorage.setItem('portfolio-lang', currentLang); } catch {}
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

  const initCloud = () => {
    const canvas = document.getElementById('embedding-cloud');
    const stage = canvas && canvas.closest('[data-loop]');
    const toggleBtn = stage && stage.querySelector('[data-loop-toggle]');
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

    const ctx = canvas.getContext('2d');
    let colPaper, colLo, colMid, colHi, colSignal;
    const readPalette = () => {
      const s = getComputedStyle(document.documentElement);
      colPaper = s.getPropertyValue('--color-paper').trim() || '#10141c';
      colLo = s.getPropertyValue('--point-lo').trim() || '#586980';
      colMid = s.getPropertyValue('--point-mid').trim() || '#96a5b8';
      colHi = s.getPropertyValue('--point-hi').trim() || '#f0f5fa';
      colSignal = s.getPropertyValue('--color-signal').trim() || '#b5f345';
    };
    readPalette();

    let seed = 9187;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const gauss = () => Math.sqrt(-2 * Math.log(Math.max(1e-6, rand()))) * Math.cos(2 * Math.PI * rand());

    const points = [];
    for (let i = 0; i < 1050; i++) {
      const theta = (i / 1050) * Math.PI * 2 + gauss() * 0.05;
      const r = 0.68 + gauss() * 0.065;
      points.push({ cluster: 'rag', x: Math.cos(theta) * r - 0.1, y: -0.16 + Math.sin(theta * 2) * 0.1 + gauss() * 0.03, z: Math.sin(theta) * r, weight: rand() });
    }
    for (let i = 0; i < 810; i++) {
      const layer = (i % 3) - 1;
      const gx = ((i % 27) / 26 - 0.5) * 0.84 + gauss() * 0.01;
      const gz = ((Math.floor(i / 27) % 10) / 9 - 0.5) * 0.6 + gauss() * 0.01;
      points.push({ cluster: 'ft', x: gx + 0.3, y: layer * 0.16 + 0.18, z: gz - 0.14, weight: rand() });
    }
    for (let i = 0; i < 740; i++) {
      const u = (rand() - 0.5) * 1.18, v = (rand() - 0.5) * 0.88;
      points.push({ cluster: 'cv', x: u - 0.06, y: -0.46 + (u * u + v * v) * 0.34, z: v + 0.1, weight: rand() });
    }
    for (let i = 0; i < 600; i++) {
      const u = ((i % 30) / 29 - 0.5) * 1.46, v = (Math.floor(i / 30) / 19 - 0.5) * 1.14;
      points.push({ cluster: 'web', x: u, y: 0.45 + gauss() * 0.008, z: v, weight: rand() });
    }

    const satellites = Array.from({ length: 32 }, (_, i) => ({
      phase: (i / 32) * Math.PI * 2,
      speed: 0.72 + (i % 4) * 0.24,
      radius: 0.78 + (i % 5) * 0.085,
      elev: ((i % 7) - 3) * 0.14
    }));

    const anchorCoords = {
      all: { a1: { x: -0.46, y: -0.2, z: 0.44 }, a2: { x: 0.46, y: 0.24, z: -0.22 } },
      rag: { a1: { x: -0.52, y: -0.22, z: 0.38 }, a2: { x: 0.28, y: -0.14, z: -0.44 } },
      ft: { a1: { x: 0.16, y: 0.02, z: 0.08 }, a2: { x: 0.56, y: 0.34, z: -0.28 } },
      cv: { a1: { x: -0.34, y: -0.41, z: 0.28 }, a2: { x: 0.24, y: -0.38, z: -0.14 } }
    };
    const cameraTargets = {
      all: { yawOffset: 0, pitch: 0.36, zoom: 0.56 },
      rag: { yawOffset: 0.58, pitch: 0.44, zoom: 0.64 },
      ft: { yawOffset: -0.72, pitch: 0.22, zoom: 0.66 },
      cv: { yawOffset: 0.2, pitch: 0.72, zoom: 0.64 }
    };

    let tiltX = 0, tiltY = 0, targetTiltX = 0, targetTiltY = 0;
    let camPitch = 0.36, camYaw = 0, camZoom = 0.56;
    let pointerX = -999, pointerY = -999;
    let ripple = 0, rippleX = 0, rippleY = 0;
    let angle = 0.58, sweep = 0.24, sweep2 = 0.76, pulsePhase = 0, orbitTime = 0;
    let lastTs = performance.now();
    let rafId = null;
    const loopState = { seen: true, hover: false, focus: false, held: reduceMotion };

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', () => { resize(); drawFrame(); });

    const projectPoint = (p, cosY, sinY, cosX, sinX, scale, w, h) => {
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;
      const persp = 2.5 / (2.5 - z2);
      return { x1, sx: w * 0.5 + x1 * scale * persp, sy: h * 0.5 + y2 * scale * persp, z2, persp };
    };

    const drawFrame = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      ctx.fillStyle = colPaper;
      ctx.fillRect(0, 0, w, h);

      const cosY = Math.cos(angle + camYaw + tiltY);
      const sinY = Math.sin(angle + camYaw + tiltY);
      const waveX = Math.sin(orbitTime * 0.65) * 0.08;
      const cosX = Math.cos(camPitch + tiltX + waveX);
      const sinX = Math.sin(camPitch + tiltX + waveX);
      const scale = Math.min(w, h) * camZoom;
      const sweepX = -1.2 + sweep * 2.4;
      const sweep2Z = -1.2 + sweep2 * 2.4;

      const projected = [];
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const pr = projectPoint(p, cosY, sinY, cosX, sinX, scale, w, h);
        if (!reduceMotion && pointerX > 0) {
          const dx = pr.sx - pointerX, dy = pr.sy - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist < 120 && dist > 1) {
            const force = (1 - dist / 120) * 22;
            pr.sx += (dx / dist) * force;
            pr.sy += (dy / dist) * force;
            pr.nearCursor = force > 4.5;
          }
        }
        if (!reduceMotion && ripple > 0.01) {
          const rdist = Math.hypot(pr.sx - rippleX, pr.sy - rippleY);
          const wave = Math.abs(rdist - (1 - ripple) * 340);
          if (wave < 34) {
            const push = (1 - wave / 34) * ripple * 24;
            pr.sx += ((pr.sx - rippleX) / (rdist || 1)) * push;
            pr.sy += ((pr.sy - rippleY) / (rdist || 1)) * push;
            pr.inRipple = true;
          }
        }
        projected.push({
          ...pr,
          isMatch: activeCluster !== 'all' && p.cluster === activeCluster,
          inSweep: Math.abs(pr.x1 - sweepX) < 0.16,
          inSweep2: Math.abs(pr.z2 - sweep2Z) < 0.18,
          weight: p.weight, y: p.y
        });
      }

      if (!reduceMotion) {
        satellites.forEach((sat) => {
          const tNow = sat.phase + orbitTime * sat.speed;
          for (let tail = 0; tail < 5; tail++) {
            const tv = tNow - tail * 0.085;
            const pr = projectPoint({ x: Math.cos(tv) * sat.radius, y: sat.elev + Math.sin(tv * 2) * 0.06, z: Math.sin(tv) * sat.radius }, cosY, sinY, cosX, sinX, scale, w, h);
            projected.push({ ...pr, isSat: true, tail, weight: 0.9, y: sat.elev });
          }
        });
      }

      projected.sort((a, b) => a.z2 - b.z2);
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const r = pt.isSat ? Math.max(0.8, (2.4 - pt.tail * 0.36) * pt.persp) : Math.max(1.0, (1.2 + pt.weight * 0.85) * pt.persp * 0.72);
        let alpha = 0.28 + (pt.z2 + 1) * 0.34;
        let color = pt.y < 0 ? colMid : colLo;
        if (pt.isSat) { color = colSignal; alpha = Math.max(0.14, 0.96 - pt.tail * 0.18); }
        else if (pt.inRipple || pt.nearCursor) { color = colSignal; alpha = 0.98; }
        else if (activeCluster !== 'all') {
          if (pt.isMatch) { color = pt.inSweep ? colHi : colSignal; alpha = 0.96; }
          else alpha *= 0.18;
        } else if (pt.inSweep) { color = colSignal; alpha = 0.96; }
        else if (pt.inSweep2) { color = colHi; alpha = 0.9; }

        ctx.globalAlpha = Math.max(0.08, Math.min(1, alpha));
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, (pt.isMatch || pt.inRipple || pt.inSweep) ? r * 1.38 : r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const anchors = anchorCoords[activeCluster] || anchorCoords.all;
      const p1 = projectPoint(anchors.a1, cosY, sinY, cosX, sinX, scale, w, h);
      const p2 = projectPoint(anchors.a2, cosY, sinY, cosX, sinX, scale, w, h);
      const vr = canvas.getBoundingClientRect();

      if (!reduceMotion && !loopState.held) {
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = colMid;
        ctx.globalAlpha = 0.45 + Math.sin(pulsePhase) * 0.25;
        ctx.beginPath();
        ctx.arc(p1.sx, p1.sy, 5.5 + Math.sin(pulsePhase) * 4, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = colSignal;
        ctx.globalAlpha = 0.55 + Math.cos(pulsePhase) * 0.3;
        ctx.beginPath();
        ctx.arc(p2.sx, p2.sy, 7 + Math.cos(pulsePhase * 1.25) * 4.5, 0, Math.PI * 2);
        ctx.stroke();

        if (ripple > 0.05) {
          ctx.strokeStyle = colSignal;
          ctx.globalAlpha = ripple * 0.7;
          ctx.beginPath();
          ctx.arc(rippleX, rippleY, (1 - ripple) * 340, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      if (line1 && dot1 && calloutPrimary) {
        const r1 = calloutPrimary.getBoundingClientRect();
        const xStart = (r1.right - vr.left) + 4, yStart = r1.bottom - vr.top;
        const xElbow = Math.max(xStart + 22, p1.sx - 22);
        line1.setAttribute('points', `${xStart.toFixed(1)},${yStart.toFixed(1)} ${xElbow.toFixed(1)},${yStart.toFixed(1)} ${p1.sx.toFixed(1)},${p1.sy.toFixed(1)}`);
        dot1.setAttribute('cx', p1.sx.toFixed(1));
        dot1.setAttribute('cy', p1.sy.toFixed(1));
      }
      if (line2 && dot2 && calloutSecondary) {
        const r2 = calloutSecondary.getBoundingClientRect();
        const xStart = (r2.left - vr.left) - 4, yStart = r2.bottom - vr.top;
        const xElbow = Math.min(xStart - 22, p2.sx + 22);
        line2.setAttribute('points', `${xStart.toFixed(1)},${yStart.toFixed(1)} ${xElbow.toFixed(1)},${yStart.toFixed(1)} ${p2.sx.toFixed(1)},${p2.sy.toFixed(1)}`);
        dot2.setAttribute('cx', p2.sx.toFixed(1));
        dot2.setAttribute('cy', p2.sy.toFixed(1));
      }
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const shouldRun = loopState.seen && !loopState.held;
      if (shouldRun) {
        angle += dt * ((Math.PI * 2) / 20);
        orbitTime += dt;
        pulsePhase += dt * 4.2;
        if (!loopState.hover && !loopState.focus) {
          sweep = (sweep + dt / 3.6) % 1;
          sweep2 = (sweep2 + dt / 5.2) % 1;
        }
        const target = cameraTargets[activeCluster] || cameraTargets.all;
        camYaw += (target.yawOffset - camYaw) * 0.1;
        camPitch += (target.pitch - camPitch) * 0.1;
        camZoom += (target.zoom - camZoom) * 0.1;
        tiltX += (targetTiltX - tiltX) * 0.14;
        tiltY += (targetTiltY - tiltY) * 0.14;
        if (ripple > 0) ripple = Math.max(0, ripple - dt * 1.25);
        drawFrame();
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        drawFrame();
      }
    };

    const syncLoop = () => {
      const run = loopState.seen && !loopState.held;
      stage.classList.toggle('is-running', run);
      const dict = DATA[currentLang].ui;
      toggleBtn.textContent = loopState.held ? dict.play : dict.pause;
      toggleBtn.setAttribute('aria-pressed', String(!loopState.held));
      if (run && !rafId) { lastTs = performance.now(); rafId = requestAnimationFrame(tick); }
      else if (!run && rafId) { cancelAnimationFrame(rafId); rafId = null; drawFrame(); }
    };

    toggleBtn.addEventListener('click', () => { loopState.held = !loopState.held; syncLoop(); });
    canvas.addEventListener('pointermove', (e) => {
      if (reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      targetTiltY = (pointerX / rect.width - 0.5) * 0.8;
      targetTiltX = (pointerY / rect.height - 0.5) * 0.5;
    });
    canvas.addEventListener('pointerdown', (e) => {
      if (reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      rippleX = e.clientX - rect.left;
      rippleY = e.clientY - rect.top;
      ripple = 1;
    });
    stage.addEventListener('pointerleave', () => { pointerX = -999; pointerY = -999; targetTiltX = 0; targetTiltY = 0; });
    [['pointerenter', 'hover', true], ['pointerleave', 'hover', false], ['focusin', 'focus', true], ['focusout', 'focus', false]]
      .forEach(([evt, key, val]) => stage.addEventListener(evt, () => { loopState[key] = val; }));
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { loopState.seen = e.isIntersecting; syncLoop(); }).observe(stage);
    }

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

    document.querySelectorAll('[data-cluster]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCluster = btn.dataset.cluster;
        document.querySelectorAll('[data-cluster]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        updateCallouts();
        if (!reduceMotion) {
          const rect = canvas.getBoundingClientRect();
          rippleX = rect.width * 0.5;
          rippleY = rect.height * 0.5;
          ripple = 1;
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
        drawFrame();
      });
    });

    cloudController = {
      refreshPalette: () => { readPalette(); drawFrame(); },
      setReduced: (rm) => { loopState.held = rm; syncLoop(); }
    };

    drawFrame();
    syncLoop();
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
