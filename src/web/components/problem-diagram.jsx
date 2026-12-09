function DiagramGrid({ title, rows, marks = [], alternate = [] }) {
  const highlighted = new Set(marks.map((cell) => cell.join(',')));
  const secondary = new Set(alternate.map((cell) => cell.join(',')));
  return <div className="problem-diagram-grid">
    <table aria-label={title}>
      <tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}>
        {row.map((value, columnIndex) => {
          const cell = `${rowIndex},${columnIndex}`;
          const mark = secondary.has(cell) ? 'secondary' : highlighted.has(cell) ? 'primary' : undefined;
          return <td key={columnIndex} data-mark={mark}>{value ?? 'null'}</td>;
        })}
      </tr>)}</tbody>
    </table>
  </div>;
}

function DiagramGraph({ title, nodes, edges, width, height }) {
  const xPosition = (x) => `${x / width * 100}%`;
  const yPosition = (y) => `${y / height * 100}%`;
  const labels = nodes.map(([value]) => value).filter((value) => value !== '').join(', ');
  const links = edges.flatMap(([from, to, directed, cost]) => {
    const start = nodes[from][0];
    const end = nodes[to][0];
    if (start === '' || end === '') return [];
    return [`${start} ${directed ? 'points to' : 'connects to'} ${end}${cost == null ? '' : ` with weight ${cost}`}`];
  });
  return <div className="problem-diagram-graph" role="img"
    aria-label={`${title}. Nodes ${labels}. ${links.join('. ')}`}
    style={{ '--diagram-width': `${width}px`, aspectRatio: `${width} / ${height}` }}>
    {edges.map(([from, to, directed, cost], index) => {
      const [, x, y] = nodes[from];
      const [, endX, endY] = nodes[to];
      const dx = endX - x;
      const dy = endY - y;
      return <span key={index} aria-hidden="true">
        <span className="problem-diagram-edge" data-directed={directed || undefined} style={{
          left: xPosition(x), top: yPosition(y), width: xPosition(Math.hypot(dx, dy)), rotate: `${Math.atan2(dy, dx)}rad`,
        }} />
        {cost != null && <span className="problem-diagram-weight"
          style={{ left: xPosition((x + endX) / 2), top: yPosition((y + endY) / 2) }}>{cost}</span>}
      </span>;
    })}
    {nodes.map(([value, x, y], index) => value !== '' && <span className="problem-diagram-node" key={index}
      aria-hidden="true" style={{ left: xPosition(x), top: yPosition(y) }}>{value}</span>)}
  </div>;
}

export function ProblemDiagram({ panels }) {
  return <div className="problem-diagram-panels">
    {panels.map(({ title, note, ...panel }) => <figure key={title}>
      <figcaption>{title}</figcaption>
      {panel.rows ? <DiagramGrid title={title} {...panel} /> : <DiagramGraph title={title} {...panel} />}
      {note && <p>{note}</p>}
    </figure>)}
  </div>;
}
