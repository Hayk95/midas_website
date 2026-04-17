import React from 'react';

const Input = ({ type, value, setValue, placeholder, label }) => {
    const handleChange = (event) => {
        setValue(event.target.value);
    };
    return (
        <div>
            {label && <label style={{ display: 'block', marginBottom: 4, fontSize: 14 }}>{label}</label>}
            <div className="appInput">
                <input
                    placeholder={placeholder}
                    type={type}
                    value={value}
                    onChange={handleChange}
                />
            </div>
        </div>
    );
};
export default Input;
