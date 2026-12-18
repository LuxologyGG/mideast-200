// Instructor sign-in and site editing: the pieces pages use (Editable, Note), the layer that applies
// and edits text everywhere (EditLayer), and the instructor pages (sign in, setup link, dashboard).
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Check, Copy, KeyRound, LogOut, Mail, Pencil, StickyNote, Undo2, UserPlus, X} from 'lucide-react';
import {breachCount, rpc} from './api';
import {authed, checkSession, finishSetup, getCms, loadContent, saveEdit, setEditing, signIn, signOut, undoEdit, useCms} from './store';
import {applyOverrides, caretNode, countOnPage, keyOf, norm, originalOf, skipped, textAt} from './engine';
import './cms.css';

const SITE = 'https://mideast-200.vercel.app/';
const setupUrl = token => `${SITE}#/instructor/setup?t=${token}`;
const ROLE = {owner: 'Site owner', admin: 'Instructor', editor: 'Editor'};
const when = d => d ? new Date(d).toLocaleString([], {month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'}) : '';
const firstName = n => (n || '').split(' ')[0];
const SAVE_ERR = {
  auth: 'Your session ended. Sign in again to keep editing.',
  rate: 'That’s a lot of changes in one hour. Wait a little and try again.',
  long: 'That’s too long to save here.',
  key: 'This text can’t be edited.'
};

// Text with a stable key that instructors can change. Without an edit it shows its children.
export function Editable({k, children, as: Tag = 'span', className}) {
  const {overrides} = useCms();
  const v = overrides['k:' + k];
  return <Tag className={className} data-cms-key={'k:' + k} data-cms-orig={typeof children === 'string' ? children : undefined}>{v ?? children}</Tag>;
}

const URL_RE = /(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)\]])/g;
function Linked({text}) {
  return text.split(URL_RE).map((part, i) => i % 2
    ? <a key={i} href={part} target="_blank" rel="noopener noreferrer">{part}</a>
    : <React.Fragment key={i}>{part}</React.Fragment>);
}

// A note instructors can add for students. Hidden until one is written; editing mode shows where it goes.
export function Note({id, className = ''}) {
  const {overrides, editing} = useCms();
  const key = 'n:' + id;
  const text = overrides[key];
  if (!text) return editing
    ? <button type="button" className="cms-add-note" data-cms-ui onClick={e => openEditor({kind: 'note', key, current: '', x: e.clientX, y: e.clientY})}><StickyNote size={14}/> Add a note for students here</button>
    : null;
  return <aside className={'cms-note ' + className} data-cms-key={key}>
    <b className="cms-note-h"><StickyNote size={14}/> Note from your instructors</b>
    <p><Linked text={text}/></p>
  </aside>;
}

const openEditor = detail => window.dispatchEvent(new CustomEvent('cms:edit', {detail}));

function boxFor(el, node, x, y) {
  const {overrides} = getCms();
  if (el) {
    const key = el.dataset.cmsKey, kind = key.startsWith('n:') ? 'note' : 'field';
    const orig = el.dataset.cmsOrig ?? null, cur = overrides[key];
    return {kind, key, orig, current: cur ?? orig ?? el.textContent, overridden: kind === 'field' && cur != null, x, y};
  }
  const key = keyOf(node), orig = norm(originalOf(node)), cur = overrides[key];
  return {kind: 'text', key, orig, current: cur ?? orig, overridden: cur != null, count: countOnPage(key), x, y};
}

