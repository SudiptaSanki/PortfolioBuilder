// Drafting strip that opens every sheet below the hero: sheet number, title and right-hand note.
export default function SheetMeta({ sheet, title, note }) {
  return (
    <div className="sheetmeta" aria-hidden="true">
      <span className="sheetmeta__no">{sheet}</span>
      <span className="sheetmeta__title">{title}</span>
      <span className="sheetmeta__ticks" />
      <span className="sheetmeta__note">{note}</span>
    </div>
  );
}
