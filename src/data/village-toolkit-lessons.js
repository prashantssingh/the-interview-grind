const example = (title, code, output) => ({ title, code, output });

export const villageLambda = {
  id: 'lambda',
  title: 'Lambda functions and their variations',
  indexTitle: 'Lambda',
  intro: 'The Idioms lesson used a lambda as a sort key. Here you’ll write the same idea with a named function and a lambda, then pass lambdas to tools that rank, transform, or filter values.',
  passages: [
    {
      title: 'Read the parameters and the returned expression',
      text: 'In <code>lambda row: row[1]</code>, <code>row</code> is the parameter. The expression after the colon supplies the result. Both keys below receive a record and return its score, so both calls to <code>sorted()</code> produce the same order.',
      examples: [example('Compare a named key and an inline key', `records = [("Ada", 7), ("Lin", 3), ("Sam", 5)]

def score(row):
    return row[1]

print(sorted(records, key=score))
print(sorted(records, key=lambda row: row[1]))`, "[('Lin', 3), ('Sam', 5), ('Ada', 7)]\n[('Lin', 3), ('Sam', 5), ('Ada', 7)]")],
      why: ['A lambda body is one expression. Use <code>def</code> for several statements or when a descriptive name makes a reused function easier to follow.'],
    },
    {
      title: 'Choose a record without sorting the whole list',
      text: 'Pass a key to <code>min()</code> or <code>max()</code> when you only need one item. The key returns the value to compare. The call returns the whole record. Predict what changes if you compare the name at index <code>0</code> instead of the score at index <code>1</code>.',
      examples: [example('Pick the lowest and highest scoring records', `records = [("Ada", 7), ("Lin", 3), ("Sam", 5)]
print(min(records, key=lambda row: row[1]))
print(max(records, key=lambda row: row[1]))
print(min(records, key=lambda row: row[0]))`, "('Lin', 3)\n('Ada', 7)\n('Ada', 7)")],
      why: ['These calls scan the records once each. If several records share the best key, <code>min()</code> and <code>max()</code> return the first one encountered.'],
    },
    {
      title: 'Transform, filter, and combine inputs',
      text: '<code>map()</code> applies a function to each input. <code>filter()</code> keeps values whose test passes. With two input sequences, <code>map()</code> passes one item from each to a two-parameter lambda. Compare these outputs with the equivalent comprehensions.',
      examples: [example('Use one and two parameters', `values = [4, -2, 0, 3]
offsets = [1, 2, 3, 4]

print(list(map(lambda value: value ** 2, values)))
print([value ** 2 for value in values])
print(list(filter(lambda value: value > 0, values)))
print([value for value in values if value > 0])
print(list(map(lambda value, offset: value + offset, values, offsets)))
print([value + offset for value, offset in zip(values, offsets)])`, '[16, 4, 0, 9]\n[16, 4, 0, 9]\n[4, 3]\n[4, 3]\n[5, 0, 3, 7]\n[5, 0, 3, 7]')],
      why: ['<code>map()</code> and <code>filter()</code> produce iterators. <code>list()</code> consumes their results for printing. Like <code>zip()</code>, <code>map()</code> with multiple inputs stops at the shortest input by default.'],
    },
  ],
  takeaway: [
    'When you pass a lambda, say what arguments the caller supplies and what the expression returns.',
    'Use a key to compare records, a transformation to change values, and a predicate to decide which values to keep.',
  ],
};

export const villageInterviewEssentials = {
  id: 'interview-essentials',
  title: 'Conditions and early exits',
  indexTitle: 'Conditions',
  intro: 'The idioms lesson used a comprehension to collect matching values. Sometimes an interview problem only needs a yes or no. First decide what counts as missing, then check when it is safe to read a value and when you can stop looking.',
  passages: [
    {
      title: 'Keep zero when zero is a valid answer',
      text: 'A condition such as <code>if score</code> treats both <code>0</code> and <code>None</code> as false. Here zero is a recorded score and <code>None</code> means the name is missing. Predict both results before running the lookup.',
      examples: [example('Distinguish zero from missing', `scores = {"Ada": 0, "Lin": 5}
for name in ("Ada", "Sam"):
    score = scores.get(name)
    if score is None:
        print(name, "missing")
    else:
        print(name, score)`, 'Ada 0\nSam missing')],
      why: ['Here the stored scores are integers. If a dictionary can store <code>None</code> too, use <code>name in scores</code> to test whether the key exists.'],
    },
    {
      title: 'Check bounds before reading a list item',
      text: 'Python reads the left side of <code>and</code> first. If the bounds check is false, it never reads <code>values[index]</code>. Include the lower bound when negative indices should be invalid. Try the example with an empty list, then change the index to <code>-1</code>.',
      examples: [example('Guard the index with and', `def matches(values, index, target):
    return 0 <= index < len(values) and values[index] == target

print(matches([4, 7], 1, 7))
print(matches([4, 7], -1, 7))
print(matches([], 0, 7))`, 'True\nFalse\nFalse')],
      why: ['The chained comparison checks both bounds. Putting the item lookup first could raise <code>IndexError</code> before Python reaches the bounds check.'],
    },
    {
      title: 'Stop once any or all can answer the question',
      text: 'Use <code>any()</code> to look for one match and <code>all()</code> to check every item. A generator expression passes one result at a time. The printed checks show how <code>any()</code> stops at the first match and <code>all()</code> stops at the first failure.',
      examples: [example('See which values are checked', `def positive(value):
    print("Check", value)
    return value > 0

values = [4, 0, -2]
print(any(positive(value) for value in values))
print(all(positive(value) for value in values))
print(any([]), all([]))`, 'Check 4\nTrue\nCheck 4\nCheck 0\nFalse\nFalse True')],
      why: ['With an empty input, there is no match for <code>any()</code> and no failure for <code>all()</code>. Add a separate check if the problem requires at least one item.'],
    },
  ],
  takeaway: [
    'Name the missing value, put the guard before the lookup, and stop the scan as soon as you have the answer.',
    'In Practice, try writing the same checks with a plain loop.',
  ],
};
