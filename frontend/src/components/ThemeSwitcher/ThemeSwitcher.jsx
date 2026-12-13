export const themes = [
  {
    id: "crimson",
    name: "Crimson",
    color: "#DC2626",
  },
  {
    id: "emerald",
    name: "Emerald",
    color: "#22C55E",
  },
  {
    id: "purple",
    name: "Purple",
    color: "#A855F7",
  },
  {
    id: "orange",
    name: "Orange",
    color: "#F97316",
  },
  {
    id: "neonblue",
    name: "Neon Blue",
    color: "#00C8FF",
  },
];

export default function ThemeSwitcher({ activeTheme, onThemeChange }) {
  return (
    <div className="flex h-full items-center justify-center gap-5">
      {themes.map((theme) => (
        <button
          key={theme.id}
          title={theme.name}
          onClick={() => onThemeChange(theme.id)}
          className={`
            h-6
            w-6
            rounded-full
            transition-all
            duration-200
            hover:scale-110
            active:scale-110
            cursor-pointer
            ${activeTheme === theme.id ? "ring-4 ring-white" : ""}
          `}
          style={{
            backgroundColor: theme.color,
          }}
        />
      ))}
    </div>
  );
}
