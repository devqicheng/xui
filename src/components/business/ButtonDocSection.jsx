// ============================================================
// components/business/ButtonDocSection.jsx — Button 文档区
// 宪章 4.1：复用 DocSection 通用文档组件，避免重复实现；
// 样式见 DocRenderer.css（宪章 5.2）。
// ============================================================
import PropTypes from 'prop-types';
import DocSection from './DocSection';
import ButtonSection from './ButtonSection';

/**
 * Button 组件文档区（示例 + 文档切换）
 * @param {object} props - 组件属性
 * @returns {JSX.Element}
 */
const ButtonDocSection = ({ title, desc }) => (
  <DocSection componentName="button" DemoComponent={ButtonSection} title={title} desc={desc} />
);

ButtonDocSection.propTypes = {
  /** 组件标题 */
  title: PropTypes.string,
  /** 组件描述 */
  desc: PropTypes.string,
};

export default ButtonDocSection;
