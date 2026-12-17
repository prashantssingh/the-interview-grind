import { SectionIcon } from './section-icons.jsx';

export function RichText({ as: Tag = 'p', children, ...props }) {
  // Inline markup comes from the frozen curriculum and checked-in lesson copy.
  return <Tag {...props} dangerouslySetInnerHTML={{ __html: children }} />;
}

export function Icon({ svg: Svg, className = 'icon' }) {
  return <span className={className} aria-hidden="true"><Svg /></span>;
}

export function CardHeading({ as: Heading = 'h4', detail = false, className = '', children, ...props }) {
  return <Heading className={`card-heading ${className}`} data-card-detail={detail ? '' : undefined} {...props}>
    {children}
  </Heading>;
}

export function SectionHeading({ as: Heading = 'h2', id, section = id, className = 'section-heading', children }) {
  return <Heading className={className} id={id} tabIndex={-1}>
    <SectionIcon section={section} />
    <span className="section-heading-title">{children}</span>
  </Heading>;
}

export function ReaderSection({ headingId, title, icon = headingId, className = '', children, ...props }) {
  return <section className={`lesson-section ${className}`} aria-labelledby={headingId} {...props}>
    <SectionHeading id={headingId} section={icon}>{title}</SectionHeading>
    {children}
  </section>;
}
