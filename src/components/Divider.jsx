import './Divider.css';

export default function Divider({
  direction = 'horizontal',
  dashed = false,
  plain = false,
  orientation = 'center',
  children,
}) {
  if (direction === 'vertical') {
    return <div className="divider divider-vertical" />;
  }

  return (
    <div className={`divider divider-horizontal ${dashed ? 'divider-dashed' : ''}`}>
      {children ? (
        <span className={`divider-text divider-text-${orientation}`}>
          {!plain && <span className="divider-inner-text">{children}</span>}
          {plain && children}
        </span>
      ) : null}
    </div>
  );
}
