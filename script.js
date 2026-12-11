/* Tools for Democracy: front-end prototype (no database).
   All data lives in memory and resets when the page reloads. */

/* ===== 1. SAMPLE DATA  (edit text, files, messages and quiz questions here) ===== */

const IMAGES = {
  logo: 'assets/tfd_logo_no_bg.webp',
  // These are optional thumbnail assets, not chart data or live visualizations.
  recruit: 'images/file-recruit.jpg',
  budget: 'images/file-budget.jpg',
  leader: 'images/file-leader.jpg',
  guide: 'images/file-guide.jpg',
  group: 'images/file-group.jpg',
  nonprofitGuide: 'images/resource-chart.jpg',
  speak: 'images/resource-speaking.jpg',
};

// A file: n = name, t = thumbnail (key in IMAGES), w = "opened" label, d = days ago,
// x = extra flags (shared, pri, star, saved, trash, folder)
const makeFile = (n, t, w, d, x = {}) => ({
  n,
  t,
  w,
  d,
  ...x,
});

// Demo data and UI state only; nothing is fetched from or saved to a server.
// Keep events as date/title records so a backend can provide the same shape later.
// in = signed in, q = search text, ans = quiz answers, ai = assistant open,
// chat = selected conversation, mq = message search, cat = resource filter,
// calendarYear/calendarMonth = visible month (calendarMonth is zero-based).
const state = {
  in: false,
  user: 'Avery',
  q: '',
  sort: 1,
  folder: '',
  view: 'My Workspace',
  menu: null,
  step: 0,
  ans: [],
  quizDone: false,
  quizOpen: false,
  ai: false,
  chat: 0,
  mq: '',
  cat: 'All',
  calendarYear: 2025,
  calendarMonth: 3,
  files: [
    makeFile('How to Recruit for Nonprofits', 'recruit', 'today', 0, {
      shared: 1,
    }),
    makeFile('FY2025 Budget Draft', 'budget', 'today', 0, {
      pri: 1,
    }),
    makeFile('How to be a Community Leader', 'leader', 'today', 0, {
      star: 1,
    }),
    makeFile('2.18 Agenda', '', 'today', 0, {
      shared: 1,
    }),
    makeFile('Email Draft', '', 'today', 0, {
      folder: 'Email Templates',
    }),
    makeFile('Youth Mentoring Program Ideas', 'budget', 'yesterday', 1, {
      folder: 'Project Plans 24-25',
    }),
    makeFile('Guide to Decision Making', 'guide', 'yesterday', 1),
    makeFile('Group Facilitation and Problem-Solving', 'group', '2 days ago', 2, {
      shared: 1,
    }),
    makeFile('2.11 Agenda', '', '2 days ago', 2),
  ],
  folders: [
    'Email Templates',
    'Project Plans 24-25',
    'Logistics for March',
    'Team Bonding',
    'Archived Member Info',
    'Past Budget Templates',
  ],
  events: [
    { date: '2025-04-09', title: '10:00 AM Meet with community partner' },
    { date: '2025-04-09', title: 'Meet sponsor' },
    { date: '2025-04-14', title: '11:00 AM Weekly check-in' },
    { date: '2025-04-19', title: '11:00 AM Team Bonding' },
    { date: '2025-04-20', title: '1:00 PM Team Budget Review Meeting' },
    { date: '2025-04-23', title: '1:30 PM Web team update meeting' },
  ],
  talk: [
    ['u', 'I’m new to civic engagement, any tips?'],
    ['b', 'Of course! Here are some options below you can refer to.'],
  ],
  people: [
    [
      'Mike Farris',
      '4:35 PM',
      1,
      0,
      0,
      [
        [
          'm',
          'Hi! I’m really excited about the community event next weekend, are you guys looking for volunteers?',
          '1:37 PM',
        ],
        [
          'y',
          'Hey! Yes, we are currently looking for people to help set up! Will get back to you on this soon!',
          '2:37 PM',
        ],
        ['m', 'Awesome! Thanks!', '4:35 PM'],
      ],
    ],
    ['Hillary Mill', '2:35 PM', 1, 0, 0],
    ['Jordan Kim', '2:31 PM', 1, 2, 0],
    ['Leila Haddad', '1:35 PM', 0, 0, 0],
    ['Sarah Tran', '12:35 PM', 0, 0, 0],
    ['Omar Morales', 'Yesterday', 0, 2, 1],
  ].map((p) => ({
    n: p[0],
    t: p[1],
    on: p[2],
    un: p[3],
    star: p[4],
    log: p[5] || [['m', 'Hi Avery, do you have a minute this week?', p[1]]],
  })),
};

