import type { ReactNode } from "react";

type Props = {
  open: boolean;
  id?: string;
  className?: string;
  children: ReactNode;
};

export function SidebarDropdownCollapse({ open, id, className, children }: Props) {
  return (
    <div
      id={id}
      className={["sidebar__dropdown-collapse", open ? "sidebar__dropdown-collapse--open" : "", className]
        .filter(Boolean)
        .join(" ")}
      aria-hidden={open ? undefined : true}
      {...(!open ? { inert: true as const } : {})}
    >
      <div className="sidebar__dropdown-collapse__inner">{children}</div>
    </div>
  );
}
