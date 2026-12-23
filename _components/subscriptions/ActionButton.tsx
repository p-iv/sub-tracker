import { ReactNode } from "react";

interface ActionButtonProps {
  action: () => void;
  isDisabled?: boolean;
  children: ReactNode;
  styles: string;
}

export default function ActionButton({
  action,
  styles,
  children,
  isDisabled,
}: ActionButtonProps) {
  return (
    <button
      type="button"
      role="menuitem"
      disabled={isDisabled}
      onClick={action}
      className={styles}
    >
      {children}
    </button>
  );
}
