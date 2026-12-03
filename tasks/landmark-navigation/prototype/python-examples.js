export const pythonExamples = {
  'lists-dojo': [
    {
      title: 'Compare aliases and copies',
      code: `a = [3, 1, 2]
alias = a
copy = a[:]
backward = a[::-1]

print("Alias shares list:", alias is a)
print("Copy shares list:", copy is a)
print("Reversed copy:", backward)`,
      output: 'Alias shares list: True\nCopy shares list: False\nReversed copy: [2, 1, 3]',
    },
    {
      title: 'Compare the two sorts',
      code: `a = [3, 1, 2]
print("New list:", sorted(a))
print("Original:", a)

result = a.sort()
print("After sort():", a)
print("Return value:", result)`,
      output: 'New list: [1, 2, 3]\nOriginal: [3, 1, 2]\nAfter sort(): [1, 2, 3]\nReturn value: None',
    },
    {
      title: 'Append and pop',
      code: `stack = [10, 20]
stack.append(30)
print(stack.pop())
print(stack)`,
      output: '30\n[10, 20]',
    },
    {
      title: 'Read a slice',
      code: `s = "python"
print(s[1:4])
print(s[-3:])`,
      output: 'yth\nhon',
    },
  ],
  'grid-pitfall': [
    {
      title: 'Repeat a shared row',
      code: `grid = [[0] * 3] * 3
grid[0][0] = 9
for row in grid:
    print(row)`,
      output: '[9, 0, 0]\n[9, 0, 0]\n[9, 0, 0]',
    },
    {
      title: 'Build separate rows',
      code: `grid = [[0] * 3 for _ in range(3)]
grid[0][0] = 9
for row in grid:
    print(row)`,
      output: '[9, 0, 0]\n[0, 0, 0]\n[0, 0, 0]',
    },
  ],
  'strings-dojo': [
    {
      title: 'Clean and split text',
      code: `s = "  Apple,PEAR  "
parts = s.strip().lower().split(",")
print(parts)`,
      output: "['apple', 'pear']",
    },
    {
      title: 'Reverse a string',
      code: `s = "python"
backward = "".join(reversed(s))
print(backward)
print(s)`,
      output: 'nohtyp\npython',
    },
    {
      title: 'Inspect characters',
      code: `print("Letters:", "abc".isalpha())
print("Digits:", "12".isdigit())
print("Code for a:", ord("a"))
print("Character at 97:", chr(97))`,
      output: 'Letters: True\nDigits: True\nCode for a: 97\nCharacter at 97: a',
    },
  ],
  'mutable-pitfall': [
    {
      title: 'See state leak between calls',
      code: `def collect(value, items=[]):
    items.append(value)
    return items

print("First call:", collect(1))
print("Second call:", collect(2))`,
      output: 'First call: [1]\nSecond call: [1, 2]',
    },
    {
      title: 'Start each call fresh',
      code: `def collect(value, items=None):
    if items is None:
        items = []
    items.append(value)
    return items

print("First call:", collect(1))
print("Second call:", collect(2))`,
      output: 'First call: [1]\nSecond call: [2]',
    },
  ],
  'hashing-dojo': [
    {
      title: 'Count characters',
      code: `from collections import Counter

counts = Counter("banana")
print("Count of a:", counts["a"])
print("Top two:", counts.most_common(2))`,
      output: "Count of a: 3\nTop two: [('a', 3), ('n', 2)]",
    },
    {
      title: 'Scan “swiss”',
      code: `from collections import Counter

text = "swiss"
counts = Counter(text)

for character in text:
    if counts[character] == 1:
        print(character)
        break`,
      output: 'w',
    },
    {
      title: 'Group values by key',
      code: `from collections import defaultdict

groups = defaultdict(list)
groups["fruit"].append("pear")
groups["fruit"].append("plum")
print(groups["fruit"])`,
      output: "['pear', 'plum']",
    },
    {
      title: 'Check set membership',
      code: `seen = {"pear", "plum"}
print("pear" in seen)
print("fig" in seen)`,
      output: 'True\nFalse',
    },
  ],
  'tools-dojo': [
    {
      title: 'Square the even numbers',
      code: `nums = [1, 2, 3, 4]
squares = [
    x * x for x in nums if x % 2 == 0
]
print(squares)`,
      output: '[4, 16]',
    },
    {
      title: 'Pair indices and values',
      code: `words = ["pear", "kiwi"]
for index, word in enumerate(words):
    print(index, word)`,
      output: '0 pear\n1 kiwi',
    },
    {
      title: 'Pair two sequences',
      code: `names = ["pear", "kiwi"]
counts = [4, 7]
for name, count in zip(names, counts):
    print(name, count)`,
      output: 'pear 4\nkiwi 7',
    },
    {
      title: 'Sort with a tie-breaker',
      code: `words = ["pear", "kiwi", "plum", "fig"]
words.sort(key=lambda w: (-len(w), w))
print(words)`,
      output: "['kiwi', 'pear', 'plum', 'fig']",
    },
  ],
  'gifts-fact': [
    {
      title: 'Measure a large integer',
      code: `value = 2 ** 1000
print(len(str(value)))`,
      output: '302',
    },
    {
      title: 'Swap two values',
      code: `a, b = 1, 2
a, b = b, a
print(a, b)`,
      output: '2 1',
    },
    {
      title: 'Unpack division results',
      code: `quotient, remainder = divmod(17, 5)
print(quotient)
print(remainder)`,
      output: '3\n2',
    },
  ],
};
