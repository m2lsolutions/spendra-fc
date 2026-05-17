// src/components/ui/InputField.jsx
import { forwardRef } from 'react'

export const InputField = forwardRef(function InputField(
  { label, id, error, leftIcon: LeftIcon, rightIcon: RightIcon, className = '', ...props },
  ref
) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}
      <div className="relative">
        {LeftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
            <LeftIcon size={16} />
          </div>
        )}
        <input
          ref={ref}
          id={id}
          className={`input-field ${LeftIcon ? 'pl-10' : ''} ${RightIcon ? 'pr-10' : ''} ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
          {...props}
        />
        {RightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
            <RightIcon size={16} />
          </div>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
})
