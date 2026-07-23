import './Table.css';

export default function Table({
  columns = [],
  data = [],
  striped = false,
  hoverable = true,
  bordered = false,
  compact = false,
  emptyText = '暂无数据',
}) {
  return (
    <div className="table-wrapper">
      <table className={`table ${striped ? 'table-striped' : ''} ${hoverable ? 'table-hoverable' : ''} ${bordered ? 'table-bordered' : ''} ${compact ? 'table-compact' : ''}`}>
        {columns.length > 0 && (
          <thead>
            <tr>
              {columns.map((col, i) => (
                <th
                  key={i}
                  style={{ width: col.width, textAlign: col.align || 'left' }}
                >
                  {col.title}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length || 1} className="table-empty">
                {emptyText}
              </td>
            </tr>
          ) : (
            data.map((row, ri) => (
              <tr key={ri}>
                {columns.map((col, ci) => (
                  <td
                    key={ci}
                    style={{ textAlign: col.align || 'left' }}
                  >
                    {col.render ? col.render(row[col.dataIndex], row) : row[col.dataIndex]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
