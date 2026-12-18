/* AI 群聊头部 UI：成员排、轮流讨论开关与档位。仅本地 UI 状态，不调用后端。 */
const MEMBERS = [
  { name: '谢懒懒', initial: '谢', color: '#5b6478', tags: [['群主', 'owner'], ['在线', 'online']] },
  { name: '守岸人', initial: '守', color: '#7aa5c4', tags: [['主持', 'host'], ['在线', 'online']] },
  { name: '雪璃', initial: '雪', color: '#9b8fd4', tags: [['codex', 'host'], ['在线', 'online']] },
  { name: '猫咪', initial: '猫', color: '#e0a458', tags: [['gemini', 'host'], ['在线', 'online']] },
];
const LEVELS = ['宽松', '温和', '中等', '严格'];

function buildHero() {
  const chatActive = document.getElementById('chat-active');
  if (!chatActive || document.getElementById('group-hero')) return;
  const hero = document.createElement('section');
  hero.id = 'group-hero';
  hero.className = 'group-hero';
  hero.setAttribute('aria-label', 'AI 群聊成员与讨论设置');

  const title = document.createElement('div');
  title.className = 'group-hero-title';
  const h2 = document.createElement('h2');
  h2.textContent = 'AI 群聊';
  const meta = document.createElement('span');
  meta.className = 'group-hero-meta';
  const dot = document.createElement('span');
  dot.className = 'dot';
  meta.append(dot, document.createTextNode(`群主 谢懒懒 · 主持 守岸人 · ${MEMBERS.length} 人在线`));
  title.append(h2, meta);

  const row = document.createElement('div');
  row.className = 'group-members';
  for (const member of MEMBERS) {
    const cell = document.createElement('div');
    cell.className = 'group-member';
    const avatar = document.createElement('div');
    avatar.className = 'group-member-avatar';
    avatar.style.background = member.color;
    avatar.textContent = member.initial;
    const presence = document.createElement('span');
    presence.className = 'presence';
    avatar.append(presence);
    const name = document.createElement('div');
    name.className = 'group-member-name';
    name.textContent = member.name;
    const tags = document.createElement('div');
    tags.className = 'group-member-tags';
    for (const [label, kind] of member.tags) {
      const tag = document.createElement('span');
      tag.className = `group-tag ${kind}`;
      tag.textContent = label;
      tags.append(tag);
    }
    cell.append(avatar, name, tags);
    row.append(cell);
  }

  const panel = document.createElement('div');
  panel.className = 'round-panel';
  const roundRow = document.createElement('div');
  roundRow.className = 'round-row';
  const roundTitle = document.createElement('strong');
  roundTitle.textContent = '轮流讨论';
  const roundState = document.createElement('span');
  roundState.className = 'round-state';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'round-switch';
  toggle.setAttribute('role', 'switch');
  toggle.setAttribute('aria-label', '轮流讨论');
  let enabled = localStorage.getItem('apc-round-discussion') !== 'off';
  const renderToggle = () => {
    toggle.setAttribute('aria-checked', String(enabled));
    roundState.textContent = enabled ? '已开启' : '已关闭';
  };
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    localStorage.setItem('apc-round-discussion', enabled ? 'on' : 'off');
    renderToggle();
  });
  renderToggle();
  roundRow.append(roundTitle, roundState, toggle);
  const desc = document.createElement('p');
  desc.className = 'round-desc';
  desc.textContent = '一个接一个发言，后面的能看到前面的话，接着聊。';

  const levels = document.createElement('div');
  levels.className = 'round-levels';
  const levelsLabel = document.createElement('span');
  levelsLabel.textContent = '档位';
  levels.append(levelsLabel);
  let level = localStorage.getItem('apc-round-level');
  if (!LEVELS.includes(level)) level = '温和';
  const levelButtons = LEVELS.map((name) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'round-level';
    button.textContent = name;
    button.setAttribute('aria-pressed', String(name === level));
    button.addEventListener('click', () => {
      level = name;
      localStorage.setItem('apc-round-level', level);
      for (const other of levelButtons) other.setAttribute('aria-pressed', String(other.textContent === level));
    });
    levels.append(button);
    return button;
  });

  panel.append(roundRow, desc, levels);
  hero.append(title, row, panel);
  const header = chatActive.querySelector('.chat-header');
  if (header) header.after(hero);
  else chatActive.prepend(hero);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildHero);
else buildHero();