function Editor({box, onClose}) {
  const [val, setVal] = useState(box.current);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const ta = useRef(null);
  useEffect(() => {const t = ta.current; if (t) {t.focus(); t.setSelectionRange(t.value.length, t.value.length);}}, []);
  const save = async v => {
    setBusy(true); setErr('');
    try {
      const r = await saveEdit(box.key, v);
      if (r.ok) return onClose();
      setErr(SAVE_ERR[r.error] || 'Could not save. Try again.');
    } catch {setErr('Could not reach the server. Check your connection and try again.');}
    setBusy(false);
  };
  const submit = () => {
    if (box.kind === 'note') return save(val.trim() || null);
    const v = norm(val);
    if (!v) return setErr('Text can’t be empty. To undo a change, use “Restore original”.');
    if (box.orig != null && v === norm(box.orig)) return save(null);
    return save(v);
  };
  const w = Math.min(400, window.innerWidth - 16);
  const style = window.innerWidth < 640 ? {left: 8, right: 8, bottom: 8} : {
    left: Math.min(Math.max(12, box.x - 24), window.innerWidth - w - 12),
    top: box.y + 18 > window.innerHeight - 360 ? Math.max(12, box.y - 360) : box.y + 18, width: w
  };
  const title = box.kind === 'note' ? (box.current ? 'Edit note' : 'Add a note') : 'Edit text';
  return <div className="cms-editor" data-cms-ui role="dialog" aria-label={title} style={style}
    onKeyDown={e => {if (e.key === 'Escape') onClose(); if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit();}}>
    <div className="cms-editor-head"><b>{title}</b><button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><X size={15}/></button></div>
    {box.overridden && box.orig != null && <p className="cms-orig"><span>Original</span>{box.orig}</p>}
    <textarea ref={ta} value={val} onChange={e => setVal(e.target.value)} rows={box.kind === 'note' ? 5 : Math.min(8, Math.max(2, Math.ceil((val || '').length / 44)))}
      placeholder={box.kind === 'note' ? 'Write a note for students. Links work.' : ''} aria-label="New text"/>
    {box.kind === 'text' && <p className="cms-hint">{box.count > 1 ? `Changes all ${box.count} spots on this page with exactly this text, and the same text anywhere else on the site.` : 'Changes this text everywhere it appears on the site.'}</p>}
    {box.kind === 'note' && <p className="cms-hint">Shows here for every student. Leave it empty to remove the note.</p>}
    {err && <p className="cms-err" role="alert">{err}</p>}
    <div className="cms-editor-actions">
      <button type="button" className="btn primary small" disabled={busy} onClick={submit}><Check size={14}/> {busy ? 'Saving…' : 'Save'}</button>
      {box.overridden && <button type="button" className="btn ghost small" disabled={busy} onClick={() => save(null)}><Undo2 size={14}/> Restore original</button>}
      {box.kind === 'note' && box.current && <button type="button" className="btn ghost small" disabled={busy} onClick={() => save(null)}>Delete note</button>}
      <span className="cms-kbd">⌘/Ctrl + Enter</span>
    </div>
  </div>;
}

export function EditLayer() {
  const {overrides, session, editing} = useCms();
  const [box, setBox] = useState(null);
  const [hl, setHl] = useState(null);
  useEffect(() => {loadContent(); checkSession();}, []);
  useEffect(() => {applyOverrides(overrides, document.getElementById('root'));}, [overrides]);
  useEffect(() => {
    document.body.classList.toggle('cms-signed', !!session);
    return () => document.body.classList.remove('cms-signed');
  }, [session]);
  useEffect(() => {
    document.body.classList.toggle('cms-editing', editing);
    if (!editing) {setBox(null); setHl(null);}
  }, [editing]);
  useEffect(() => {
    const on = e => {if (getCms().editing) setBox(e.detail);};
    window.addEventListener('cms:edit', on);
    return () => window.removeEventListener('cms:edit', on);
  }, []);
  useEffect(() => {
    if (!editing) return undefined;
    let raf = 0;
    const inPage = t => t?.closest && t.closest('#main') && !t.closest('[data-cms-ui]');
    const onClick = e => {
      if (e.button !== 0 || !inPage(e.target)) return;
      const el = e.target.closest('[data-cms-key]');
      const node = el ? null : textAt(e.clientX, e.clientY, e.target);
      if (!el && !node) return;
      e.preventDefault(); e.stopPropagation();
      setHl(null);
      setBox(boxFor(el, node, e.clientX, e.clientY));
    };
    const onMove = e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const t = e.target;
        if (!inPage(t)) return setHl(null);
        const el = t.closest('[data-cms-key]');
        if (el) return setHl(el.getBoundingClientRect());
        const n = caretNode(e.clientX, e.clientY);
        if (n && n.nodeType === 3 && t.contains(n) && !skipped(n) && keyOf(n)) {const r = document.createRange(); r.selectNodeContents(n); setHl(r.getBoundingClientRect());}
        else setHl(null);
      });
    };
    const clear = () => setHl(null);
    document.addEventListener('click', onClick, true);
    document.addEventListener('mousemove', onMove, {passive: true});
    window.addEventListener('scroll', clear, {passive: true});
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', clear);
      cancelAnimationFrame(raf);
    };
  }, [editing]);
  if (!session) return null;
  return <>
    {editing && hl && <div className="cms-hl" data-cms-ui aria-hidden="true" style={{left: hl.left - 4, top: hl.top - 3, width: hl.width + 8, height: hl.height + 6}}/>}
    {box && <Editor key={box.key + box.x + box.y} box={box} onClose={() => setBox(null)}/>}
    <div className={'cms-bar' + (editing ? ' on' : '')} data-cms-ui>
      {editing && <span className="cms-bar-tip">Click any text on the page to change it</span>}
      <button type="button" className={'cms-toggle' + (editing ? ' on' : '')} aria-pressed={editing} onClick={() => setEditing(!editing)}>
        <Pencil size={14}/> {editing ? 'Done editing' : 'Edit this site'}</button>
      <a className="cms-bar-link" href="#/instructor" title={`Signed in as ${session.user.name}`}>{firstName(session.user.name)}</a>
    </div>
  </>;
}

