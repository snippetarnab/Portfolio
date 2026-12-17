import type { IconType } from "react-icons";

export default function BrandIcon({
  icon: Icon,
  color,
  size = 16,
}: {
  icon: IconType;
  color: string;
  size?: number;
}) {
  return (
    <Icon
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
      color={color}
      size={size}
    />
  );
}
