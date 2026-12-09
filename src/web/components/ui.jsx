import { SectionIcon } from './section-icons.jsx';

export function RichText({ as: Tag = 'p', children, ...props }) {
  // Inline markup comes from the frozen curriculum and checked-in lesson copy.
  return <Tag {...props} dangerouslySetInnerHTML={{ __html: children }} />;
}

export function Icon({ svg: Svg, className = 'icon' }) {
  return <span className={className} aria-hidden="true"><Svg /></span>;
}

export function SectionDivider({ section = false }) {
  return <span className="section-divider" aria-hidden="true"><span data-delimiter={section ? '];' : '}'} /></span>;
}

export function SectionHeading({ as: Heading = 'h2', id, section = id, className = 'section-heading', children }) {
  return <Heading className={className} id={id} tabIndex={-1}>
    <SectionIcon section={section} />
    {children}
    {className === 'section-heading' && <SectionDivider section />}
  </Heading>;
}