const RESOURCES = [
  [
    'Events',
    'Hosting Events',
    'Plan the purpose, venue, budget and volunteers before you announce a date.',
  ],
  [
    'Events',
    'Attending Events',
    'Community is best built in person. Go, have fun, and meet unexpected supporters.',
  ],
  ['Events', 'Finding Events', 'Check library boards, town calendars and local group newsletters.'],
  ['Events', 'Running a Booth', 'Bring a clear sign, a sign-up sheet and one simple ask.'],
  ['Events', 'Networking', 'Ask people what they care about, then follow up within a week.'],
  ['Events', 'Speeches', 'Open with a story, make one point, end with an action.'],
  ['Events', 'Norms', 'Agree early on how people speak, listen and decide.'],
  ['Guides', 'How to Create your First Nonprofit', 'A step-by-step guide.'],
  ['Guides', 'Practicing Public Speaking', 'Articles, demonstrations, and coaching materials.'],
  ['Organizations', 'Existing Organizations', 'Learn from these groups to help expand your ideas!'],
];

const QUIZ_QUESTIONS = [
  [
    'Have you volunteered for a community campaign?',
    ['Yes – many times.', 'Once or twice.', 'Not yet, but I want to.', 'No.'],
  ],
  [
    'How comfortable are you speaking in public?',
    ['Very comfortable.', 'Somewhat comfortable.', 'A little nervous.', 'Not comfortable yet.'],
  ],
  [
    'Do you know how to write a budget report?',
    [
      'Yes – I have written several budget reports in the past.',
      'Sort of – I have an idea of what it includes, but haven’t written one myself.',
      'Not really – I know I’ll need to learn at some point.',
      'No – I’m not sure what goes in a report.',
    ],
  ],
  [
    'Have you organized an event?',
    ['Yes, several.', 'I helped organize one.', 'I have only attended.', 'No.'],
  ],
  [
    'Do you know how to start a nonprofit?',
    ['Yes.', 'I know the basics.', 'Only a little.', 'No.'],
  ],
];

const WORKSPACE_VIEWS = ['My Workspace', 'Priority', 'Shared', 'Calendar', 'Starred', 'Trash'];

const ICON_PATHS = {
  home: 'M4 10l8-7 8 7v11H4zM9 21v-6h6v6',
  doc: 'M6 3h9l4 4v14H6zM9 11h6M9 15h6',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  send: 'M3 5l18-1-8 17-2-8z',
  out: 'M14 4H5v16h9M10 12h11m-4-4l4 4-4 4',
  find: 'M11 4a7 7 0 100 14 7 7 0 000-14zm5 12l5 5',
};

/* ===== 2. SMALL HELPERS ===== */

const find = (s) => document.querySelector(s);

const escapeHtml = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
      })[c],
  );

const icon = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

const goTo = (h) => {
  location.hash === '#' + h ? render() : (location.hash = h);
};

let toastTimer;

