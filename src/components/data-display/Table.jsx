import PropTypes from 'prop-types';
import './Table.css';

const Table = ({
  columns = [],
  data = [],
  striped = false,
  hoverable = true,
  bordered = false,
  compact = false,
  emptyText = '暂无数据',
}) => {
  return (
    <div className="table-wrapper">
      <table
        className={`table ${striped ? 'table-striped' : ''} ${hoverable ? 'table-hoverable' : ''} ${
          bordered ? 'table-bordered' : ''
        } ${compact ? 'table-compact' : ''}`}
      >
        {columns.length > 0 && (
          <thead>
            <tr>
              {columns.map((col, i) => (
                <th key={i} style={{ width: col.width, textAlign: col.align || 'left' }}>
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
                  <td key={ci} style={{ textAlign: col.align || 'left' }}>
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
};

Table.propTypes = {
  /** 列配置 */
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.node,
      dataIndex: PropTypes.string.isRequired,
      width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      align: PropTypes.oneOf(['left', 'center', 'right']),
      render: PropTypes.func,
    })
  ),
  /** 数据源 */
  data: PropTypes.arrayOf(PropTypes.object),
  /** 斑马纹 */
  striped: PropTypes.bool,
  /** 悬停高亮 */
  hoverable: PropTypes.bool,
  /** 显示边框 */
  bordered: PropTypes.bool,
  /** 紧凑模式 */
  compact: PropTypes.bool,
  /** 空数据文案 */
  emptyText: PropTypes.string,
};

export default Table;
