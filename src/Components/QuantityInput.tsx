type Props = {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
};

export default function QuantityInput({ value, onChange, min = 1, max = 99 }: Props) {
  return (
    <div className="input-group" style={{ maxWidth: 160 }}>
      <button
        className="btn btn-outline-secondary"
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
      >−</button>

      <input
        className="form-control text-center"
        value={value}
        onChange={(e) => {
          const target = e.target as HTMLInputElement;
          const v = Number(target.value.replace(/\D/g, '')) || min;
          onChange(Math.min(Math.max(v, min), max));
        }}
      />
      <button
        className="btn btn-outline-secondary"
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
      >＋</button>
    </div>
  );
}
