import { ItemView, type Item } from ".";

export interface Columns {
  type: "columns";
  columns: Item[];
}

export function ColumnsView({ columns }: Columns) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {columns.map((item, i) => (
        <ItemView key={i} {...item} />
      ))}
    </div>
  );
}
