const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const scene = $('#scene');
const taskList = $('#taskList');
const keywordCloud = $('#keywordCloud');
const suggestions = $('#suggestions');
const toast = $('#toast');

let savedTheme = 'mist';
try { savedTheme = localStorage.getItem('qixun-theme') || 'mist'; } catch {}

const state = {
  view: 'today',
  filter: 'pending',
  query: '',
  theme: savedTheme,
  scanned: 127,
  tasks: [
    {
      id: 't1',
      title: '提交秋招作品集最终版',
      summary: '今晚 22:00 前把 PDF 发到班级群，文件命名为「学号_姓名_产品设计」。',
      source: 'qq',
      sourceName: '2026 届产品设计群',
      time: '14:32',
      due: '今天 22:00',
      tag: '@全体成员',
      group: true,
      urgent: true,
      completed: false,
      original: '@全体成员 同学们注意，秋招作品集最终版今天 22:00 前发群里，PDF 命名格式：学号_姓名_产品设计。晚交不再统一打包。'
    },
    {
      id: 't2',
      title: '确认周三周会改到 10:30',
      summary: '会议地点改为 5A 会议室，需要提前准备本周数据看板，并在会前发到项目群。',
      source: 'feishu',
      sourceName: '增长实习项目群',
      time: '13:47',
      due: '明天 10:30',
      tag: '改时间',
      group: true,
      urgent: true,
      completed: false,
      original: '同步一下，本周周会改到周三上午 10:30，会议室 5A。请大家周二下班前把本周数据看板发到群里，谢谢。'
    },
    {
      id: 't3',
      title: '填写实习周报和打车报销单',
      summary: '周报与报销单都在周五 18:00 前提交，报销记得附上行程单截图。',
      source: 'wechat',
      sourceName: '内容运营实习生群',
      time: '11:18',
      due: '周五 18:00',
      tag: '截止',
      group: true,
      urgent: false,
      completed: false,
      original: '提醒：本周实习周报和打车报销单请在周五 18:00 前提交，报销一定要附行程单截图，缺材料会退回。'
    },
    {
      id: 't4',
      title: '到值班室领取实验室门禁卡',
      summary: '今晚 18:30 前到 3 号楼 201 领取新门禁卡，领取时需出示学生证。',
      source: 'qq',
      sourceName: '数字媒体实验室',
      time: '09:56',
      due: '今天 18:30',
      tag: '临时通知',
      group: true,
      urgent: false,
      completed: false,
      original: '临时通知：新门禁卡已到，请还没领取的同学今晚 18:30 前到 3 号楼 201 领取，带好学生证。'
    },
    {
      id: 'c1',
      title: '确认周末团建报名',
      summary: '已在群里回复参加，并提交饮食偏好。',
      source: 'wechat',
      sourceName: '产品组日常群',
      time: '昨天',
      due: '已完成',
      tag: '收到请回复',
      group: true,
      urgent: false,
      completed: true,
      original: '周末团建报名的同学，请在群里回复参加，并补充饮食忌口，今晚统计人数。'
    },
    {
      id: 'c2',
      title: '把导师要的参考资料发过去',
      summary: '已整理成压缩包发送，导师确认收到。',
      source: 'wechat',
      sourceName: '导师',
      time: '昨天',
      due: '已完成',
      tag: '私聊',
      group: false,
      urgent: false,
      completed: true,
      original: '你之前提到的那几篇参考资料，整理一下发我，我下午看一下。'
    }
  ],
  keywords: ['@全体成员', '截止', '改时间', '临时通知', '收到请回复'],
  suggestedKeywords: ['@所有人', '加急', '明早交', '答辩', '报销', '值班', '面试', '记得确认'],
  settings: {
    summary: true,
    sound: false,
    merge: true,
    motion: true,
    peek: true,
    permission: true,
    launch: false
  },
  sources: { wechat: true, qq: true, feishu: true, dingtalk: false }
};

