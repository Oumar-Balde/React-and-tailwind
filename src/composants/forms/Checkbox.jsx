export function Checkbox({ checked, label, onChange, id }) {
    return <div className="form-check">
        <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}

            id={id}
            className="form-check-input"
        />
        <label htmlFor={id}>{label}</label>
    </div>
}