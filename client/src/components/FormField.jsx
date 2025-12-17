import React from 'react';

const FormField = ({
  labelName,
  type,
  name,
  placeholder,
  value,
  handleChange,
  isSurpriseMe,
  handleSurpriseMe,
}) => (
  <div className="w-full">
    {/* LABEL ROW */}
    <div className="flex items-center gap-3 mb-2">
      <label
        htmlFor={name}
        className="block text-base font-semibold text-gray-200"
      >
        {labelName}
      </label>

      {isSurpriseMe && (
        <button
          type="button"
          onClick={handleSurpriseMe}
          className="
            text-xs font-semibold
            px-3 py-1
            rounded-md
            bg-gradient-to-r from-cyan-400 to-blue-500
            text-black
            hover:scale-105
            transition-transform
          "
        >
          Surprise me
        </button>
      )}
    </div>

    {/* INPUT */}
    <input
      type={type}
      id={name}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      required
  
      className="
  w-full
  px-4 py-3
  rounded-lg
  bg-black/40
  border border-cyan-500/30
  text-white text-base
  placeholder-gray-400
  outline-none

  transition-all duration-200 ease-out

  focus:ring-2 focus:ring-cyan-400
  focus:ring-offset-2 focus:ring-offset-transparent
  focus:border-cyan-400
  focus:shadow-[0_0_0_3px_rgba(34,211,238,0.25)]
"

    />
  </div>
);

export default FormField;
