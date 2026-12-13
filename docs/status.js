// The sample player and catalog are static. Check the inference API independently.
function attachStatus(workspace) {
  const area = workspace.querySelector('.section_heading p');
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.className = 'text_button';
  retry.textContent = '重新检测';
  area.replaceChildren(status, ' ', retry);
  let online = false;
  function updateButton() {
    const button = workspace.querySelector('button[type=submit]');
    if (button) button.hidden = !online;
    if (button) button.style.display = online ? '' : 'none';
  }
  async function check() {
    retry.hidden = true;
    retry.style.display = 'none';
    status.textContent = '正在检查实时处理服务…';
    try {
      const res = await fetch('https://121.36.97.231/api/health', {
        signal: AbortSignal.timeout(5000), cache: 'no-store', credentials: 'omit'
      });
      online = res.ok && (await res.json()).status === 'ok';
    } catch { online = false; }
    status.textContent = online ? '实时处理服务在线' : '实时处理服务暂时无法连接，样例可正常试听。';
    retry.hidden = online;
    retry.style.display = online ? 'none' : '';
    updateButton();
  }
  retry.onclick = check;
  workspace.addEventListener('submit', e => {
    if (!online) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  updateButton();
  check();
  return updateButton;
}

const workspaces = new WeakMap();
function refresh() {
  if (location.hash !== '#/methods/group_a036_voice_guard') return;
  const el = document.querySelector('#workspace');
  if (!el) return;
  if (!workspaces.has(el)) workspaces.set(el, attachStatus(el));
  workspaces.get(el)();
}
new MutationObserver(refresh).observe(document.querySelector('#root'), {childList:true, subtree:true});
refresh();
