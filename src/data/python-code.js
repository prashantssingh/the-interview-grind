import { classHighlighter, highlightCode } from '@lezer/highlight';
import { parser } from '@lezer/python';

export function codeLines(code, compact) {
  const sourceLines = code.split('\n').filter((line) => !compact || line);
  const source = sourceLines.join('\n');
  const lines = [[]];
  highlightCode(source, parser.parse(source), classHighlighter, (text, classes) => {
    lines.at(-1).push({ text, classes });
  }, () => lines.push([]));
  return sourceLines.map((line, index) => ({
    tokens: lines[index],
    indent: line.match(/^ */)[0].length,
  }));
}
