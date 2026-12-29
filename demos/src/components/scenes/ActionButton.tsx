import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  isSecondary?: boolean;
  /** if true, it submits the form around it */
  isSubmit?: boolean;
  onClick?: () => void;
};

const ActionButton = ({ children, isSecondary, isSubmit, onClick }: Props) => (
  <button
    className={`act${isSecondary ? ' alt' : ''}`}
    type={isSubmit ? 'submit' : 'button'}
    onClick={onClick}
  >
    {children}
  </button>
);

export default ActionButton;
