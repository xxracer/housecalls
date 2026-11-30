type ComparisonTableProps = {
  title: string;
  columns: string[];
  rows: { label: string; cells: string[] }[];
  caption?: string;
};

export function ComparisonTable({ title, columns, rows, caption }: ComparisonTableProps) {
  return (
    <div className="overflow-hidden rounded-none border bg-card">
      <table className="w-full text-left text-sm">
        <caption className="border-b bg-secondary px-4 py-3 text-left font-headline text-lg font-bold">
          {title}
        </caption>
        <thead>
          <tr className="border-b">
            <th scope="col" className="px-4 py-3 font-semibold"> </th>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.label} className={index % 2 === 0 ? 'bg-card' : 'bg-background'}>
              <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                {row.label}
              </th>
              {row.cells.map((cell, cellIndex) => (
                <td key={`${row.label}-${cellIndex}`} className="px-4 py-3 text-muted-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {caption ? <p className="px-4 py-3 text-xs text-muted-foreground">{caption}</p> : null}
    </div>
  );
}
