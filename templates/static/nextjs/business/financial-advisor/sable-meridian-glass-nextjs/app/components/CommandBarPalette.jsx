'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Hash, List, Palette, Plus, RotateCcw, Search } from 'lucide-react';
import { COMMANDS } from '../lib/data';

const ICONS = {
  plus: Plus,
  palette: Palette,
  rows: List,
  hash: Hash,
  rotate: RotateCcw,
};

const ACCENTS = {
  emerald: '#2DD4BF',
  champagne: '#E2C78E',
};

export default function CommandBarPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [accent, setAccent] = useState('emerald');
  const [compact, setCompact] = useState(false);
  const [draft, setDraft] = useState(false);
  const [reference, setReference] = useState(false);
  const [result, setResult] = useState('No command run yet.');

  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const inputRef = useRef(null);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return COMMANDS;
    return COMMANDS.filter((command) => command.label.toLowerCase().includes(needle));
  }, [query]);

  const active = Math.min(activeIndex, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const openPalette = () => {
    setQuery('');
    setActiveIndex(0);
    setOpen(true);
  };

  const closePalette = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus && triggerRef.current) triggerRef.current.focus();
  };

  const runCommand = (command) => {
    if (!command) return;
    if (command.effect === 'draft') {
      setDraft(true);
      setResult('Payout draft created for Northbridge.');
    } else if (command.effect === 'emerald') {
      setAccent('emerald');
      setResult('Accent switched to emerald.');
    } else if (command.effect === 'champagne') {
      setAccent('champagne');
      setResult('Accent switched to champagne.');
    } else if (command.effect === 'compact') {
      const next = !compact;
      setCompact(next);
      setResult(next ? 'Compact rows on.' : 'Compact rows off.');
    } else if (command.effect === 'reference') {
      setReference(true);
      setResult('Settlement reference STL-4820-91 is ready.');
    } else if (command.effect === 'reset') {
      setAccent('emerald');
      setCompact(false);
      setDraft(false);
      setReference(false);
      setResult('Demo state reset.');
    }
    closePalette(true);
  };

  const onInputKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (filtered.length) {
        setActiveIndex((prev) => (Math.min(prev, filtered.length - 1) + 1) % filtered.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (filtered.length) {
        setActiveIndex(
          (prev) => (Math.min(prev, filtered.length - 1) - 1 + filtered.length) % filtered.length
        );
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (filtered.length) runCommand(filtered[active]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      closePalette(true);
    }
  };

  return (
    <div
      className="cmd-demo"
      ref={rootRef}
      data-accent={accent}
      data-compact={compact ? 'true' : 'false'}
      data-reference={reference ? 'true' : 'false'}
      style={{ '--cmd-accent': ACCENTS[accent] }}
    >
      <div className="cmd-preview" aria-hidden="true">
        <div className="cmd-row">
          <span className="cmd-name">Settlement</span>
          <span className="cmd-id mono">STL-4820-91</span>
          <span className="cmd-amt mono">$12,400.00</span>
        </div>
        <div className="cmd-row">
          <span className="cmd-name">Reserve sweep</span>
          <span className="cmd-id mono">RSV-1902-44</span>
          <span className="cmd-amt mono">$3,150.00</span>
        </div>
        <div className="cmd-row">
          <span className="cmd-name">Refund batch</span>
          <span className="cmd-id mono">RFB-3381-07</span>
          <span className="cmd-amt mono">$684.20</span>
        </div>
        {draft ? (
          <div className="cmd-row cmd-row-draft">
            <span className="cmd-name">Payout to Northbridge</span>
            <span className="cmd-id mono">Draft</span>
            <span className="cmd-amt mono">$4,820.00</span>
          </div>
        ) : null}
      </div>

      <div className="cmd-stage">
        <button
          ref={triggerRef}
          type="button"
          className="cmd-trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => (open ? closePalette(true) : openPalette())}
        >
          <Search size={16} strokeWidth={1.75} aria-hidden="true" />
          <span className="cmd-trigger-label">Open command bar</span>
          <kbd className="kbd mono">Ctrl K</kbd>
        </button>

        {open ? (
          <div className="cmd-palette">
            <div className="cmd-input-row">
              <Search size={16} strokeWidth={1.75} aria-hidden="true" />
              <input
                ref={inputRef}
                id="cmd-input"
                className="cmd-input"
                type="text"
                role="combobox"
                aria-label="Command bar input"
                aria-expanded="true"
                aria-controls="cmd-list"
                aria-autocomplete="list"
                aria-activedescendant={filtered.length ? `cmd-opt-${filtered[active].id}` : undefined}
                placeholder="Type a command"
                autoFocus
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                autoComplete="off"
                spellCheck="false"
              />
              <kbd className="kbd mono">Esc</kbd>
            </div>
            <ul id="cmd-list" className="cmd-list" role="listbox" aria-label="Commands">
              {filtered.map((command, index) => {
                const Icon = ICONS[command.icon] || Plus;
                return (
                  <li
                    key={command.id}
                    id={`cmd-opt-${command.id}`}
                    role="option"
                    aria-selected={index === active}
                    className="cmd-opt"
                    data-active={index === active ? 'true' : 'false'}
                    onMouseEnter={() => setActiveIndex(index)}
                    onPointerDown={(event) => event.preventDefault()}
                    onClick={() => runCommand(command)}
                  >
                    <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span className="cmd-opt-label">{command.label}</span>
                    <span className="cmd-opt-hint mono">{command.hint}</span>
                  </li>
                );
              })}
              {filtered.length === 0 ? (
                <li className="cmd-empty" role="presentation">
                  No command matches “{query.trim()}”.
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}
      </div>

      <p className="cmd-result mono" role="status" aria-live="polite">
        {result}
      </p>
    </div>
  );
}
