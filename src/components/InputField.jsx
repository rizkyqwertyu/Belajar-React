export default function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder = "",
  helperText = "",
  error = "",
  className = "",
  variant = "light",
  ...props
}) {
  const describedBy =
    error || helperText
      ? `${props.id || label.replace(/\s+/g, "-").toLowerCase()}-${
          error ? "error" : "helper"
        }`
      : undefined;

  const labelColor =
    variant === "dark" ? "text-slate-200" : "text-slate-600";
  const helperColor =
    variant === "dark" ? "text-slate-300" : "text-slate-500";

  return (
    <label className="flex w-full flex-col gap-1 text-sm font-medium">
      <span className={labelColor}>{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={[
          "w-full rounded-2xl border bg-white/90 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500",
          error ? "border-red-400 focus:ring-red-500" : "border-slate-200",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
      {error ? (
        <span id={describedBy} className="text-xs font-normal text-red-500">
          {error}
        </span>
      ) : helperText ? (
        <span id={describedBy} className={`text-xs font-normal ${helperColor}`}>
          {helperText}
        </span>
      ) : null}
    </label>
  );
}