// ---------- Instructor pages ----------

export function InstructorPage({path = [], query = {}}) {
  const {session} = useCms();
  if (path[0] === 'setup') return <Setup token={query.t || ''}/>;
  return session ? <Dashboard user={session.user}/> : <SignIn/>;
}

function Head({title, children}) {
  return <header className="mode-head"><div><p className="eyebrow">Instructors</p><h1>{title}</h1>{children && <p className="muted lede">{children}</p>}</div></header>;
}

function SignIn() {
  const [login, setLogin] = useState('');
  const [pw, setPw] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const submit = async e => {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      const r = await signIn(login.trim(), pw);
      if (!r.ok) {
        setPw('');
        setErr(r.error === 'locked' ? 'Too many tries, so sign-in is paused for a while. Try again later, or ask another instructor for a new setup link.' : 'That email or password isn’t right.');
      }
    } catch {setErr('Could not reach the server. Check your connection and try again.');}
    setBusy(false);
  };
  return <section className="cms-page">
    <Head title="Instructor sign in">For MIDEAST 200 instructors. Sign in to fix or update anything on this site: exam details, terms, the timeline, or a note for students.</Head>
    <form className="panel card cms-form" onSubmit={submit}>
      <label>Email or username<input value={login} onChange={e => setLogin(e.target.value)} autoComplete="username" autoCapitalize="none" spellCheck={false} required/></label>
      <label>Password<input type="password" value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" required/></label>
      {err && <p className="cms-err" role="alert">{err}</p>}
      <button className="btn primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      <p className="muted small">First time here? Open the setup link you were sent, type your email and pick a password. Forgot it? Any instructor can send you a new link from their dashboard.</p>
    </form>
  </section>;
}

const SETUP_ERR = {
  email: 'That email doesn’t match the one this link was made for.',
  email_domain: 'Use your @umich.edu email.',
  email_taken: 'That email already has an account.',
  link: 'This link has expired or was already used. Ask an instructor for a new one.',
  locked: 'Too many tries. Wait a while, then try again.'
};