const demoMessages = [
  {
    title: '今晚 20:00 前确认实验室排班',
    summary: '导师临时调整了本周排班，请在今晚 20:00 前回复是否可参加周三晚间值班。',
    source: 'wechat',
    sourceName: '实验室通知群',
    time: '刚刚',
    due: '今天 20:00',
    tag: '临时通知',
    group: true,
    urgent: true,
    original: '临时调整：本周实验室晚间排班有变化，请看到消息的同学今晚 20:00 前回复周三晚能否值班。'
  },
  {
    title: '补交奖学金申请材料',
    summary: '成绩单盖章版还未提交，需要在明天中午 12:00 前交到学院办公室。',
    source: 'qq',
    sourceName: '学院年级通知群',
    time: '刚刚',
    due: '明天 12:00',
    tag: '加急',
    group: true,
    urgent: true,
    original: '@所有人 奖学金申请还缺成绩单盖章版，请明天中午 12:00 前交到学院办公室，逾期不再补收。'
  },
  {
    title: '明早同步客户访谈结论',
    summary: '负责人希望在明早 9:30 的同步会上看到访谈结论和三条产品建议。',
    source: 'feishu',
    sourceName: '用户研究项目群',
    time: '刚刚',
    due: '明早 09:30',
    tag: '明早交',
    group: true,
    urgent: true,
    original: '辛苦把这次客户访谈的结论整理一下，明早 9:30 同步会上过，最好带上三条明确的产品建议。'
  }
];

let demoIndex = 0;
let toastTimer = null;
let pulseTimer = null;

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function sourceLabel(source) {
  return { qq: 'Q', wechat: '微', feishu: '飞', dingtalk: '钉' }[source] || '讯';
}

function pendingTasks() {
  return state.tasks.filter(task => !task.completed);
}

function completedTasks() {
  return state.tasks.filter(task => task.completed);
}

function getVisibleTasks() {
  let list = state.tasks.filter(task => {
    if (state.filter === 'completed') return task.completed;
    if (task.completed) return false;
    if (state.filter === 'urgent') return task.urgent;
    if (state.filter === 'group') return task.group;
    return true;
  });
  if (state.query.trim()) {
    const q = state.query.trim().toLowerCase();
    list = list.filter(task => [task.title, task.summary, task.sourceName, task.tag, task.original]
      .join(' ').toLowerCase().includes(q));
  }
  return list;
}

function taskMarkup(task) {
  return `
    <article class="task-item ${task.completed ? 'is-completed' : ''}" data-task-id="${task.id}" style="--source-color:${task.urgent ? 'var(--accent)' : 'var(--primary)'}">
      <button class="task-check" type="button" data-complete="${task.id}" aria-label="${task.completed ? '恢复为待处理' : '标记为已完成'}">
        <svg class="icon"><use href="#i-check"/></svg>
      </button>
      <div class="task-main">
        <div class="task-top">
          <span class="source-chip">
            <span class="source-logo source-${task.source}">${sourceLabel(task.source)}</span>
            <span class="source-name">${escapeHtml(task.sourceName)}</span>
          </span>
          <span class="task-time">${escapeHtml(task.time)}</span>
        </div>
        <div class="task-title-row">
          <h3 class="task-title">${escapeHtml(task.title)}</h3>
          <span class="due-pill ${task.completed ? 'neutral' : ''}">
            <svg class="icon"><use href="#i-clock"/></svg>${escapeHtml(task.due)}
          </span>
        </div>
        <p class="task-summary">${escapeHtml(task.summary)}</p>
        <div class="task-meta">
          <span class="keyword-tag"># ${escapeHtml(task.tag)}</span>
          <button class="excerpt-toggle" type="button" data-excerpt="${task.id}" aria-expanded="false">
            查看原消息 <svg class="icon"><use href="#i-chevron"/></svg>
          </button>
        </div>
        <div class="message-excerpt"><div><blockquote>${escapeHtml(task.original)}</blockquote></div></div>
      </div>
    </article>
  `;
}

function renderTasks() {
  const list = getVisibleTasks();
  taskList.innerHTML = list.length
    ? list.map(taskMarkup).join('')
    : `<div class="empty-state"><div><strong>${state.filter === 'completed' ? '完成栏还是空的' : '这里暂时没有任务'}</strong><p>${state.query ? '换个词搜索看看，或者清空搜索条件。' : '小栖会继续安静地替你守着重要消息。'}</p></div></div>`;
  updateCounts();
}

