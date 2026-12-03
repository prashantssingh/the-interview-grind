import { EditorState, StateEffect, StateField } from '@codemirror/state';
import { Decoration, EditorView, lineNumbers } from '@codemirror/view';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { python } from '@codemirror/lang-python';
import { tags } from '@lezer/highlight';
import { pythonExamples } from './python-examples.js';

const pythonTheme = EditorView.theme({
  '&': { backgroundColor: 'var(--editor-bg)', color: 'var(--editor-text)', fontSize: 'var(--type-sm)' },
  '&.cm-focused': { outline: '2px solid var(--editor-accent)', outlineOffset: '-2px' },
  '.cm-scroller': { fontFamily: 'var(--code-font)', lineHeight: 'var(--line-code)', overflowX: 'auto' },
  '.cm-content': { padding: 'var(--space-3) 0' },
  '.cm-line': { padding: '0 var(--space-3)' },
  '.cm-line.cm-step-line': { backgroundColor: 'var(--editor-raised)', boxShadow: 'inset 3px 0 var(--editor-accent)' },
  '.cm-gutters': {
    backgroundColor: 'var(--editor-bg)',
    color: 'var(--editor-muted)',
    borderRight: '1px solid var(--editor-line)',
  },
  '.cm-lineNumbers .cm-gutterElement': { padding: '0 var(--space-2)', minWidth: 'var(--space-6)' },
}, { dark: true });

const pythonHighlighting = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.definitionKeyword], color: 'var(--syntax-keyword)' },
  { tag: [tags.string, tags.special(tags.string)], color: 'var(--syntax-string)' },
  { tag: [tags.number, tags.bool, tags.null], color: 'var(--syntax-number)' },
  { tag: [tags.definition(tags.variableName), tags.function(tags.variableName), tags.propertyName], color: 'var(--syntax-name)' },
  { tag: tags.comment, color: 'var(--editor-muted)', fontStyle: 'italic' },
  { tag: tags.operator, color: 'var(--syntax-operator)' },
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
    mounted.set(panel, editor);
  }
  return () => panels.forEach((panel) => {
    mounted.get(panel).destroy();
    mounted.delete(panel);
  });
}

export function setActivePythonLine(panel, line) {
  mounted.get(panel).dispatch({ effects: markLine.of(line) });
}
