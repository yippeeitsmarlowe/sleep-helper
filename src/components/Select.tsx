type Option<T extends string> = { value: T; label: string };

export function Select<T extends string>(props: {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (v: T) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3">
      <span className="text-sm text-white/60">{props.label}</span>
      <select
        value={props.value}
        onChange={(e) => props.onChange(e.target.value as T)}
        className="min-w-[180px] rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none hover:bg-black/30"
      >
        {props.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
