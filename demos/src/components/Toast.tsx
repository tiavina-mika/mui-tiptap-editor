type Props = {
  message: string;
  isVisible: boolean;
};

const Toast = ({ message, isVisible }: Props) => (
  <div className={`toast${isVisible ? ' up' : ''}`} role="status">{message}</div>
);

export default Toast;
