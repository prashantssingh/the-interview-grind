import './walkthrough-token.css';

export function WalkthroughToken({ className = '', layout, children, ...props }) {
  return <span className={`demo-token ${className}`} data-token-layout={layout} {...props}>
    <span className="demo-token-value">{children}</span>
  </span>;
}

export function CountToken({ letter, count, ...props }) {
  return <WalkthroughToken layout="pair" {...props}>
    <span data-token-key>{letter}</span>
    <span className="demo-number"><span data-count>{count}</span></span>
  </WalkthroughToken>;
}
