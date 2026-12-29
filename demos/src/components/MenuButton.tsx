const MenuButton = ({ onClick }: { onClick: () => void }) => (
  <button aria-label="Menu" className="fab" type="button" onClick={onClick}>
    <svg
      aria-hidden="true"
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
      width="18"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  </button>
);

export default MenuButton;
