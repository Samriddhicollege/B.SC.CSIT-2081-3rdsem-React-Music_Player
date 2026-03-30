/**
 * ReusableButton — A flexible, reusable button component.
 *
 * Props:
 *  - children: Button label/content
 *  - variant: 'primary' | 'secondary' | 'ghost' | 'icon' | 'danger' (default: 'secondary')
 *  - onClick: Click handler
 *  - className: Additional CSS classes
 *  - title: Tooltip text
 *  - disabled: Disabled state
 *  - ...rest: Any other native button props
 */
export default function ReusableButton({
  children,
  variant = 'secondary',
  onClick,
  className = '',
  title = '',
  disabled = false,
  ...rest
}) {
  const variantClass = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
    icon: 'btn-icon btn-secondary',
    danger: 'btn-ghost btn-danger',
  }[variant] || 'btn-secondary';

  return (
    <button
      className={`btn ${variantClass} ${className}`}
      onClick={onClick}
      title={title}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}
