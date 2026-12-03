import { EditorState, StateEffect, StateField } from '@codemirror/state';
import { Decoration, EditorView, lineNumbers } from '@codemirror/view';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { python } from '@codemirror/lang-python';
import { tags } from '@lezer/highlight';
import { pythonExamples } from './python-examples.js';

const pythonTheme = EditorView.theme({
  '&': { backgroundColor: 'var(--editor-bg)', color: '#e0ecfb', fontSize: '.825rem' },
  '&.cm-focused': { outline: '2px solid var(--editor-accent)', outlineOffset: '-2px' },
  '.cm-scroller': { fontFamily: 'var(--code-font)', lineHeight: '1.65', overflowX: 'auto' },
  '.cm-content': { padding: '.75rem 0' },
  '.cm-line': { padding: '0 .75rem' },
  '.cm-line.cm-step-line': { backgroundColor: '#223a54', boxShadow: 'inset 3px 0 var(--editor-accent)' },
  '.cm-gutters': {
    backgroundColor: 'var(--editor-bg)',
    color: '#859ab2',
    borderRight: '1px solid var(--editor-line)',
  },
  '.cm-lineNumbers .cm-gutterElement': { padding: '0 .55rem 0 .4rem', minWidth: '2.35rem' },
}, { dark: true });

const pythonHighlighting = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.definitionKeyword], color: '#c7acff' },
  { tag: [tags.string, tags.special(tags.string)], color: '#83dfc1' },
  { tag: [tags.number, tags.bool, tags.null], color: '#ffcc9c' },
  { tag: [tags.definition(tags.variableName), tags.function(tags.variableName), tags.propertyName], color: '#9dcaff' },
  { tag: tags.comment, color: '#a3b5c8', fontStyle: 'italic' },
  { tag: tags.operator, color: '#b6d4f9' },
]);

const markLine = StateEffect.define();
const activeLine = StateField.define({
  create: () => Decoration.none,
  update(mark, transaction) {
    for (const effect of transaction.effects) {
      if (!effect.is(markLine)) continue;
      const line = transaction.state.doc.line(effect.value);
      mark = Decoration.set([Decoration.line({ class: 'cm-step-line' }).range(line.from)]);
    }
    return mark;
  },
  provide: (field) => EditorView.decorations.from(field),
});

const extensions = [
  lineNumbers(),
  activeLine,
  python(),
  pythonTheme,
  syntaxHighlighting(pythonHighlighting),
  EditorView.lineWrapping,
  EditorState.tabSize.of(4),
  EditorState.readOnly.of(true),
  EditorView.editable.of(false),
  EditorView.contentAttributes.of({ tabindex: '0', 'aria-label': 'Python code' }),
];

const mounted = new WeakMap();

export function mountPythonEditors(root) {
  const panels = [...root.querySelectorAll('[data-python-example]')];
  for (const panel of panels) {
    const example = pythonExamples[panel.dataset.pythonLesson][panel.dataset.pythonExample];
    const editor = new EditorView({ parent: panel, doc: example.code, extensions });
    const outputLines = example.code.split('\n').flatMap((line, index) => /^\s*print\(/.test(line) ? [index + 1] : []);
    mounted.set(panel, { editor, outputLines });
  }
  return () => panels.forEach((panel) => {
    mounted.get(panel).editor.destroy();
    mounted.delete(panel);
  });
}

export function setActivePythonLine(panel, outputIndex, walkthrough) {
  const { editor, outputLines } = mounted.get(panel);
  let line = outputLines[Math.min(outputIndex, outputLines.length - 1)];
  if (walkthrough && outputIndex < 0) line = panel.dataset.pythonLesson === 'hashing-dojo' ? 3 : outputLines[0];
  editor.dispatch({ effects: markLine.of(line ?? 1) });
}