function toast(m) {
  find('#note').innerHTML = `<div class="toast">${escapeHtml(m)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (find('#note').innerHTML = ''), 2600);
}

const currentPage = () => location.hash.slice(1) || 'home';

const currentTime = () =>
  new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

const matchesSearch = (f) => f.n.toLowerCase().includes(state.q.toLowerCase());

const sortByDate = (a) => a.sort((x, y) => (x.d - y.d) * state.sort);

/* ===== 3. SHARED PARTS  (header, sidebar, search box, file cards) ===== */

function renderHeader() {
  const r = state.in
    ? `<a class="acct" href="#dashboard"><span class="av"></span>Account</a>`
    : `<a class="btn" href="#signup">Sign Up</a>`;
  return `<header><a class="logo" href="#home" aria-label="Tools for Democracy home"><img src="${IMAGES.logo}" alt="Tools for Democracy"></a><nav><a href="#dashboard">Dashboard</a><a href="#resources">Resource Center</a><a href="#community">Community</a>${r}</nav></header>`;
}

const formField = (l, id, t, x = 'full') =>
  `<fieldset class="${x}"><legend><label for="${id}">${l}</label></legend><input id="${id}" type="${t}" required autocomplete="off"></fieldset>`;

function withSidebar(on, body) {
  const n = [
    ['dashboard', 'Dashboard', 'home'],
    ['workspace', 'Workspace', 'doc'],
    ['saved', 'Saved', 'grid'],
    ['messages', 'Messages', 'send'],
  ];
  return `<div class="shell"><aside>${n.map((x) => `<a href="#${x[0]}" class="${on == x[0] ? 'on' : ''}">${icon(ICON_PATHS[x[2]])}${x[1]}</a>`).join('')}<a href="#home" data-a="logout">${icon(ICON_PATHS.out)}Sign Out</a><div class="me"><span class="av"></span>${escapeHtml(state.user)}</div></aside>${body}</div>`;
}

const searchBox = (p, k) =>
  `<label class="search">${icon(ICON_PATHS.find).replace('<svg', '<svg width="22"')}<input id="s-${k}" data-s="${k}" placeholder="${p}" value="${escapeHtml(state[k])}"></label>`;

function fileCards(list) {
  if (!list.length)
    return '<p style="margin:0 8px 30px">No files here. Try another search or view.</p>';
  return `<div class="files">${list
    .map((f) => {
      const i = state.files.indexOf(f),
        tr = state.view == 'Trash' && currentPage() == 'workspace';
      return `<article class="file"><header><span data-a="open" data-i="${i}">${escapeHtml(f.n)}</span><button aria-label="Options for ${escapeHtml(f.n)}" data-a="menu" data-i="${i}">⋮</button></header>${f.t ? `<img class="thumb" src="${IMAGES[f.t]}" alt="" data-a="open" data-i="${i}">` : `<div class="thumb" data-a="open" data-i="${i}"></div>`}<small>You opened ${f.w}</small>${state.menu === i ? `<div class="menu"><button data-a="star" data-i="${i}">${f.star ? 'Remove star' : 'Star'}</button><button data-a="save" data-i="${i}">${f.saved ? 'Unsave' : 'Save'}</button><button data-a="trash" data-i="${i}">${tr ? 'Restore' : 'Move to trash'}</button></div>` : ''}</article>`;
    })
    .join('')}</div>`;
}

/* ===== 4. PAGES ===== */

function homePage() {
  const li = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  return `<section class="hero"><h1>Empower, Engage, Act</h1><p>Digital tools that make civic participation easier, more collaborative, and more impactful.</p><div class="cta">${state.in ? '' : '<a href="#signup">Join Us</a>'}<a href="#resources">Navigate Resources</a></div></section><div class="two"><section class="box"><h2>What We Do</h2>${li(['Help organize grassroots efforts and civic campaigns', 'Encourage collaboration and communication among ACNs'])}</section><section class="box"><h2>Why It Matters</h2>${li(['Democracy thrives when everyone has the tools', 'Remove barriers and empower those in all communities'])}</section></div>`;
}

function authPage(up) {
  return `<div class="auth"><h1>${up ? 'Create an Account' : 'Sign in'}</h1><form data-form="${up ? 'up' : 'in'}">${up ? formField('First Name', 'first', 'text', '') + formField('Last Name', 'last', 'text', '') + formField('Email Address', 'email', 'email') + formField('Password', 'pw', 'password') + '<button class="big full">Create Account</button><p class="under full">Already have an account? <a href="#signin">Log in</a></p>' : formField('Username', 'name', 'text') + formField('Password', 'pw', 'password') + '<button class="big full">Sign in</button><button type="button" class="big alt full" data-a="sso">Sign in with SSO</button>'}<p class="under full">Demo only. Use made-up details; nothing is sent or saved.</p></form></div>`;
}

function dashboardPage() {
  return withSidebar(
    'dashboard',
    `<main class="dash"><div class="title"><h1>Hello, ${escapeHtml(state.user)}!</h1>${searchBox('Search your dashboard...', 'q')}</div><div class="quick"><a class="btn" href="#resources">${icon('M12 3l9 5-9 5-9-5zM3 13l9 5 9-5').replace('<svg', '<svg width="24"')}Find Resources</a><a class="btn" href="#community">${icon('M9 5a3 3 0 100 6 3 3 0 000-6zM3 19c0-7 12-7 12 0M16 6a3 3 0 010 6m2 2c2 1 3 2 3 5').replace('<svg', '<svg width="24"')}Explore the Community</a></div><h2 class="sec">Recent Files</h2>${fileCards(state.files.filter((f) => !f.trash && f.n != 'Email Draft' && matchesSearch(f)))}</main>`,
  );
}

function workspacePage() {
  let b;
  const v = state.view;
  if (v == 'Calendar') b = calendarView();
  else {
    let l = state.files.filter(
      (f) =>
        matchesSearch(f) &&
        (v == 'Trash' ? f.trash : !f.trash) &&
        (v != 'Priority' || f.pri) &&
        (v != 'Shared' || f.shared) &&
        (v != 'Starred' || f.star) &&
        (!state.folder || f.folder == state.folder),
    );
    if (v == 'My Workspace' && !state.folder && !state.q)
      l = l.filter((f) => !/Agenda|Group/.test(f.n));
    const sb = `<button data-a="sort">Date Opened ${state.sort > 0 ? '↑' : '↓'}</button>`;
    b =
      (v == 'My Workspace' || v == 'Shared'
        ? `<h2 class="sec">${v == 'Shared' ? 'Shared Workspace' : 'Folders'}${sb}</h2><div class="folders">${state.folders.map((n) => `<button class="folder ${state.folder == n ? 'on' : ''}" data-a="folder" data-i="${escapeHtml(n)}"><i></i>${escapeHtml(n)}</button>`).join('')}</div>`
        : '') +
      `<h2 class="sec">${state.folder ? escapeHtml(state.folder) : v == 'My Workspace' || v == 'Shared' ? 'Recent Files' : v}${sb}</h2>` +
      fileCards(sortByDate(l));
  }
  return withSidebar(
    'workspace',
    `<main><div class="title"><h1>Workspace</h1>${searchBox('Search your workspace...', 'q')}</div><div class="ws"><div class="side"><button class="pill" data-a="new" data-i="file">+ New File</button><button class="pill" data-a="new" data-i="folder">+ New Folder</button>${WORKSPACE_VIEWS.map((x) => `<a href="#workspace" data-a="view" data-i="${x}" class="${v == x ? 'on' : ''}">${x}</a>`).join('')}</div><div style="min-width:0">${b}</div></div></main>`,
  );
}

function calendarView() {
  // Build the month grid from the visible year/month and attach events by ISO date.
  const firstDay = new Date(state.calendarYear, state.calendarMonth, 1);
  const daysInMonth = new Date(state.calendarYear, state.calendarMonth + 1, 0).getDate();
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const headings = weekdays.map((day) => `<b>${day}</b>`).join('');
  const blanks = '<span class="cal-empty" aria-hidden="true"></span>'.repeat(firstDay.getDay());
  const days = Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;
    const date = new Date(state.calendarYear, state.calendarMonth, day);
    const dateKey = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-');
    const events = state.events
      .filter((event) => event.date === dateKey)
      .map((event) => `<span class="ev">${escapeHtml(event.title)}</span>`)
      .join('');

    return `<button data-a="day" data-i="${dateKey}" aria-label="Add event on ${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}">${day}${events}</button>`;
  }).join('');

  return `<h2 class="sec">${firstDay.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })}<span><button data-a="month" data-i="-1">← Previous</button> &nbsp; <button data-a="month" data-i="1">Next →</button></span></h2><div class="scroll"><div class="cal">${headings}${blanks}${days}</div></div>`;
}

function savedPage() {
  return withSidebar(
    'saved',
    `<main><div class="title"><h1>Saved</h1></div>${fileCards(state.files.filter((f) => f.saved && !f.trash))}<p>Use the ⋮ menu on any file to save it here.</p></main>`,
  );
}

function conversationList() {
  return (
    state.people
      .map((p, i) => [p, i])
      .filter(([p]) =>
        (p.n + p.log.map((l) => l[1]).join()).toLowerCase().includes(state.mq.toLowerCase()),
      )
      .map(
        ([p, i]) =>
          `<button class="row ${state.chat == i ? 'on' : ''}" data-a="chat" data-i="${i}"><span class="av">${''}<i class="dot ${p.on ? '' : 'off'}"></i></span><span style="min-width:0"><b>${p.n}</b><small>${escapeHtml(p.log.at(-1)[1])}</small></span><span style="text-align:right"><small>${p.t}</small>${p.star ? '★ ' : ''}${p.un ? `<span class="badge">${p.un}</span>` : ''}</span></button>`,
      )
      .join('') || '<p>No matching messages.</p>'
  );
}

function messagesPage() {
  const p = state.people[state.chat];
  return withSidebar(
    'messages',
    `<main style="padding-top:34px"><div style="display:flex;max-width:827px;margin:0 auto 46px">${searchBox('Search messages...', 'mq')}</div><div class="msg"><div><h1>Messages</h1><div class="list">${conversationList()}</div></div><div style="min-width:0;max-width:657px"><div class="chat"><div class="chead"><span class="av"><i class="dot ${p.on ? '' : 'off'}"></i></span><div><b>${p.n}</b>${state.chat ? '' : '<br>Civic Studies Undergrad @ Tufts University'}</div><button data-a="pstar" aria-label="Star conversation" style="font-size:24px">${p.star ? '★' : '☆'}</button></div><div class="log" id="log">${p.log.map((l) => `<div class="line"><span class="av" style="${l[0] == 'y' ? 'opacity:.6' : ''}"></span><div><b>${l[0] == 'y' ? 'You' : p.n}</b><br>${escapeHtml(l[1])}</div><time>${l[2]}</time></div>`).join('')}</div></div><form class="compose" data-form="msg"><textarea id="m" aria-label="Message" placeholder="Write a message..."></textarea><div class="tools"><span><button type="button" data-a="emo">☺ Add emoji</button></span><button class="send" id="snd" disabled>Send</button></div></form></div></div></main>`,
  );
}

function resourcesPage() {
  return `<div class="page"><div class="title"><h1>Resource Center</h1>${searchBox('Search resources...', 'q')}</div><div class="chips">${['All', 'Events', 'Guides', 'Organizations'].map((c) => `<button data-a="cat" data-i="${c}" class="${state.cat == c ? 'on' : ''}">${c}</button>`).join('')}</div><div class="cards">${
    RESOURCES.filter(
      (r) =>
        (state.cat == 'All' || r[0] == state.cat) &&
        (r[1] + r[2]).toLowerCase().includes(state.q.toLowerCase()),
    )
      .map(
        (r) =>
          `<article class="card"><h3>${r[1]}</h3><p>${r[2]}</p><button class="btn" data-a="rsave" data-i="${r[1]}">Save</button></article>`,
      )
      .join('') || '<p>No resources match.</p>'
  }</div></div>`;
}

function communityPage() {
  return `<div class="page"><div class="title"><h1>Community</h1></div><div class="cards">${state.people.map((p, i) => `<article class="card"><span class="av"></span><h3>${p.n}</h3><p>Community member (sample profile)</p><button class="btn" data-a="dm" data-i="${i}">Send message</button></article>`).join('')}</div></div>`;
}

/* ===== 5. POP-UPS  (quiz and AI assistant) ===== */

function quizOverlay() {
  if (!(currentPage() == 'dashboard' && state.quizOpen)) return '';
  const s = state.step,
    N = QUIZ_QUESTIONS.length;
  if (s > N)
    // The "chart" entry is only an optional resource-card image, not a generated chart.
    return `<div class="veil"><div class="pave" role="dialog" aria-label="Your suggested resources"><div><h2>Paving the Way...</h2><p class="lead">You are on your way to understanding how to become a leader in the grassroots world! These are the resources we suggest you review to gain more insight:</p><button class="btn" data-a="done">Go to Dashboard</button></div><div>${[
      ['nonprofitGuide', 'How to Create your First Nonprofit', 'A step-by-step guide'],
      ['speak', 'Practicing Public Speaking', 'Articles, demonstrations, and coaching materials'],
      ['', 'Existing Organizations', 'Learn from these groups to help expand your ideas!'],
    ]
      .map(
        (r) =>
          `<button class="rec" data-a="rec" data-i="${r[1]}">${r[0] ? `<img src="${IMAGES[r[0]]}" alt="">` : '<span class="ph"></span>'}<div><h3>${r[1]}</h3><p>${r[2]}</p></div></button>`,
      )
      .join('')}</div></div></div>`;
  const shown = s ? [0, 15, 30, 50, 75][s - 1] : 0;
  const q = QUIZ_QUESTIONS[s - 1];
  return `<div class="veil"><form class="quiz" data-form="quiz" role="dialog" aria-label="Experience quiz"><div class="prog"><div class="bar" style="${s ? '' : ''}"><i style="width:${shown}%"></i></div><span>${shown}% completed</span><button type="button" data-a="done" aria-label="Skip quiz">✕</button></div>${s ? `<h3>${s}. &nbsp;${q[0]}</h3>${q[1].map((o, i) => `<label><input type="radio" name="o" id="o${i}" value="${i}" ${state.ans[s] == i ? 'checked' : ''}>${o}</label>`).join('')}<button class="light" id="nx" ${state.ans[s] == null ? 'disabled' : ''}>${s == N ? 'Finish' : 'Next'}</button>` : `<h2>Help us understand your experience level!</h2><p>At Tools for Democracy, we are committed to learning about your experience level and how we can help you in your journey in grassroots organizing. Answer these questions to the best of your ability so we can curate a personalized selection of resources.</p><button class="light">Let’s Go</button>`}</form></div>`;
}

function assistantWidget() {
  const r = currentPage();
  if (['home', 'signup', 'signin'].includes(r) || quizOverlay()) return '';
  if (!state.ai)
    return `<button class="fab" data-a="ai" aria-label="Open AI assistant"><span class="mark"></span></button>`;
  return `<section class="ai" aria-label="AI Assistant"><div class="top"><span class="mark"></span><div><h2>How Can We Help You?</h2>AI Assistant (scripted demo)</div><button data-a="ai" aria-label="Close" style="font-size:22px">✕</button></div><div class="talk" id="talk">${state.talk.map((t) => `<div class="${t[0]}">${escapeHtml(t[1])}</div>`).join('')}<a class="opt" href="#resources" data-a="ai">Go to Resource Center</a><a class="opt" href="#community" data-a="ai">Go to Community</a><button class="opt" data-a="mentor">Talk with a mentor</button></div><form data-form="ai"><span>✦</span><input id="aq" aria-label="Ask the assistant" placeholder="How can we help you?"><button aria-label="Send">➤</button></form></section>`;
}

/* ===== 6. SHOWING PAGES AND SIGNING IN ===== */

const PAGES = {
  home: homePage,
  signup: () => authPage(1),
  signin: () => authPage(0),
  dashboard: dashboardPage,
  workspace: workspacePage,
  saved: savedPage,
  messages: messagesPage,
  resources: resourcesPage,
  community: communityPage,
};

function render() {
  const f = document.activeElement,
    id = f && f.id,
    pos = f && f.selectionStart;
  const page = currentPage();
  find('#app').innerHTML =
    renderHeader() +
    (PAGES[page] || homePage)();
  find('#over').innerHTML = quizOverlay();
  find('#pop').innerHTML = assistantWidget();
  document.querySelectorAll('#app img, #over img').forEach((image) => {
    image.addEventListener('error', () => {
      const fallback = document.createElement('span');
      fallback.className = `${image.className} image-fallback`;
      fallback.textContent = image.alt || 'Image preview unavailable';
      image.replaceWith(fallback);
    });
  });
  if (id) {
    const e = document.getElementById(id);
    if (e) {
      e.focus();
      try {
        e.setSelectionRange(pos, pos);
      } catch (_) {}
    }
  }
  for (const k of ['log', 'talk']) {
    const e = document.getElementById(k);
    if (e) e.scrollTop = e.scrollHeight;
  }
}

function logIn(n) {
  state.in = true;
  state.user = n || 'Avery';
  if (!state.quizDone) {
    state.quizOpen = true;
    state.step = 0;
  }
  goTo('dashboard');
}

function askForName(title, cb) {
  find('#note').innerHTML =
    `<div class="veil"><form class="quiz" data-form="ask" style="min-height:0;width:min(440px,100%)"><label for="v">${escapeHtml(title)}</label><input id="v" required style="width:100%;height:44px;color:#000"><div style="display:flex;justify-content:space-between"><button type="button" data-a="cancel">Cancel</button><button class="light">Add</button></div></form></div>`;
  askForName.cb = cb;
  find('#v').focus();
}

/* ===== 7. EVENTS  (clicks, typing, form submits) ===== */

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-a]');
  if (!t) {
    if (state.menu != null) {
      state.menu = null;
      render();
    }
    return;
  }
  const a = t.dataset.a,
    i = t.dataset.i,
    f = state.files[i];
  if (a == 'sso') return logIn('Avery');
  if (a == 'cancel') {
    find('#note').innerHTML = '';
    return;
  }
  if (a == 'logout') {
    state.in = false;
    state.ai = false;
  }
  if (a == 'menu') state.menu = state.menu == +i ? null : +i;
  if (a == 'star') {
    f.star = !f.star;
    state.menu = null;
  }
  if (a == 'save') {
    f.saved = !f.saved;
    state.menu = null;
  }
  if (a == 'trash') {
    f.trash = !f.trash;
    state.menu = null;
    toast(f.trash ? 'Moved to trash' : 'Restored');
  }
  if (a == 'open') return toast(f.n + ' opened. File editing is not part of this demo.');
  if (a == 'sort') state.sort *= -1;
  if (a == 'folder') state.folder = state.folder == i ? '' : i;
  if (a == 'view') {
    state.view = i;
    state.folder = '';
    state.q = '';
  }
  if (a == 'new')
    return askForName(i == 'file' ? 'Name your new file' : 'Name your new folder', (v) => {
      i == 'file'
        ? state.files.unshift(
            makeFile(v, '', 'today', 0, {
              folder: state.folder,
              shared: state.view == 'Shared',
            }),
          )
        : state.folders.push(v);
      if (!['My Workspace', 'Shared'].includes(state.view)) state.view = 'My Workspace';
    });
  if (a == 'month') {
    const nextMonth = new Date(state.calendarYear, state.calendarMonth + Number(i), 1);
    state.calendarYear = nextMonth.getFullYear();
    state.calendarMonth = nextMonth.getMonth();
  }
  if (a == 'day') {
    const selectedDate = new Date(`${i}T12:00:00`);
    const dateLabel = selectedDate.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    return askForName(`New event on ${dateLabel}`, (title) => {
      state.events.push({ date: i, title });
    });
  }
  if (a == 'chat') {
    state.chat = +i;
    state.people[i].un = 0;
  }
  if (a == 'pstar') state.people[state.chat].star ^= 1;
  if (a == 'emo') {
    find('#m').value += ' 🙂';
    find('#snd').disabled = false;
    return;
  }
  if (a == 'cat') state.cat = i;
  if (a == 'rsave') {
    if (!state.files.some((f) => f.n == i))
      state.files.push(
        makeFile(i, '', 'today', 0, {
          saved: 1,
        }),
      );
    return toast('Saved ' + i);
  }
  if (a == 'dm') {
    state.chat = +i;
    return goTo('messages');
  }
  if (a == 'ai') state.ai = !state.ai;
  if (a == 'mentor') {
    state.ai = false;
    state.chat = 0;
    return goTo('messages');
  }
  if (a == 'done') {
    state.quizOpen = false;
    state.quizDone = true;
  }
  if (a == 'rec') {
    state.quizOpen = false;
    state.quizDone = true;
    state.q = '';
    state.cat = 'All';
    return goTo('resources');
  }
  if (t.tagName == 'A') setTimeout(render);
  else render();
});

document.addEventListener('input', (e) => {
  const k = e.target.dataset.s;
  if (k) {
    state[k] = e.target.value;
    render();
  }
  if (e.target.id == 'm') find('#snd').disabled = !e.target.value.trim();
});

document.addEventListener('change', (e) => {
  if (e.target.name == 'o') {
    state.ans[state.step] = +e.target.value;
    find('#nx').disabled = false;
  }
});

document.addEventListener('keydown', (e) => {
  if (e.target.id == 'm' && e.key == 'Enter' && !e.shiftKey) {
    e.preventDefault();
    e.target.form.requestSubmit();
  }
});

document.addEventListener('submit', (e) => {
  e.preventDefault();
  const k = e.target.dataset.form;
  if (k == 'up') return logIn(find('#first').value.trim());
  if (k == 'in') return logIn(find('#name').value.trim());
  if (k == 'quiz') {
    state.step++;
    render();
  }
  if (k == 'ask') {
    const v = find('#v').value.trim();
    if (v) {
      askForName.cb(v);
      find('#note').innerHTML = '';
      render();
    }
  }
  if (k == 'msg') {
    const v = find('#m').value.trim();
    if (v) {
      state.people[state.chat].log.push(['y', v, currentTime()]);
      find('#m').value = '';
      render();
    }
  }
  if (k == 'ai') {
    const v = find('#aq').value.trim();
    if (v) {
      state.talk.push(
        ['u', v],
        [
          'b',
          /event/i.test(v)
            ? 'The Resource Center has guides on finding, hosting and attending events.'
            : /budget|nonprofit/i.test(v)
              ? 'Start with “How to Create your First Nonprofit” in the Resource Center.'
              : 'This demo has scripted replies. Try one of the options below.',
        ],
      );
      find('#aq').value = '';
      render();
    }
  }
});

addEventListener('hashchange', () => {
  state.menu = null;
  state.q = '';
  if (['dashboard', 'workspace', 'saved', 'messages'].includes(currentPage())) state.in = true;
  render();
  scrollTo(0, 0);
});

if (['dashboard', 'workspace', 'saved', 'messages'].includes(currentPage())) state.in = true;

render();
