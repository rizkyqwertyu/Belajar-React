const VARIANTS = {
  primary:
    "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500",
  secondary:
    "bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20 backdrop-blur",
  ghost:
    "bg-transparent text-indigo-500 hover:bg-indigo-50 ring-1 ring-indigo-100",
};

export function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  loading = false,
  className = "",
  ...props
}) {
  const disabled = loading || props.disabled;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={[
        "inline-flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500",
        VARIANTS[variant] ?? VARIANTS.primary,
        disabled ? "cursor-not-allowed opacity-60" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {loading ? "Memproses..." : children}
    </button>
  );
}
