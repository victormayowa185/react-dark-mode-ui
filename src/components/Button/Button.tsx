import React from 'react';
import '../../styles/button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary';
}

const Button: React.FC<ButtonProps> = ({ variant = 'default', className, children, ...props }) => {
  const variantClass = variant === 'primary' ? 'primary' : '';
  return (
    <button
      className={`dmui-button ${variantClass} ${className || ''}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;