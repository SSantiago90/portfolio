import Link from "next/link";
import { usePageTransition } from "./page-transition";

export default function TransitionLink({
  disabled,
  ...props
}: React.ComponentProps<typeof Link> & { href: string; disabled?: boolean }) {
  const navigate = usePageTransition();

  return (
    <Link
      {...props}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        if (!disabled && !navigate) return;
        event.preventDefault();
        if (!disabled) navigate?.(props.href);
      }}
    />
  );
}
