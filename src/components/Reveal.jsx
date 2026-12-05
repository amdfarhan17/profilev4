import { useReveal } from '../hooks/useReveal';

export default function Reveal({ children, className = '', delay = 0 }) {
  const { ref, isVisible } = useReveal();

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-block ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
