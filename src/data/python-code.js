import { highlightCode, tagHighlighter, tags } from '@lezer/highlight';
import { parser } from '@lezer/python';

const pythonHighlighter = tagHighlighter([
  { tag: tags.keyword, class: 'tok-keyword' },
  { tag: [tags.string, tags.escape, tags.function(tags.variableName), tags.function(tags.propertyName)], class: 'tok-string' },
  { tag: [tags.number, tags.bool, tags.null], class: 'tok-literal' },
  { tag: tags.comment, class: 'tok-comment' },
]);

export function codeLines(code, compact) {
  const sourceLines = code.split('\n').filter((line) => !compact || line);
  const source = sourceLines.join('\n');
  const lines = [[]];
  highlightCode(source, parser.parse(source), pythonHighlighter, (text, classes) => {
    lines.at(-1).push({ text, classes });
  }, () => lines.push([]));
  return sourceLines.map((line, index) => ({
    tokens: lines[index],
    indent: line.match(/^ */)[0].length,
  }));
}
