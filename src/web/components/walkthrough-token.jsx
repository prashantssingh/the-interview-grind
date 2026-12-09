import './walkthrough-token.css';

export function WalkthroughToken({ className = '', layout, children, ...props }) {
  return <span className={`demo-token ${className}`} data-token-layout={layout} {...props}>{children}</span>;
}