function Setup({token}) {
  const [info, setInfo] = useState(null);
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  useEffect(() => {
    let live = true;
    rpc('m200_setup_check', {p_token: token}).then(r => live && setInfo(r), () => live && setInfo({ok: false, offline: true}));
    return () => {live = false;};
  }, [token]);
  const submit = async e => {
    e.preventDefault(); setErr('');
    if (pw !== pw2) return setErr('The two passwords don’t match.');
    if (pw.length < 10) return setErr('Use at least 10 characters.');
    setBusy(true);
    if (await breachCount(pw) > 0) {setBusy(false); return setErr('That password has shown up in a data breach somewhere. Pick a different one.');}
    try {
      const r = await finishSetup(token, email.trim(), pw);
      if (r.ok) {window.history.replaceState(null, '', '#/instructor'); window.dispatchEvent(new HashChangeEvent('hashchange')); return;}
      setErr(r.error === 'weak' ? r.message : SETUP_ERR[r.error] || 'Something went wrong. Try again.');
    } catch {setErr('Could not reach the server. Check your connection and try again.');}
    setBusy(false);
  };
  if (!info) return <section className="cms-page"><Head title="Set your password"/><p className="muted">Checking your link…</p></section>;
  if (!info.ok) return <section className="cms-page"><Head title="This link doesn’t work">{info.offline ? 'Could not reach the server. Check your connection and reload.' : 'It has expired or was already used. Any instructor can send you a new one from their dashboard.'}</Head>
    <a className="btn secondary" href="#/instructor">Go to sign in</a></section>;
  return <section className="cms-page">
    <Head title={info.reset ? 'Reset your password' : `Welcome, ${firstName(info.name)}`}>{info.reset ? 'Pick a new password for your instructor account.' : 'Set up your instructor account. After this you can sign in from any device and edit anything on the site.'}</Head>
    <form className="panel card cms-form" onSubmit={submit}>
      <p className="cms-acct"><b>{info.name}</b><span className="muted small">Username: {info.username}{info.emailHint ? ` · email ${info.emailHint}` : ''}</span></p>
      <label>Your email<input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder={info.needsEmail ? 'you@umich.edu' : ''} required/></label>
      <label>New password<input type="password" value={pw} onChange={e => setPw(e.target.value)} autoComplete="new-password" minLength={10} required/></label>
      <label>Type it again<input type="password" value={pw2} onChange={e => setPw2(e.target.value)} autoComplete="new-password" minLength={10} required/></label>
      <p className="muted small">At least 10 characters. A short sentence is easy to remember and hard to guess.</p>
      {err && <p className="cms-err" role="alert">{err}</p>}
      <button className="btn primary" disabled={busy}>{busy ? 'Saving…' : 'Save password and sign in'}</button>
    </form>
  </section>;
}

function Dashboard({user}) {
  const admin = user.role === 'owner' || user.role === 'admin';
  return <section className="cms-page">
    <Head title={`Hi, ${firstName(user.name)}.`}>Signed in as {user.name} ({ROLE[user.role] || user.role}).</Head>
    <div className="cms-grid">
      <article className="panel card">
        <h3>Edit the site</h3>
        <p className="muted">Turn on editing, then click any text on any page to change it: exam details, term definitions, dates, the timeline, anything. Every page also gets a spot for a note to students. Changes show for everyone right away, and each one is listed below so it can be undone.</p>
        <div className="row wrap"><button type="button" className="btn primary" onClick={() => {setEditing(true); window.location.hash = '#/';}}><Pencil size={15}/> Start editing</button>
          <button type="button" className="btn ghost" onClick={signOut}><LogOut size={15}/> Sign out</button></div>
      </article>
      {admin && <People me={user}/>}
      <Changes/>
      <Password/>
    </div>
  </section>;
}

function People({me}) {
  const [list, setList] = useState(null);
  const [err, setErr] = useState('');
  const [link, setLink] = useState(null);
  const load = useCallback(async () => {
    try {const r = await authed('m200_users'); if (r.ok) setList(r.users); else setErr('Could not load accounts.');}
    catch {setErr('Could not reach the server.');}
  }, []);
  useEffect(() => {load();}, [load]);
  const issue = async u => {
    setErr('');
    const r = await authed('m200_issue_link', {p_username: u.username}).catch(() => ({ok: false}));
    if (r.ok) {setLink({...u, url: setupUrl(r.token)}); load();} else setErr('Could not make a link. Try again.');
  };
  const toggle = async u => {
    const r = await authed('m200_set_disabled', {p_username: u.username, p_disabled: !u.disabled}).catch(() => ({ok: false}));
    if (r.ok) load(); else setErr('Could not change that account.');
  };
  const status = u => u.disabled ? ['Turned off', 'no'] : u.active ? ['Active', 'ok'] : u.pending ? ['Link sent', 'warn'] : ['Not set up', ''];
  return <article className="panel card cms-people">
    <h3>Instructor accounts</h3>
    <p className="muted small">Only people listed here can sign in. Each person sets their own password from a one-time link that works once and lasts 7 days, and the email they type has to match the one listed.</p>
    {err && <p className="cms-err" role="alert">{err}</p>}
    {!list ? <p className="muted small">Loading…</p> : <ul className="cms-list">{list.map(u => {
      const [label, tone] = status(u);
      const canLink = u.role !== 'owner' || me.role === 'owner';
      const canToggle = u.role !== 'owner' && u.username !== me.username;
      return <li key={u.username}>
        <div className="cms-who"><b>{u.name}</b><span className="muted small">{u.email || 'no email yet'} · {ROLE[u.role] || u.role}{u.lastLogin ? ` · last in ${when(u.lastLogin)}` : ''}</span></div>
        <span className={'chip tiny ' + tone}>{label}</span>
        <div className="row">
          {canLink && <button type="button" className="btn ghost small" onClick={() => issue(u)}><KeyRound size={13}/> {u.active ? 'Reset link' : 'Setup link'}</button>}
          {canToggle && <button type="button" className="btn ghost small" onClick={() => toggle(u)}>{u.disabled ? 'Turn on' : 'Turn off'}</button>}
        </div>
      </li>;
    })}</ul>}
    {link && <LinkBox link={link} onClose={() => setLink(null)}/>}
    <AddPerson onAdded={async u => {await load(); issue(u);}}/>
  </article>;
}

