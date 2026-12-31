'use client';

export default function OpenModalButton({ children, className = '', style, ...props }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent('openRegisterModal'))}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </button>
  );
}