function updateCounts() {
  const pending = pendingTasks().length;
  const completed = completedTasks().length;
  const total = pending + completed;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  $$('[data-pending-count]').forEach(el => { el.textContent = pending; });
  $$('[data-completed-count]').forEach(el => { el.textContent = completed; });
  $$('[data-filter-count="pending"]').forEach(el => { el.textContent = pending; });
  $$('[data-filter-count="urgent"]').forEach(el => { el.textContent = state.tasks.filter(t => !t.completed && t.urgent).length; });
  $$('[data-filter-count="group"]').forEach(el => { el.textContent = state.tasks.filter(t => !t.completed && t.group).length; });
  $$('[data-filter-count="completed"]').forEach(el => { el.textContent = completed; });
  $('#scannedCount').textContent = state.scanned;
  $('#rightScanned').textContent = state.scanned;
  $('#importantCount').textContent = total;
  $('#rightImportant').textContent = total;
  $('#progressRing').style.setProperty('--progress', progress);
  $('#progressText').textContent = `${progress}%`;

  const petUnread = $('#petUnread');
  const peekBadge = $('#peekBadge');
  [petUnread, peekBadge].forEach(badge => {
    badge.textContent = pending;
    badge.classList.toggle('is-empty', pending === 0);
  });
  $('#petButton').setAttribute('aria-label', `打开栖讯，有 ${pending} 条重要消息`);
  $('#edgePeek').setAttribute('aria-label', `打开栖讯，有 ${pending} 条重要消息`);
  $('#petBubble').innerHTML = pending
    ? `<b>${pending} 条</b>重要的，<br>我都替你看着。`
    : `都处理完啦，<br>今天可以松口气。`;
  const navBadge = $('.nav-badge');
  if (navBadge) navBadge.textContent = pending;
  const mobilePending = $('[data-mobile-pending]');
  if (mobilePending) mobilePending.textContent = pending;
}

function showToast(message, actionLabel, action) {
  clearTimeout(toastTimer);
  toast.innerHTML = '';
  const text = document.createElement('span');
  text.textContent = message;
  toast.appendChild(text);
  if (actionLabel && action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = actionLabel;
    button.addEventListener('click', () => {
      action();
      toast.classList.remove('show');
    }, { once: true });
    toast.appendChild(button);
  }
  requestAnimationFrame(() => toast.classList.add('show'));
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3800);
}

function celebrate(anchor) {
  if (!state.settings.motion) return;
  const celebration = $('#celebration');
  const rect = anchor.getBoundingClientRect();
  const colors = ['var(--accent)', 'var(--primary)', '#f5c45b', '#54b08d'];
  for (let i = 0; i < 8; i++) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.style.left = `${rect.left + rect.width / 2}px`;
    spark.style.top = `${rect.top + rect.height / 2}px`;
    spark.style.background = colors[i % colors.length];
    spark.style.setProperty('--dx', `${(Math.random() - .5) * 120}px`);
    spark.style.setProperty('--dy', `${-25 - Math.random() * 85}px`);
    spark.style.setProperty('--rot', `${(Math.random() - .5) * 240}deg`);
    celebration.appendChild(spark);
    setTimeout(() => spark.remove(), 900);
  }
}

function toggleTask(id, anchor) {
  const task = state.tasks.find(item => item.id === id);
  if (!task) return;
  task.completed = !task.completed;
  if (task.completed && anchor) celebrate(anchor);
  renderTasks();
  if (task.completed) {
    showToast(`已完成「${task.title}」`, '撤销', () => {
      task.completed = false;
      renderTasks();
    });
  } else {
    showToast(`已恢复到待处理「${task.title}」`);
  }
}

