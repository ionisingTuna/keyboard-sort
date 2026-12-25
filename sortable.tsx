import { useId, useLayoutEffect, useRef, useState } from 'react';
import './style.css';

export type Item = { id: string; label: string; detail?: string };
type Direction = 'up' | 'down';

export const runOfShow: Item[] = [
  { id: 'doors', label: 'Doors open', detail: 'Front of house' },
  { id: 'sound', label: 'Sound check', detail: 'Audio' },
  { id: 'opener', label: 'Opening set', detail: 'Stage' },
  { id: 'main', label: 'Main set', detail: 'Stage' },
  { id: 'close', label: 'House lights', detail: 'Lighting' },
];

// initialItems is used on mount. Item IDs must be unique and stable.
export function SortableList({ initialItems }: { initialItems: readonly Item[] }) {
  const [items, setItems] = useState(() => [...initialItems]);
  const [lastMove, setLastMove] = useState<{ items: Item[]; index: number; direction: Direction } | null>(null);
  const [status, setStatus] = useState({ text: '', change: 0 });
  const target = useRef<{ id: string; direction: Direction } | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const helpId = useId();

  // The moved DOM node may be reinserted. Restore focus to the same action,
  // including when it has reached the edge and is now aria-disabled.
  useLayoutEffect(() => {
    if (!target.current) return;
    const { id, direction } = target.current;
    buttons.current.get(`${id}:${direction}`)?.focus();
    target.current = null;
  }, [items]);

  function move(index: number, direction: Direction) {
    const next = index + (direction === 'up' ? -1 : 1);
    if (next < 0 || next >= items.length) return;
    const item = items[index];
    const reordered = [...items];
    [reordered[index], reordered[next]] = [reordered[next], reordered[index]];
    target.current = { id: item.id, direction };
    setLastMove({ items, index, direction });
    setItems(reordered);
    setStatus(({ change }) => ({ change: change + 1, text: `${item.label} moved to position ${next + 1} of ${items.length}.` }));
  }

  function undo() {
    if (!lastMove) return;
    const { items: previous, index, direction } = lastMove;
    const item = previous[index];
    target.current = { id: item.id, direction };
    setItems(previous);
    setLastMove(null);
    setStatus(({ change }) => ({ change: change + 1, text: `Undid move. ${item.label} is back at position ${index + 1} of ${previous.length}.` }));
  }

  function reset() {
    setLastMove(null);
    setItems([...initialItems]);
    setStatus(({ change }) => ({ change: change + 1, text: 'Original order restored.' }));
  }

  return <section className="board" aria-label="Sortable list">
    <div className="board-heading"><h2>Show order</h2><span className="count">{items.length} cues</span></div>
    <p id={helpId} className="instructions">Tab to a move button, then press Space or Enter. The arrow buttons also work with a mouse or touch.</p>
    {items.length ? <ol role="list" className="items" aria-label="Show order">
      {items.map((item, index) => <li key={item.id} className="item">
        <span className="position" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <span className="cue"><strong>{item.label}</strong>{item.detail && <small>{item.detail}</small>}</span>
        <div className="moves">{(['up', 'down'] as const).map((direction) => {
          const blocked = direction === 'up' ? index === 0 : index === items.length - 1;
          const id = `${item.id}:${direction}`;
          return <button key={direction} className="arrow" type="button" aria-label={`Move ${item.label} ${direction}`}
            aria-disabled={blocked || undefined} aria-describedby={helpId}
            ref={(button) => { if (button) buttons.current.set(id, button); else buttons.current.delete(id); }}
            onClick={() => move(index, direction)}>
            <span aria-hidden="true">{direction === 'up' ? '↑' : '↓'}</span>
          </button>;
        })}</div>
      </li>)}
    </ol> : <p className="empty">No cues to sort.</p>}
    <div className="board-footer"><p role="status" aria-atomic="true" className="status"><span key={status.change}>{status.text}</span></p>
      <div className="board-actions">
        <button className="reset" type="button" aria-disabled={!lastMove || undefined} onClick={undo}>Undo move</button>
        <button className="reset" type="button" onClick={reset}>Reset order</button>
      </div>
    </div>
  </section>;
}

export function Demo() {
  return <main className="page"><header className="hero"><div className="eyebrow">COMPONENT STUDY / 01 <span>V0.1.1</span></div>
    <h1>Keyboard Sort</h1><p>Put the show cues in order without touching a mouse.</p></header>
    <SortableList initialItems={runOfShow} />
    <footer className="note">NATIVE BUTTONS <span aria-hidden="true">/</span> STABLE FOCUS <span aria-hidden="true">/</span> LIVE STATUS</footer>
  </main>;
}
