import { getColor } from "../data/colors.js";

export default function ColorTile({ colorId, status, active }) {
  const color = getColor(colorId);
  return (
    <div
      className={`color-tile ${active ? "tile-active" : ""} ${status || ""}`}
      style={color ? { "--tile-color": color.hex } : undefined}
      aria-label={
        color
          ? `${color.name}${status ? `, ${status}` : ""}`
          : "Empty color slot"
      }
    >
      {color && <span className="tile-inner" />}
    </div>
  );
}
