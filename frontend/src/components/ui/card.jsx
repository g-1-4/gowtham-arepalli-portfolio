export default function Card({ children, className = "", style, ...props }) {
  return (
    <div
      className={`
        relative z-20
        rounded-[4.5px]
        border
        border-zinc-800
        bg-zinc-900

        transition-all
        duration-300
        ease-out

        theme-border-hover

        ${className}
      `}
      style={{ backgroundColor: "#18181b", ...style }}
      {...props}
    >
      {children}
    </div>
  );
}
