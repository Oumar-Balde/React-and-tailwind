/**
 * 
 * @param {string} value 
 * @param {string} placeholder 
 * @returns 
 */

export function Input({ value, placeholder, onChange }) {
    return <div>
        <input
            className="input input-success text-white border list"
            value={value}
            type="text"
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
        />
    </div>
}