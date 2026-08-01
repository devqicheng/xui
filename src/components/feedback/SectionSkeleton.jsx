import PropTypes from 'prop-types';
import './SectionSkeleton.css';

const SectionSkeleton = ({ title }) => {
  return (
    <div className="demo-section">
      <div className="demo-section-title">{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 16 }}>
        {/* 按钮行骨架 */}
        <div className="section-skeleton-card">
          <div className="skeleton-line skeleton-line--short" />
          <div className="section-skeleton-btns">
            <div className="skeleton-btn" />
            <div className="skeleton-btn" />
            <div className="skeleton-btn skeleton-btn--accent" />
            <div className="skeleton-btn" />
          </div>
        </div>
        {/* 卡片网格骨架 */}
        <div className="section-skeleton-card">
          <div className="skeleton-line skeleton-line--short" />
          <div className="section-skeleton-grid">
            <div className="skeleton-card-preset">
              <div className="skeleton skeleton-card-img" />
              <div className="skeleton-card-body">
                <div className="skeleton skeleton-txt" style={{ width: '70%', height: 16 }} />
                <div className="skeleton skeleton-txt" style={{ width: '100%' }} />
                <div className="skeleton skeleton-txt" style={{ width: '60%' }} />
              </div>
            </div>
            <div className="skeleton-card-preset">
              <div className="skeleton skeleton-card-img" />
              <div className="skeleton-card-body">
                <div className="skeleton skeleton-txt" style={{ width: '70%', height: 16 }} />
                <div className="skeleton skeleton-txt" style={{ width: '100%' }} />
                <div className="skeleton skeleton-txt" style={{ width: '60%' }} />
              </div>
            </div>
            <div className="skeleton-card-preset">
              <div className="skeleton skeleton-card-img" />
              <div className="skeleton-card-body">
                <div className="skeleton skeleton-txt" style={{ width: '70%', height: 16 }} />
                <div className="skeleton skeleton-txt" style={{ width: '100%' }} />
                <div className="skeleton skeleton-txt" style={{ width: '60%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

SectionSkeleton.propTypes = {
  /** 区域标题 */
  title: PropTypes.string,
};

export default SectionSkeleton;
