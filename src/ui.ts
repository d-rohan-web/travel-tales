// Small shared helpers for page scripts.

let timer: number | undefined;

export function toast(msg: string, action?: { label: string; run: () => void }) {
  let el = document.querySelector<HTMLElement>('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    document.body.append(el);
  }
  const box = el;
  box.replaceChildren(msg);
  if (action) {
    const b = document.createElement('button');
    b.textContent = action.label;
    b.onclick = () => { action.run(); box.classList.remove('show'); };
    box.append(b);
  }
  box.classList.add('show');
  clearTimeout(timer);
  timer = window.setTimeout(() => box.classList.remove('show'), action ? 8000 : 2500);
}

export async function share(data: { title: string; text?: string; url: string }) {
  if (navigator.share) {
    try { await navigator.share(data); } catch { /* user closed the share sheet */ }
    return;
  }
  await navigator.clipboard.writeText(data.url);
  toast('Link copied');
}