function LinkBox({link, onClose}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {try {await navigator.clipboard.writeText(link.url); setCopied(true);} catch {setCopied(false);}};
  const body = `Hi ${firstName(link.name)},\n\nHere is your link to set a password for the MIDEAST 200 study site:\n${link.url}\n\nType ${link.email || 'your @umich.edu email'} when it asks, then pick a password. The link works once and expires in 7 days.\n\nAfter that, sign in any time at ${SITE}#/instructor and turn on editing to change anything on the site.\n`;
  const mail = `mailto:${encodeURIComponent(link.email || '')}?subject=${encodeURIComponent('Your MIDEAST 200 site login')}&body=${encodeURIComponent(body)}`;
  return <div className="cms-linkbox" role="status">
    <p><b>One-time link for {link.name}</b><span className="muted small"> Works once, for 7 days. Send it only to them.</span></p>
    <input readOnly value={link.url} onFocus={e => e.target.select()} aria-label="Setup link"/>
    <div className="row wrap">
      <button type="button" className="btn small" onClick={copy}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? 'Copied' : 'Copy link'}</button>
      <a className="btn small" href={mail}><Mail size={14}/> Email it</a>
      <button type="button" className="btn ghost small" onClick={onClose}>Done</button>
    </div>
  </div>;
}

const ADD_ERR = {username: 'Usernames are 2 to 32 lowercase letters or numbers.', email: 'Enter a real email address.', name: 'Enter their name.', role: 'Pick a role.', taken: 'That username or email already has an account.', full: 'The account limit is reached.'};

function AddPerson({onAdded}) {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({name: '', email: '', username: '', role: 'admin'});
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const upd = k => e => {
    const v = e.target.value;
    setF(p => {
      const n = {...p, [k]: v};
      if (k === 'email' && (!p.username || p.username === (p.email.split('@')[0] || '').toLowerCase().replace(/[^a-z0-9_.-]/g, ''))) n.username = (v.split('@')[0] || '').toLowerCase().replace(/[^a-z0-9_.-]/g, '');
      return n;
    });
  };
  const submit = async e => {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      const r = await authed('m200_add_user', {p_username: f.username.trim(), p_email: f.email.trim(), p_name: f.name.trim(), p_role: f.role});
      if (r.ok) {const u = {username: f.username.trim().toLowerCase(), name: f.name.trim(), email: f.email.trim().toLowerCase()}; setF({name: '', email: '', username: '', role: 'admin'}); setOpen(false); onAdded(u);}
      else setErr(ADD_ERR[r.error] || 'Could not add that person.');
    } catch {setErr('Could not reach the server.');}
    setBusy(false);
  };
  if (!open) return <button type="button" className="btn secondary small" onClick={() => setOpen(true)}><UserPlus size={14}/> Add an instructor or GSI</button>;
  return <form className="cms-form cms-add" onSubmit={submit}>
    <label>Name<input value={f.name} onChange={upd('name')} required maxLength={80}/></label>
    <label>Email<input type="email" value={f.email} onChange={upd('email')} required autoCapitalize="none" spellCheck={false}/></label>
    <label>Username<input value={f.username} onChange={upd('username')} required pattern="[a-z][a-z0-9_.\-]{1,31}" autoCapitalize="none" spellCheck={false}/></label>
    <label>Can they add other people?<select value={f.role} onChange={upd('role')}><option value="admin">Yes: instructor</option><option value="editor">No: editing only</option></select></label>
    {err && <p className="cms-err" role="alert">{err}</p>}
    <div className="row wrap"><button className="btn primary small" disabled={busy}>{busy ? 'Adding…' : 'Add and make their link'}</button><button type="button" className="btn ghost small" onClick={() => setOpen(false)}>Cancel</button></div>
  </form>;
}

