const MARKS = ["Chart", "Board", "Bench", "Shelf", "Ledger", "Roster", "Claim status", "MRN"];

export function WordmarkWall() {
  return (
    <ul className="grid grid-cols-2 border border-rule sm:grid-cols-4">
      {MARKS.map((mark) => (
        <li
          key={mark}
          className="border-r border-b border-rule px-4 py-7 font-display text-2xl tracking-tight last:border-r-0 sm:[&:nth-child(4n)]:border-r-0"
        >
          {mark}
        </li>
      ))}
    </ul>
  );
}
