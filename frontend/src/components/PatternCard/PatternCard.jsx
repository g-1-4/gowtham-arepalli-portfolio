import { memo, useState } from "react";
import Card from "../ui/card";
import { FiArrowUpRight } from "react-icons/fi";

const MediaMosaicCell = memo(function MediaMosaicCell({
  strength,
  color,
  delay,
}) {
  return (
    <span
      className="media-mosaic-cell"
      style={{
        "--media-cell-strength": strength,
        "--media-cell-color": color,
        "--media-delay": delay,
      }}
    />
  );
});

export default function PatternCard({
  type = "grid",
  title,
  themeColor,
  className = "",
}) {
  const [projectCursor, setProjectCursor] = useState(null);
  const gridColumns = 18;
  const mediaColumns = 20;
  const mediaRows = 5;

  const gridColor = themeColor ? `${themeColor}35` : "rgba(220, 38, 38, 0.2)";
  const projectColor = themeColor
    ? `${themeColor}5c`
    : "rgba(220, 38, 38, 0.36)";

  const mediaColor = themeColor ? `${themeColor}2e` : "rgba(220, 38, 38, 0.18)";
  const mediaColorSecondary = themeColor
    ? `${themeColor}18`
    : "rgba(220, 38, 38, 0.1)";

  const circleColor = themeColor
    ? `${themeColor}6c`
    : "rgba(220, 38, 38, 0.42)";
  const circleColorSecondary = themeColor
    ? `${themeColor}2e`
    : "rgba(220, 38, 38, 0.18)";
  const circleColorTertiary = themeColor
    ? `${themeColor}14`
    : "rgba(220, 38, 38, 0.08)";

  const handleProjectMove = (event) => {
    if (type !== "projects") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    setProjectCursor({
      x,
      y,
      col: Math.min(
        gridColumns - 1,
        Math.max(0, Math.floor((x / rect.width) * gridColumns)),
      ),
      row: Math.min(
        mediaRows - 1,
        Math.max(0, Math.floor((y / rect.height) * mediaRows)),
      ),
    });
  };

  return (
    <Card
      className={`group relative h-full overflow-hidden ${className}`}
      style={{
        "--pattern-arrow-color": themeColor || "var(--theme-color, #0ea5e9)",
        "--pattern-project-color": projectColor,
        "--pattern-media-color": mediaColor,
        "--pattern-media-color-secondary": mediaColorSecondary,
        "--tile-theme-color": themeColor || "#ef4444",
      }}
      onPointerMove={type === "projects" ? handleProjectMove : undefined}
      onPointerLeave={
        type === "projects" ? () => setProjectCursor(null) : undefined
      }
    >
      {/* Animated background */}
      {type === "projects" ? (
        <>
          <div className="media-mosaic-pattern" aria-hidden="true">
            {Array.from({ length: mediaColumns * mediaRows }, (_, index) => {
              const col = index % mediaColumns;
              const row = Math.floor(index / mediaColumns);
              const distance = projectCursor
                ? Math.sqrt(
                    (col - projectCursor.col) ** 2 +
                      (row - projectCursor.row) ** 2,
                  )
                : 99;
              const strength =
                distance <= 1
                  ? 0.9
                  : distance <= 2
                    ? 0.58
                    : distance <= 3.5
                      ? 0.32
                      : 0.08;

              return (
                <MediaMosaicCell
                  key={index}
                  strength={strength}
                  color={themeColor || "#ef4444"}
                  delay={`${(col + row) * 45}ms`}
                />
              );
            })}
          </div>
          <span className="media-scanline" aria-hidden="true" />
          {projectCursor && (
            <span
              className="media-cursor-glow"
              aria-hidden="true"
              style={{ left: projectCursor.x, top: projectCursor.y }}
            />
          )}
        </>
      ) : type === "media" ? (
        <>
          <div className="faceted-media-pattern" aria-hidden="true">
            {Array.from({ length: 48 }, (_, index) => (
              <span key={index} className="faceted-media-cell" />
            ))}
          </div>
          <span className="faceted-media-sheen" aria-hidden="true" />
        </>
      ) : (
        <div
          className={`pattern-background pattern-${type}`}
          aria-hidden="true"
          style={
            type === "media"
              ? {
                  "--pattern-media-color": mediaColor,
                  "--pattern-media-color-secondary": mediaColorSecondary,
                }
              : type === "grid"
                ? { "--pattern-grid-color": gridColor }
                : type === "circles"
                  ? {
                      "--pattern-circle-color": circleColor,
                      "--pattern-circle-color-secondary": circleColorSecondary,
                      "--pattern-circle-color-tertiary": circleColorTertiary,
                    }
                  : undefined
          }
        />
      )}

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-between px-8">
        <h2 className="text-lg font-semibold text-white">{title}</h2>

        <FiArrowUpRight
          className="pattern-card-arrow"
          aria-hidden="true"
          size={18}
          strokeWidth={1.5}
        />
      </div>
    </Card>
  );
}