function describe(key) {
  if (key.startsWith('t:')) return {kind: 'Text', what: key.slice(2)};
  if (key.startsWith('k:')) return {kind: 'Detail', what: key.slice(2).replace(/\./g, ' · ')};
  const id = key.slice(2);
  return {kind: 'Note', what: id.startsWith('page:') ? `page ${id.slice(5) || 'home'}` : id.replace(':', ' ')};
}
const clip = (s, n = 140) => s == null ? null : s.length > n ? s.slice(0, n) + '…' : s;

function Changes() {
  const [list, setList] = useState(null);
  const [err, setErr] = useState('');
  const load = useCallback(async () => {
    try {const r = await authed('m200_history', {p_limit: 60}); if (r.ok) setList(r.edits); else setErr('Could not load changes.');}
    catch {setErr('Could not reach the server.');}
  }, []);
  useEffect(() => {load();}, [load]);
  const undo = async id => {const r = await undoEdit(id).catch(() => ({ok: false})); if (r.ok) load(); else setErr('Could not undo that change.');};
  return <article className="panel card cms-changes">
    <h3>Recent changes</h3>
    {err && <p className="cms-err" role="alert">{err}</p>}
    {!list ? <p className="muted small">Loading…</p> : !list.length ? <p className="muted small">No changes yet. Everything on the site is the original text.</p>
      : <ul className="cms-list">{list.map(e => {
        const d = describe(e.key);
        return <li key={e.id}>
          <div className="cms-who"><b>{d.kind}</b> <span className="muted small">{clip(d.what, 90)}</span>
            <span className="cms-diff">{e.old != null ? <del>{clip(e.old)}</del> : <span className="muted small">(original)</span>} → {e.new != null ? <ins>{clip(e.new)}</ins> : <span className="muted small">(back to original)</span>}</span>
            <span className="muted small">{e.who} · {when(e.at)}</span></div>
          <button type="button" className="btn ghost small" onClick={() => undo(e.id)}><Undo2 size={13}/> Undo</button>
        </li>;
      })}</ul>}
  </article>;
}

function Password() {
  const [f, setF] = useState({old: '', next: '', again: ''});
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const submit = async e => {
    e.preventDefault(); setMsg(null);
    if (f.next !== f.again) return setMsg({err: 'The new passwords don’t match.'});
    setBusy(true);
    if (await breachCount(f.next) > 0) {setBusy(false); return setMsg({err: 'That password has shown up in a data breach somewhere. Pick a different one.'});}
    try {
      const r = await authed('m200_password', {p_old: f.old, p_new: f.next});
      if (r.ok) {setF({old: '', next: '', again: ''}); setMsg({ok: 'Password changed. Other devices were signed out.'});}
      else setMsg({err: r.error === 'weak' ? r.message : r.error === 'locked' ? 'Too many tries. Wait a while.' : 'Your current password isn’t right.'});
    } catch {setMsg({err: 'Could not reach the server.'});}
    setBusy(false);
  };
  const upd = k => e => setF(p => ({...p, [k]: e.target.value}));
  return <article className="panel card">
    <h3>Change your password</h3>
    <form className="cms-form" onSubmit={submit}>
      <label>Current password<input type="password" value={f.old} onChange={upd('old')} autoComplete="current-password" required/></label>
      <label>New password<input type="password" value={f.next} onChange={upd('next')} autoComplete="new-password" minLength={10} required/></label>
      <label>Type it again<input type="password" value={f.again} onChange={upd('again')} autoComplete="new-password" minLength={10} required/></label>
      {msg?.err && <p className="cms-err" role="alert">{msg.err}</p>}
      {msg?.ok && <p className="cms-ok" role="status">{msg.ok}</p>}
      <button className="btn secondary small" disabled={busy}>{busy ? 'Saving…' : 'Change password'}</button>
    </form>
  </article>;
}