function switchView(view) {
  state.view = view;
  $$('.nav-item, .mobile-nav-item').forEach(item => {
    const active = item.dataset.view === view;
    item.classList.toggle('active', active);
    item.toggleAttribute('aria-current', active);
  });
  $$('[data-view-panel]').forEach(panel => panel.classList.toggle('active', panel.dataset.viewPanel === view));
  const copy = {
    today: ['今天', '从群聊噪音里，留下真正要紧的事'],
    keywords: ['关键词', '决定什么消息值得叫醒你'],
    appearance: ['外观', '让桌宠和界面变成你喜欢的样子'],
    sources: ['消息来源', '授权、连接与隐私都在这里']
  };
  $('#pageTitle').textContent = copy[view][0];
  $('#pageSubtitle').textContent = copy[view][1];
  $('#contentScroll').scrollTo({ top: 0, behavior: state.settings.motion ? 'smooth' : 'auto' });
}

function setFilter(filter) {
  state.filter = filter;
  $$('.filter-tab').forEach(tab => {
    const active = tab.dataset.filter === filter;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  renderTasks();
}

function applyTheme(theme) {
  state.theme = theme;
  document.body.dataset.theme = theme;
  $$('.theme-option').forEach(option => option.classList.toggle('selected', option.dataset.themeOption === theme));
  try { localStorage.setItem('qixun-theme', theme); } catch {}
}

function renderKeywords() {
  keywordCloud.innerHTML = state.keywords.length
    ? state.keywords.map(keyword => `
        <span class="keyword-pill">${escapeHtml(keyword)}
          <button type="button" data-remove-keyword="${escapeHtml(keyword)}" aria-label="移除关键词 ${escapeHtml(keyword)}">
            <svg class="icon"><use href="#i-x"/></svg>
          </button>
        </span>
      `).join('')
    : '<span style="color:var(--muted-2);font-size:10px">还没有关键词，先添加一个你最不想错过的词。</span>';

  suggestions.innerHTML = state.suggestedKeywords.map(keyword => {
    const enabled = state.keywords.includes(keyword);
    return `<button class="suggestion" type="button" data-add-keyword="${escapeHtml(keyword)}" ${enabled ? 'disabled' : ''}>
      <svg class="icon"><use href="#i-plus"/></svg>${escapeHtml(keyword)}${enabled ? ' · 已启用' : ''}
    </button>`;
  }).join('');
}

function addKeyword(keyword) {
  const trimmed = keyword.trim();
  if (!trimmed) return;
  if (state.keywords.some(item => item.toLowerCase() === trimmed.toLowerCase())) {
    showToast('这个关键词已经启用啦');
    return;
  }
  state.keywords.push(trimmed);
  renderKeywords();
  showToast(`已启用关键词「${trimmed}」`);
}

function openApp() {
  scene.classList.remove('app-closed');
  const pending = pendingTasks().length;
  setTimeout(() => $('#searchInput').focus({ preventScroll: true }), 420);
  showToast(pending ? `栖讯已打开，${pending} 条重要消息都在这里` : '栖讯已打开，今天的待办都处理完了');
}

function closeApp() {
  scene.classList.add('app-closed');
  setTimeout(() => $('#edgePeek').focus({ preventScroll: true }), 500);
}

function pulseBadges() {
  $$('.pet-unread, .peek-badge').forEach(badge => badge.classList.add('pulse'));
  clearTimeout(pulseTimer);
  pulseTimer = setTimeout(() => $$('.pet-unread, .peek-badge').forEach(badge => badge.classList.remove('pulse')), 650);
}

function simulateMessage() {
  const template = demoMessages[demoIndex % demoMessages.length];
  demoIndex += 1;
  const task = { ...template, id: `demo-${Date.now()}`, completed: false };
  state.tasks.unshift(task);
  state.scanned += 1;
  setFilter('pending');
  switchView('today');
  renderTasks();
  pulseBadges();
  showToast(`小栖捕捉到一条重要消息：${task.title}`);
}

taskList.addEventListener('click', event => {
  const completeButton = event.target.closest('[data-complete]');
  if (completeButton) {
    toggleTask(completeButton.dataset.complete, completeButton);
    return;
  }
  const excerptButton = event.target.closest('[data-excerpt]');
  if (excerptButton) {
    const item = excerptButton.closest('.task-item');
    const expanded = item.classList.toggle('expanded');
    excerptButton.setAttribute('aria-expanded', String(expanded));
    excerptButton.firstChild.textContent = expanded ? '收起原消息 ' : '查看原消息 ';
  }
});

$$('.filter-tab').forEach(tab => tab.addEventListener('click', () => setFilter(tab.dataset.filter)));
$$('.nav-item, .mobile-nav-item').forEach(item => item.addEventListener('click', () => switchView(item.dataset.view)));

$('#keywordForm').addEventListener('submit', event => {
  event.preventDefault();
  const input = $('#keywordInput');
  addKeyword(input.value);
  input.value = '';
});

keywordCloud.addEventListener('click', event => {
  const button = event.target.closest('[data-remove-keyword]');
  if (!button) return;
  const keyword = button.dataset.removeKeyword;
  state.keywords = state.keywords.filter(item => item !== keyword);
  renderKeywords();
  showToast(`已停用关键词「${keyword}」`);
});

suggestions.addEventListener('click', event => {
  const button = event.target.closest('[data-add-keyword]');
  if (button) addKeyword(button.dataset.addKeyword);
});

$$('.switch').forEach(switchButton => {
  switchButton.addEventListener('click', () => {
    const checked = switchButton.getAttribute('aria-checked') !== 'true';
    switchButton.setAttribute('aria-checked', String(checked));
    const setting = switchButton.dataset.setting;
    const source = switchButton.dataset.source;
    if (setting) state.settings[setting] = checked;
    if (source) state.sources[source] = checked;
    if (setting === 'motion') document.body.classList.toggle('motion-off', !checked);
    if (setting === 'peek') $('#edgePeek').style.visibility = checked ? '' : 'hidden';
    if (setting === 'permission') showToast(checked ? '已允许读取本地通知' : '已暂停读取本地通知');
    if (source) {
      const labels = { wechat: '微信', qq: 'QQ', feishu: '飞书', dingtalk: '钉钉' };
      showToast(`${labels[source]}消息源已${checked ? '开启' : '关闭'}`);
    }
  });
});

$$('.theme-option').forEach(option => {
  option.addEventListener('click', () => {
    applyTheme(option.dataset.themeOption);
    showToast(`已换成「${option.querySelector('b').textContent}」配色`);
  });
});

$('#sizeToggle').addEventListener('click', event => {
  const button = event.target.closest('[data-size]');
  if (!button) return;
  const scale = { small: '.82', medium: '1', large: '1.12' }[button.dataset.size];
  document.body.dataset.petSize = button.dataset.size;
  document.documentElement.style.setProperty('--pet-scale', scale);
  $$('#sizeToggle button').forEach(item => item.classList.toggle('active', item === button));
  showToast(`桌宠大小已调整为「${button.textContent.trim()}」`);
});

$('#searchInput').addEventListener('input', event => {
  state.query = event.target.value;
  if (state.view !== 'today') switchView('today');
  renderTasks();
});

document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    switchView('today');
    $('#searchInput').focus();
  }
  if (event.key === 'Escape' && !scene.classList.contains('app-closed')) {
    if (document.activeElement === $('#searchInput')) {
      $('#searchInput').value = '';
      state.query = '';
      renderTasks();
      $('#searchInput').blur();
    } else {
      closeApp();
    }
  }
});

$('#minimizeApp').addEventListener('click', closeApp);
$('#edgePeek').addEventListener('click', openApp);
$('#petButton').addEventListener('click', () => {
  if (scene.classList.contains('app-closed')) {
    openApp();
  } else {
    $('#petButton').animate(
      [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(-8px) rotate(-2deg)' }, { transform: 'translateY(0) rotate(0)' }],
      { duration: 450, easing: 'ease-out' }
    );
    showToast('小栖已经帮你打开啦，重要消息都在左边');
  }
});
$('#simulateTop').addEventListener('click', simulateMessage);
$('#simulateSide').addEventListener('click', simulateMessage);

function setDate() {
  const now = new Date();
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  $('#desktopDate').textContent = `${now.getMonth() + 1}月${now.getDate()}日 · ${weekdays[now.getDay()]}`;
  const hour = now.getHours();
  $('#greeting').textContent = `${hour < 11 ? '早上好' : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好'}，今天也只处理要紧的`;
}

document.documentElement.style.setProperty('--pet-scale', '1');
setDate();
applyTheme(state.theme);
renderKeywords();
renderTasks();

