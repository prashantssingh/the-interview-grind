export function RichText({ as: Tag = 'p', children, ...props }) {
  // Inline markup comes from the frozen curriculum and checked-in lesson copy.
  return <Tag {...props} dangerouslySetInnerHTML={{ __html: children }} />;
}

export function Icon({ svg: Svg, className = 'icon' }) {
  return <span className={className} aria-hidden="true"><Svg /></span>;
}

export function SectionHeading({ id, children }) {
  return <h2 className="section-heading" id={id} tabIndex={-1}>
    <span className="section-marker" aria-hidden="true"><span /><span /><span /></span>
    {children}
  </h2>;
}
