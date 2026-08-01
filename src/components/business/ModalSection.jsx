// ============================================================
// components/business/ModalSection.jsx — Modal 文档区主组件
// 宪章 4.1：拆分演示子组件到 ModalSectionDemos.jsx，本文件保持精简。
// ============================================================
import {
  GlobalModalDemo,
  BasicModalDemo,
  TypeModalDemo,
  NonModalDemo,
  AlertConfirmDemo,
  AnimationModalDemo,
  CustomContentDemo,
  ModalPropsTable,
  UseModalTable,
} from './ModalSectionDemos';

/**
 * Modal 组件文档区
 * @returns {JSX.Element}
 */
const ModalSection = () => (
  <>
    <h2 className="demo-section-title">Modal 弹窗</h2>
    <p className="demo-section-desc">模态/非模态弹窗组件，支持多种类型和全局调用</p>

    <GlobalModalDemo />
    <BasicModalDemo />
    <TypeModalDemo />
    <NonModalDemo />
    <AlertConfirmDemo />
    <AnimationModalDemo />
    <CustomContentDemo />
    <ModalPropsTable />
    <UseModalTable />
  </>
);

export default ModalSection;
