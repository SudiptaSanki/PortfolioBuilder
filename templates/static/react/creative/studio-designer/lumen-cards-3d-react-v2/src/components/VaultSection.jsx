import { useCallback, useRef, useState } from 'react';
import { Copy } from 'lucide-react';
import Motif from './Motif.jsx';
import { EDITIONS, VAULT_STATES, money } from '../data/content.js';

function buildVaultText(vault) {
  const owned = EDITIONS.filter((e) => vault[e.id] === 'owned');
  const wanted = EDITIONS.filter((e) => vault[e.id] === 'wanted');
  const onhold = EDITIONS.filter((e) => vault[e.id] === 'onhold');
  const lines = ['Lumen Atelier vault', `Collected: ${owned.length} of ${EDITIONS.length}`, ''];
  const groups = [
    ['Owned', owned],
    ['Wanted', wanted],
    ['On hold', onhold],
  ];
  let any = false;
  groups.forEach(([label, list]) => {
    if (!list.length) return;
    any = true;
    lines.push(label);
    list.forEach((e) => lines.push(`- ${e.serial} ${e.name} (${e.edition})`));
    lines.push('');
  });
  if (!any) lines.push('No editions marked yet.');
  return lines.join('\n').trim();
}

async function writeClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) {
    /* fall through to the textarea path */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (err) {
    return false;
  }
}

export default function VaultSection({ vault, onSet, onClear }) {
  const [status, setStatus] = useState('');
  const timer = useRef(null);

  const owned = EDITIONS.filter((e) => vault[e.id] === 'owned');
  const wanted = EDITIONS.filter((e) => vault[e.id] === 'wanted');
  const onhold = EDITIONS.filter((e) => vault[e.id] === 'onhold');
  const marked = owned.length + wanted.length + onhold.length;
  const value = owned.reduce((sum, e) => sum + e.price, 0);

  const flash = useCallback((msg) => {
    setStatus(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(''), 2400);
  }, []);

  const copyList = useCallback(async () => {
    const ok = await writeClipboard(buildVaultText(vault));
    flash(ok ? 'Vault list copied' : 'Could not reach the clipboard');
  }, [vault, flash]);

  return (
    <section id="vault" className="section section--alt" data-section="vault">
      <div className="wrap">
        <div className="sec-head">
          <h2>Collector vault</h2>
          <p className="lede">
            Mark what you own, what you are hunting and what you have on hold. Status is saved in this browser only, so
            it is waiting when you come back.
          </p>
        </div>

        <div className="vault-top panel">
          <div className="vault-progress">
            <p className="vault-count" data-vault-progress={owned.length} data-vault-wanted={wanted.length} data-vault-onhold={onhold.length}>
              <strong>
                {owned.length} of {EDITIONS.length}
              </strong>{' '}
              collected
            </p>
            <div
              className="vault-bar"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={EDITIONS.length}
              aria-valuenow={owned.length}
              aria-label="Editions collected"
            >
              <span style={{ width: `${(owned.length / EDITIONS.length) * 100}%` }} />
            </div>
            <p className="vault-sub">
              {wanted.length} wanted, {onhold.length} on hold
              {owned.length > 0 ? `, ${money(value)} at issue price` : ''}
            </p>
          </div>
          <div className="vault-tools">
            <button type="button" className="btn btn-ghost" data-copy-vault onClick={copyList}>
              <Copy size={15} strokeWidth={1.9} aria-hidden="true" />
              <span>Copy vault list</span>
            </button>
            <button type="button" className="btn btn-text" data-clear-vault onClick={onClear} disabled={marked === 0}>
              Clear vault
            </button>
            <span className="vault-status" role="status" aria-live="polite" data-copy-status>
              {status}
            </span>
          </div>
        </div>

        <ul className="vault-list" aria-label="Vault checklist">
          {EDITIONS.map((ed) => {
            const cur = vault[ed.id] || null;
            return (
              <li key={ed.id} className={`vault-row${cur ? ` is-${cur}` : ''}`} data-vault-row={ed.id} data-vault-state={cur || 'none'}>
                <span className="vault-art" style={{ '--trim': ed.trim }}>
                  <Motif id={ed.id} className="motif" />
                </span>
                <div className="vault-id">
                  <span className="mono vault-serial">{ed.serial}</span>
                  <span className="vault-name">{ed.name}</span>
                  <span className="mono vault-meta">
                    {ed.edition}, {ed.foil.toLowerCase()}
                  </span>
                </div>
                <div className="vault-states" role="group" aria-label={`Vault status for ${ed.serial} ${ed.name}`}>
                  {VAULT_STATES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`vault-btn vault-btn--${s.id}`}
                      data-vault-set={`${ed.id}:${s.id}`}
                      aria-pressed={cur === s.id}
                      onClick={() => onSet(ed.id, cur === s.id ? null : s.id)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
