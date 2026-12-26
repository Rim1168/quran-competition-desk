// Lets the app run outside Claude: records are kept in this browser's localStorage.
// Windows of the same browser stay in step, so the student and audience screens work on a projector.
(() => {
  const PRE = 'qcd:', subs = [];
  const read = p => { const x = localStorage.getItem(PRE + p); return x === null ? undefined : JSON.parse(x); };
  const paths = () => Object.keys(localStorage).filter(k => k.startsWith(PRE)).map(k => k.slice(PRE.length));
  const snap = p => { const d = read(p); return { id: p.split('/').pop(), exists: d !== undefined, data: () => d, metadata: { fromCache: false, hasPendingWrites: false } }; };
  const fire = () => subs.forEach(f => setTimeout(f));
  const write = fn => { try { fn(); } catch (e) { return Promise.reject({ code: 'quota_exceeded', message: String(e) }); } fire(); return Promise.resolve(); };
  const listen = f => { subs.push(f); setTimeout(f); return () => { const i = subs.indexOf(f); if (i >= 0) subs.splice(i, 1); }; };
  const db = {
    doc: p => ({
      set: d => write(() => localStorage.setItem(PRE + p, JSON.stringify(d))),
      delete: () => write(() => localStorage.removeItem(PRE + p)),
      onSnapshot: cb => listen(() => cb(snap(p))),
    }),
    collection: c => ({
      onSnapshot: cb => listen(() => {
        const n = c.split('/').length + 1;
        cb({ docs: paths().filter(p => p.startsWith(c + '/') && p.split('/').length === n).sort().map(snap), metadata: { fromCache: false } });
      }),
    }),
  };
  addEventListener('storage', e => { if (e.key === null || e.key.startsWith(PRE)) fire(); });
  const downloads = {
    save: async ({ filename, data }) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
      a.download = filename; document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      return { status: 'saved' };
    },
  };
  const user = { isOwner: async () => true, canEdit: async () => true, id: async () => null };
  window.claude = { use: async n => ({ db, downloads, user })[n] ?? null };
  window.qcdStore = {
    all: () => Object.fromEntries(paths().filter(p => !p.startsWith('lock/')).map(p => [p, read(p)])),
    restore: o => write(() => {
      const old = paths().filter(p => !p.startsWith('lock/')).map(p => [p, localStorage.getItem(PRE + p)]);
      try { old.forEach(([p]) => localStorage.removeItem(PRE + p)); Object.entries(o).forEach(([p, d]) => localStorage.setItem(PRE + p, JSON.stringify(d))); }
      catch (e) { Object.keys(o).forEach(p => localStorage.removeItem(PRE + p)); old.forEach(([p, x]) => localStorage.setItem(PRE + p, x)); throw e; }
    }),
  };
})();
