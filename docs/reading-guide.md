# The Interview Grind — Complete reading guide

The nine chapters appear in study order. Each chapter introduces its ideas first, shows them in Python, and ends with problems to try. Code, inputs, outputs, and problem titles retain their original notation.

## How the reader moves
Choose a chapter on the overview to open its introduction. The course index jumps to concepts and problems. Python Village groups its lessons under Foundations, Toolkit, and Practice, with a separate Problems page. A link at the end leads to the next chapter. The last chapter links back to the overview.
A walkthrough starts at its first step. Use Next or Back to trace the example, Play to advance automatically, and Replay to start again. The highlighted code line, live values, and explanation follow the current step. Use the example tabs to compare implementations. Open Why for the reasoning and reveal problem nudges one at a time.

## Rank thresholds
- E — Novice at 0 XP
- D — Apprentice at 220 XP
- C — Adept at 500 XP
- B — Specialist at 800 XP
- A — Expert at 1050 XP
- S — Interview-Ready at 1320 XP

## 1. Python Village
Level 0 · Pre-Training Dojo
Think of this whole track as a walk across a country you have not visited in a while. You studied Python once before, so you know how to read the map, but your hands have forgotten some of the roads, and the only honest way to teach them again is to walk, one stretch of country at a time, with every technique waiting for you at the exact moment a problem asks for it rather than piled up in front of you. The country rises as you cross it, from the flat, friendly ground here in the village to the Algorithmic Mountains at the far end, where the design problems live. Before you touch a single algorithm, you need your hands to remember Python, because an interview is a terrible place to be negotiating with your own syntax. So we are going to spend a little time here in the village, drilling the small moves you will repeat hundreds of times on the road ahead, until they feel less like things you know and more like things you simply do. Two of these dojos cover lists and strings, and because you have already studied both of them once, you should treat them as a speed-run: skim the notes, do the drills, and keep moving. One dojo a day is plenty here, and when the fluency test at the bottom of this stop feels easy, you will know the village has done its job.
This is where your hands get fluent again — loops, strings, and lists moving under your fingers without thought, so that everything further up the road has solid ground to stand on.
Python Village is yours. You came here to get the language moving under your fingers again, and you leave with loops, strings, and lists answering without hesitation — which is exactly the fluency every harder mile of this road quietly assumes you have.

### Lists, at speed
**XP:** 0
This first dojo is a review of slicing, copying, and the handful of list operations you will type more than any others, so work through it until your fingers know the moves without asking your brain. Writing `a[::-1]` builds a reversed copy while `a` itself stays unchanged, and `b = a[:]` makes a true shallow copy, where `b = a` would only write a second name tag for the same list. Remember that `a.sort()` sorts in place and returns `None` — never write `x = a.sort()` — while `sorted(a)` hands you a new list, and that `append` and `pop` from the end are both constant-time stack moves, where `pop(0)` costs linear time because everything behind it shifts over. Slicing itself follows one rhythm: in `s[1:4]` against the string `"python"` you get `"yth"`, because the start is included and the end is not, and `s[-3:]` gives you `"hon"`, because negative indexes count back from the end.
Lists earn their keep in interviews as both sequences and stacks. Start by asking whether an operation changes the original list.

#### Copies and aliases
Before you change a list, decide whether the original should change too. Assigning the list to another name shares it. **A slice makes a new list**, with any nested objects still shared. Compare the two identity checks, then see how `a[::-1]` makes a reversed copy of the original.

**Compare aliases and copies**

```python
a = [3, 1, 2]
alias = a
copy = a[:]
backward = a[::-1]

print("Alias shares list:", alias is a)
print("Copy shares list:", copy is a)
print("Reversed copy:", backward)
```

Output:
```text
Alias shares list: True
Copy shares list: False
Reversed copy: [2, 1, 3]
```

#### Sorting
Use `sorted(a)` when you need a sorted copy. Use `a.sort()` to change the original in place. Follow the printed values to see why assigning the result of `a.sort()` gives you **`None`**.

**Compare the two sorts**

```python
a = [3, 1, 2]
print("New list:", sorted(a))
print("Original:", a)

result = a.sort()
print("After sort():", a)
print("Return value:", result)
```

Output:
```text
New list: [1, 2, 3]
Original: [3, 1, 2]
After sort(): [1, 2, 3]
Return value: None
```

#### Stack operations
**Work at the end of a list when you use it as a stack.** Predict what `pop()` returns after the append. Appending is amortized constant time and removing the last item is constant time.
- `pop(0)` shifts the remaining items and costs linear time.

**Append and pop**

```python
stack = [10, 20]
stack.append(30)
print(stack.pop())
print(stack)
```

Output:
```text
30
[10, 20]
```

#### Slice boundaries
A slice **includes the start and excludes the stop**.
Read `s[1:4]` as positions 1 through 3. Use `s[-3:]` to take the last three characters, then check both results beside the code.

**Read a slice**

```python
s = "python"
print(s[1:4])
print(s[-3:])
```

Output:
```text
yth
hon
```


#### Walkthrough — Trace the slice
1. Start — Advance one value at a time. Predict which values this list would return for values[1:3].
2. Place first — The value 10 lands at index 0.
3. Place second — The value 20 lands at index 1.
4. Place third — The value 30 lands at index 2.
5. Read slice — The slice takes 20 and 30. Index 3 is the stop, so 40 stays outside the slice.

**Trace the slice**

```python
values = []
for value in (10, 20, 30, 40):
    values.append(value)
print(values[1:3])
```

Output:
```text
[20, 30]
```

### The grid that shares its rows
**XP:** 0
Here is where almost everyone trips. When you build a grid by writing `grid = [[0]*3]*3`, you have not made three rows at all — you have made three references to the very same row, and the moment you set `grid[0][0] = 9`, every row changes at once and your answer quietly rots. The safe habit is to build each row separately, with `[[0]*3 for _ in range(3)]`, and it is worth burning that into your hands now, because this exact bug ambushes people later on the road when the grids get bigger.
A grid can look right when you print it and still surprise you when you write to one cell.

#### Repeated rows
Look for the `9` in each printed row. The outer multiplication repeats a reference to the same row, so **one write appears in every row**.

**Repeat a shared row**

```python
grid = [[0] * 3] * 3
grid[0][0] = 9
for row in grid:
    print(row)
```

Output:
```text
[9, 0, 0]
[9, 0, 0]
[9, 0, 0]
```

#### Independent rows
When you need to update cells independently, let a comprehension build a fresh list on each pass. Compare the output with the shared-row example. Now only the first row changes.

**Build separate rows**

```python
grid = [[0] * 3 for _ in range(3)]
grid[0][0] = 9
for row in grid:
    print(row)
```

Output:
```text
[9, 0, 0]
[0, 0, 0]
[0, 0, 0]
```


### Strings, at speed
**XP:** 0
Strings are immutable in Python, which means you never edit one in place — you build a fresh string from the pieces — and this dojo walks you through the small toolkit that makes that feel natural. The chain `s.strip().lower().split(",")` cleans a messy string and cuts it in one breath, `"".join(reversed(s))` reverses by rebuilding, and `s.isalpha()` and `s.isdigit()` validate without any ceremony. The pair `ord('a')` and `chr(97)` translate between a character and its code, which becomes the key to every array-of-twenty-six trick further up the road. For a quick drill, take a string and reverse only its vowels — first in your head, then on paper, then in code — and if all three attempts feel comfortable, this dojo has given you what it came to give you.
Python strings are immutable. When you clean or rearrange characters, you get a new string back.

#### Clean and split
Use `strip()` to trim the edges and `lower()` to normalize the case. Then split at the comma. Check that the result is a list with two cleaned pieces.

**Clean and split text**

```python
s = "  Apple,PEAR  "
parts = s.strip().lower().split(",")
print(parts)
```

Output:
```text
['apple', 'pear']
```

#### Rebuild in reverse
Read the characters in reverse order and join them with an empty separator. Compare the two printed lines to see that **the original string stays intact**.

**Reverse a string**

```python
s = "python"
backward = "".join(reversed(s))
print(backward)
print(s)
```

Output:
```text
nohtyp
python
```

#### Inspect characters
Use the first two methods to test for letters or digits. The last two functions translate between a character and its numeric code, which is useful when you count letters in a fixed-size array.

**Inspect characters**

```python
print("Letters:", "abc".isalpha())
print("Digits:", "12".isdigit())
print("Code for a:", ord("a"))
print("Character at 97:", chr(97))
```

Output:
```text
Letters: True
Digits: True
Code for a: 97
Character at 97: a
```

As a quick drill, reverse only the vowels in a string. Try it in your head, then on paper, then in code.

#### Walkthrough — Trace the reverse slice
1. Start — Start with an empty result and read the string from right to left.
2. Read n — Read “n” from the end and add it to the result.
3. Read o — Read “o” from the end and add it to the result.
4. Read h — Read “h” from the end and add it to the result.
5. Read t — Read “t” from the end and add it to the result.
6. Read y — Read “y” from the end and add it to the result.
7. Read p — The reversed string is complete. The original stays intact.

**Slice**

```python
s = "python"
backward = s[::-1]
print(backward)
print(s)
```

Output:
```text
nohtyp
python
```

**Join with reversed()**

```python
s = "python"
backward = "".join(reversed(s))
print(backward)
print(s)
```

Output:
```text
nohtyp
python
```

### The quiet trap of mutable default arguments
**XP:** 0
Here is a quiet trap worth meeting now. When you write `def f(x, acc=[])`, Python creates that list exactly once, when the function is defined, and every call that follows shares the same list, so state leaks from one call into the next in a way that can take an hour to debug. The safe pattern is to write `acc=None` and create the list inside the function, and the same warning applies to mutable class attributes, which are shared across every instance whether you meant them to be or not. You will meet this trap again in the design problems near the summit, and it will be much kinder to you there if you have already met it here.
A default argument can carry state from one call to the next. That is easy to miss in an interview.

#### A shared list
Trace the second call. Python creates the default list **once, when it defines the function**, so the second call still sees the value appended by the first.

**See state leak between calls**

```python
def collect(value, items=[]):
    items.append(value)
    return items

print("First call:", collect(1))
print("Second call:", collect(2))
```

Output:
```text
First call: [1]
Second call: [1, 2]
```

#### A fresh list per call
Use `None` as the default and allocate a fresh list inside the function when the caller leaves it out. Check that the second result now holds one item.
- Apply the same care to mutable class attributes, which can be shared across instances.

**Start each call fresh**

```python
def collect(value, items=None):
    if items is None:
        items = []
    items.append(value)
    return items

print("First call:", collect(1))
print("Second call:", collect(2))
```

Output:
```text
First call: [1]
Second call: [2]
```


### Hashing, the hardest-working idea on the road
**XP:** 0
Almost every Easy problem on this track is secretly a counting problem, and counting in Python means dictionaries, sets, and the two collections helpers you will use constantly, so this dojo introduces them properly. `Counter("banana")` hands you the frequency map `{'a': 3, 'n': 2, 'b': 1}` in a single call, and `most_common(2)` reads its leaders straight back off it. A `defaultdict(list)` lets you append to a key you have never seen without the KeyError dance, and a set answers `x in seen` in constant time, which will become your most-used trick of all. Here is the shape to remember, because you will see it again in the very next stop: count every character of a string with `Counter(s)`, then scan the string once more looking for the first character whose count is one, and you have found the first non-repeating character in two clean passes. That two-pass rhythm — count first, decide second — is the heartbeat of the whole hashing family.
Use a dictionary when the answer depends on what you have seen and how often it showed up.

#### Count occurrences
Use `Counter` when you need to know how often each value appears. Count the a’s and n’s in “banana,” then compare that with what `most_common(2)` prints.

**Count characters**

```python
from collections import Counter

counts = Counter("banana")
print("Count of a:", counts["a"])
print("Top two:", counts.most_common(2))
```

Output:
```text
Count of a: 3
Top two: [('a', 3), ('n', 2)]
```

#### Find the first unique character
**Count first, then scan in the original order.** Trace the scan through “swiss” and stop at the first character with a count of one.

**Scan “swiss”**

```python
from collections import Counter

text = "swiss"
counts = Counter(text)

for character in text:
    if counts[character] == 1:
        print(character)
        break
```

Output:
```text
w
```

#### Group values
Use `defaultdict(list)` when each key needs a bucket of values. On the first access to a missing key, Python creates an empty list, so you can append immediately. Follow both appends into the same bucket.

**Group values by key**

```python
from collections import defaultdict

groups = defaultdict(list)
groups["fruit"].append("pear")
groups["fruit"].append("plum")
print(groups["fruit"])
```

Output:
```text
['pear', 'plum']
```

#### Check membership
Use a set when you only need to know whether a value has appeared. Check a present value and a missing one with `in`. Membership takes constant time on average.

**Check set membership**

```python
seen = {"pear", "plum"}
print("pear" in seen)
print("fig" in seen)
```

Output:
```text
True
False
```


#### Walkthrough — Trace the count
1. Start — Advance one character at a time. Watch whether it adds a key or updates a count.
2. Add first key — The first “b” creates a key with a count of 1.
3. Add second key — The first “a” creates a key with a count of 1.
4. Add third key — The first “n” creates a key with a count of 1.
5. Increase count — The key “a” already exists, so its count goes from 1 to 2.
6. Count again — The key “n” already exists, so its count goes from 1 to 2.
7. Finish count — The last “a” raises its count to 3. The dictionary now holds the counts for all six characters.

### Comprehensions, enumerate, zip, and sorting with keys
**XP:** 0
These four tools are how Python solutions stay short without becoming cryptic, and interviewers quietly read them as a fluency signal, so it is worth being able to write each one without pausing. A comprehension like `[x*x for x in nums if x % 2 == 0]` builds a filtered, transformed list in one readable line; `enumerate` walks values with their positions attached, sparing you a hand-kept counter; `zip` walks two sequences in lockstep; and sorting with a key — `words.sort(key=lambda w: (-len(w), w))` — orders by several criteria at once, longest first and alphabetical within a length. When all four come out of your hands without hesitation, the village has very little left to teach you.
These four tools keep common interview loops short and readable.

#### Filter and transform
Read the comprehension as two decisions. Keep the even values, then square each one you keep.

**Square the even numbers**

```python
nums = [1, 2, 3, 4]
squares = [
    x * x for x in nums if x % 2 == 0
]
print(squares)
```

Output:
```text
[4, 16]
```

#### Pair positions and values
Use `enumerate()` when a loop needs both the index and the value. Read each output line as a position paired with its word.

**Pair indices and values**

```python
words = ["pear", "kiwi"]
for index, word in enumerate(words):
    print(index, word)
```

Output:
```text
0 pear
1 kiwi
```

#### Walk two sequences together
Use `zip()` to pair items at the same position. Follow how each name gets its count.
- By default, the walk ends when the shorter sequence runs out.

**Pair two sequences**

```python
names = ["pear", "kiwi"]
counts = [4, 7]
for name, count in zip(names, counts):
    print(name, count)
```

Output:
```text
pear 4
kiwi 7
```

#### Sort by two keys
Use a tuple key when a sort needs a tie-breaker. The negative length puts **longer words first**. Check how the alphabetical second key orders the three four-letter words.

**Sort with a tie-breaker**

```python
words = ["pear", "kiwi", "plum", "fig"]
words.sort(key=lambda w: (-len(w), w))
print(words)
```

Output:
```text
['kiwi', 'pear', 'plum', 'fig']
```


#### Walkthrough — Trace the comprehension
1. Start — Start empty. Read the numbers from left to right.
2. Skip 1 — 1 is odd. Skip it.
3. Keep 2 — 2 is even. Add its square, 4.
4. Skip 3 — 3 is odd. Skip it.
5. Keep 4 — 4 is even. Add its square, 16.

**By hand**

```python
nums = [1, 2, 3, 4]
squares = []
for x in nums:
    if x % 2 == 0:
        squares.append(x * x)
print(squares)
```

Output:
```text
[4, 16]
```

**Comprehension**

```python
nums = [1, 2, 3, 4]
squares = [
    x * x for x in nums if x % 2 == 0
]
print(squares)
```

Output:
```text
[4, 16]
```

### A small gift Python hands you
**XP:** 0
Python integers never overflow, which means `2**1000` simply works, and a whole class of edge cases that Java and C++ candidates have to defend against in interviews quietly does not exist for you. It is worth mentioning out loud when it becomes relevant, and then moving on. While we are collecting small gifts, remember that `a, b = b, a` swaps two values without a temporary variable, and that `divmod(17, 5)` hands you the quotient and the remainder together, as `(3, 2)`.
Python handles several small bookkeeping tasks for you. Use these shortcuts when they make your intent clearer.

#### Work with large integers
Keep arithmetic in integers when you need an exact whole number. Python’s built-in integers grow beyond fixed-width limits. The example checks how many digits Python stores for `2 ** 1000`.

**Measure a large integer**

```python
value = 2 ** 1000
print(len(str(value)))
```

Output:
```text
302
```

#### Swap two values
Use simultaneous assignment to swap two values. Predict both new values before reading the output. Python evaluates the right-hand side first, so the swap needs no temporary variable.

**Swap two values**

```python
a, b = 1, 2
a, b = b, a
print(a, b)
```

Output:
```text
2 1
```

#### Get a quotient and remainder
Use `divmod()` when you need both the quotient and the remainder. For 17 divided by 5, check that three groups of five leave two behind.

**Unpack division results**

```python
quotient, remainder = divmod(17, 5)
print(quotient)
print(remainder)
```

Output:
```text
3
2
```


### Side quest: the twenty-minute fluency test
**XP:** 15
Close the notes and write four things from memory: a frequency counter, a string reversal, a way of removing duplicates from a list while keeping the original order, and a sort that uses two keys. If all four come out clean, then you are ready to leave the village — and if one of them snags, repeat only that dojo and test yourself again, because there is no shame in a second lap around a small field.
Close the notes and try these four tasks from memory.

1. Write a frequency counter.

2. Reverse a string.

3. Remove duplicates from a list while keeping its original order.

4. Sort a sequence using two keys.

If one task snags, revisit just that lesson and try it again.

### Boss check: leaving Python Village
**XP:** 25
Before you walk out of the village, explain three things out loud as if you were teaching them to a friend: why `b = a` is not a copy of a list, why `sort()` returns `None` instead of the sorted list, and when a set will serve you better than a list for lookups. If you can say all three without hesitating, then the gate is open and the meadows are waiting.
Explain these three ideas aloud as if you were teaching a friend.

1. Why does `b = a` create an alias?

2. Why does `a.sort()` return `None` after sorting?

3. When would a set serve you better than a list for `value in seen`?

When you can explain all three comfortably, you are ready to head into the meadows.

### Extra practice in the Hashing lesson

#### #1 Two Sum

Easy · 0 XP

Given a list of integers and a target, return the positions of two different entries that add up to the target. Exactly one pair works.

```text
Input: nums = [2, 7, 11, 15], target = 9
Output: [0, 1]
```

**Nudge:** Which two values add up to the target?

[Solve on LeetCode](https://leetcode.com/problems/two-sum/)

The Hashing lesson also previews **#242 Valid Anagram**, documented below.

### Practice previews

#### #242 Valid Anagram
Easy · 0 XP
You are given two strings, and you must decide whether the second is an anagram of the first — that is, whether it uses exactly the same letters, each exactly as many times, merely in a different order. You return true if it does, and false if it does not.

**Example 1**

```text
Input: s = "anagram", t = "nagaram"
Output: true
```

**Example 2**

```text
Input: s = "rat", t = "car"
Output: false
```

**Nudges**
1. Anagrams are not really about order at all, so try ignoring the order of both strings completely and asking what is left once order stops mattering.

You are starting here because comparing two frequency maps is the single most reusable move in the whole hashing family, and this problem teaches it in its purest form.
[Solve on LeetCode](https://leetcode.com/problems/valid-anagram/)

#### #557 Reverse Words in a String III
Easy · 0 XP
You are given a sentence made of words separated by single spaces, and you must reverse the characters inside every word while leaving the words themselves in their original order and the spaces untouched.

**Example 1**

```text
Input: s = "Let's take LeetCode contest"
Output: "s'teL ekat edoCteeL tsetnoc"
```

**Example 2**

```text
Input: s = "Mr Ding"
Output: "rM gniD"
```

**Nudges**
1. Nothing about the sentence as a whole changes — the same words, in the same places — so the whole job happens inside one word at a time.

This is a fluency drill disguised as a problem, and it keeps your string handling quick before the road starts climbing.
[Solve on LeetCode](https://leetcode.com/problems/reverse-words-in-a-string-iii/)

#### #88 Merge Sorted Array
Easy · 0 XP
You are given two sorted lists of numbers, the first with enough empty slots at its end to hold the second, together with the counts of real values in each. You must merge the second list into the first so that the first list ends up fully sorted, doing the work inside the first list itself.

**Example 1**

```text
Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
Output: [1,2,3,5,6]
```

**Example 2**

```text
Input: nums1 = [1], m = 1, nums2 = [], n = 0
Output: [1]
```

**Nudges**
1. Filling the merged list from the front forces you to keep moving values out of your own way, so consider which end of the first list is genuinely free space.

Merging in place is a rite of passage, and this problem teaches the trick of filling an array from the back so that nothing you still need gets overwritten.
[Solve on LeetCode](https://leetcode.com/problems/merge-sorted-array/)

**Where to go next:** Hashing Meadows

## 2. Hashing Meadows
Level 1 · Strings & Hashing
Welcome to the friendliest country on LeetCode. Almost nothing here asks you to know an algorithm yet, because nearly every problem in the meadows is solved by counting things carefully and comparing what you counted, and that is exactly the skill your hashing dojo was preparing you for. Take your time on this stop, because this is where the ball starts rolling. When counting and comparing begin to feel automatic, you will have built the foundation that half of the rest of this road quietly stands on.
Open country, and the hash map in your hand — counting, remembering, and grouping, the hardest-working tool on this whole road.
Hashing Meadows are behind you, and the hash map has stopped being a tool you reach for and become a reflex you think with. Counting, grouping, and remembering are the three moves you proved out here, and there is hardly a problem further up this road that does not lean on at least one of them.

### Comparing things almost carefully enough
**XP:** 0
Here is where almost everyone trips. The cleanest anagram check in Python is a single line, because `Counter(a) == Counter(b)` compares two frequency maps directly, and there is no reason to hand-roll a pair of dictionaries when the standard library already did the work. Remember too that dictionary equality ignores the order in which keys were inserted, while `list(d)` preserves that order, so you should always know which of the two your problem is actually asking about. And when a problem asks you to map characters onto each other, as the isomorphic strings problem will in a moment, one map is not enough, because you need the mapping to hold in both directions or a collision will slip quietly past your tests.

#### Count before you compare
Read the two words a letter at a time. A frequency map keeps the number of times each letter appears. Predict whether the two maps will agree after the last letter, even though the keys arrive in a different order.
- `Counter` builds a frequency map from any iterable.
- Dictionary equality compares key–value pairs regardless of insertion order.
- `list(counts)` gives you the keys in insertion order.

#### Check the second direction
Give each source letter a partner and then look at the partners together. In this example both assignments are consistent when read from left to right. The reverse map exposes the collision because both source letters claim the same destination.

**Compare the two maps**

```python
forward = {"a": "x", "b": "x"}
backward = {}
for key, value in forward.items():
    backward[value] = key
print(forward)
print(backward)
```

Output:
```text
{'a': 'x', 'b': 'x'}
{'x': 'b'}
```

Choose what your map needs to preserve. Counts ignore order, while one-to-one pairings have to hold in both directions.

#### Walkthrough — Trace the frequency maps
1. Start — Both frequency maps are empty. Read the first word before starting the second.
2. Read a[0] — Add “e” to the counts for a.
3. Read a[1] — Add “a” to the counts for a.
4. Read a[2] — Add “t” to the counts for a.
5. Read b[0] — Add “t” to the counts for b.
6. Read b[1] — Add “e” to the counts for b.
7. Compare counts — The final “a” completes the second map. Both words have the same counts.

**By hand**

```python
a = "eat"
b = "tea"
counts_a, counts_b = {}, {}
for letter in a:
    counts_a[letter] = counts_a.get(letter, 0) + 1
for letter in b:
    counts_b[letter] = counts_b.get(letter, 0) + 1
print(counts_a == counts_b)
```

Output:
```text
True
```

**Counter**

```python
from collections import Counter
a, b = "eat", "tea"
counts_a = Counter(a)
counts_b = Counter(b)
print(counts_a == counts_b)
```

Output:
```text
True
```

### A tool worth knowing about before you need it
**XP:** 0
When a follow-up question asks you to delete or replace a whole set of characters at once, `str.translate` together with `str.maketrans` can do the whole job in a single pass at C speed. You will not need it every week, but on the day a problem asks you to strip every vowel or every punctuation mark, you will be glad it is already in your pocket.

#### Remove a group of characters
Try stripping the punctuation from a short message. The loop checks each character before adding it to the result. The translation table records the deletions up front and lets the string do the walk.
- The third argument to `maketrans` lists characters to delete.
- You can reuse one translation table across many strings.

**By hand**

```python
text = "Ready, set!"
kept = []
for char in text:
    if char not in ",!":
        kept.append(char)
print("".join(kept))
```

Output:
```text
Ready set
```

**translate**

```python
text = "Ready, set!"
table = str.maketrans("", "", ",!")
print(text.translate(table))
```

Output:
```text
Ready set
```

When the same rule applies to every occurrence of a character, a translation table puts the rule in one place.

### Problems

#### #242 Valid Anagram
Easy · 10 XP
You are given two strings, and you must decide whether the second is an anagram of the first — that is, whether it uses exactly the same letters, each exactly as many times, merely in a different order. You return true if it does, and false if it does not.

**Example 1**

```text
Input: s = "anagram", t = "nagaram"
Output: true
```

**Example 2**

```text
Input: s = "rat", t = "car"
Output: false
```

**Nudges**
1. Anagrams are not really about order at all, so try ignoring the order of both strings completely and asking what is left once order stops mattering.
2. What is left is a count: how many times each letter appears. Two strings are anagrams exactly when their letter counts agree completely, and a dictionary is the natural place to keep those counts.
3. Count both strings with a Counter and compare the two maps directly, because equality of the counts is exactly what an anagram means.

You are starting here because comparing two frequency maps is the single most reusable move in the whole hashing family, and this problem teaches it in its purest form.
[Solve on LeetCode](https://leetcode.com/problems/valid-anagram/)

#### #205 Isomorphic Strings
Easy · 10 XP
You are given two strings of the same length, and you must decide whether the characters of the first can be mapped one-to-one onto the characters of the second — every occurrence of a character replaced by the same partner character, no two characters sharing a partner, and no character mapping to itself in a way that breaks the pattern. You return true when such a mapping exists.

**Example 1**

```text
Input: s = "egg", t = "add"
Output: true
```

**Example 2**

```text
Input: s = "foo", t = "bar"
Output: false
```

**Example 3**

```text
Input: s = "paper", t = "title"
Output: true
```

**Nudges**
1. Read the two strings side by side, position by position, and watch what each character of the first string is being asked to become.
2. One dictionary is not enough, because a mapping can look consistent in one direction while two different characters quietly claim the same partner in the other. Keep a map for each direction and check both at every position.
3. Keep two dictionaries, one mapping each string's characters onto the other's, and return false the moment either map disagrees with a pairing you have already seen.

This one teaches you that a mapping has to hold in both directions before you can trust it, and that lesson returns in far harder problems later on.
[Solve on LeetCode](https://leetcode.com/problems/isomorphic-strings/)

#### #13 Roman to Integer
Easy · 10 XP
You are given a string of Roman numerals — built from I, V, X, L, C, D and M, with the usual subtractive pairs like IV and IX — and you must return the integer it represents.

**Example 1**

```text
Input: s = "III"
Output: 3
```

**Example 2**

```text
Input: s = "LVIII"
Output: 58
```

**Example 3**

```text
Input: s = "MCMXCIV"
Output: 1994
```

**Nudges**
1. Most symbols simply add their value, and the only moments that behave differently are the subtractive pairs, where a smaller symbol stands just before a larger one.
2. Walking from right to left keeps the rule simple: remember the largest value you have seen so far, and let each new symbol be subtracted when it is smaller than that memory and added when it is not.
3. Walk the string from right to left while remembering the largest value you have seen so far, subtracting any symbol that is smaller than it and adding everything else.

Roman numerals show up just often enough in screening rounds that parsing them calmly is worth a few minutes of your life here.
[Solve on LeetCode](https://leetcode.com/problems/roman-to-integer/)

#### #557 Reverse Words in a String III
Easy · 10 XP
You are given a sentence made of words separated by single spaces, and you must reverse the characters inside every word while leaving the words themselves in their original order and the spaces untouched.

**Example 1**

```text
Input: s = "Let's take LeetCode contest"
Output: "s'teL ekat edoCteeL tsetnoc"
```

**Example 2**

```text
Input: s = "Mr Ding"
Output: "rM gniD"
```

**Nudges**
1. Nothing about the sentence as a whole changes — the same words, in the same places — so the whole job happens inside one word at a time.
2. Splitting the sentence into its words gives you pieces you can each reverse on their own, and joining the pieces back together with single spaces rebuilds the sentence exactly as it was laid out.
3. Split the sentence into words, reverse the characters inside each word, and then join everything back together with single spaces.

This is a fluency drill disguised as a problem, and it keeps your string handling quick before the road starts climbing.
[Solve on LeetCode](https://leetcode.com/problems/reverse-words-in-a-string-iii/)

#### #1160 Find Words That Can Be Formed by Characters
Easy · 10 XP
You are given a string of characters you own, and a list of words. A word can be formed if every character it needs can be taken from your string, with each of your characters used at most once per word. You must return the total length of all the words that can be formed this way.

**Example 1**

```text
Input: words = ["cat","bt","hat","tree"], chars = "atach"
Output: 6
```

**Example 2**

```text
Input: words = ["hello","world","leetcode"], chars = "welldonehoneyr"
Output: 10
```

**Nudges**
1. Each word makes its own demand on your supply of characters, and the demands never interact — a word either fits your supply or it does not, independently of every other word.
2. Count your supply once into a frequency map, and treat it like a budget: for each word, count what it needs and check whether a copy of that cost fits inside the budget, without ever spending the original.
3. Build one master Counter from the available characters, and for each word, spend a copy of its counts against that budget to learn whether the word is affordable.

This problem teaches you to treat a frequency map like a budget, and that way of thinking is one that counting problems reward again and again.
[Solve on LeetCode](https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/)

#### #202 Happy Number
Easy · 10 XP
You are given a positive number, and you replace it, again and again, with the sum of the squares of its digits. If that process eventually reaches one, the number is happy and you return true; if it falls into a loop that never reaches one, you return false.

**Example 1**

```text
Input: n = 19
Output: true
```

**Example 2**

```text
Input: n = 2
Output: false
```

**Nudges**
1. The process is completely deterministic — each number produces exactly one next number — so the only two possible endings are reaching one or revisiting a number you have already seen.
2. Keep a set of every value the process has produced. The moment a value appears for the second time you are walking in a circle, and the moment one appears you are done.
3. Keep replacing the number with the sum of the squares of its digits while storing every value you visit in a set, because a repeat means you are cycling and a one means you are happy.

Your first cycle detector lives here, and learning to spot a loop early is a skill the linked-list country ahead will ask for by name.
[Solve on LeetCode](https://leetcode.com/problems/happy-number/)

#### #49 Group Anagrams
Medium · 20 XP
You are given a list of words, and you must gather them into groups so that every word in a group is an anagram of the others in it. You return the groups themselves, as a list of lists, and neither the order of the groups nor the order of the words inside them matters.

**Example 1**

```text
Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
```

**Example 2**

```text
Input: strs = [""]
Output: [[""]]
```

**Example 3**

```text
Input: strs = ["a"]
Output: [["a"]]
```

**Nudges**
1. You already know how to test whether two words are anagrams; the new difficulty is doing that comparison for a whole crowd of words without comparing every pair against every other.
2. Anagrams share a fingerprint: sort any anagram's letters and you always get the same string. That sorted string can serve as a dictionary key, with the whole group of matching words collected in the bucket beneath it.
3. For each word, build its key by sorting its letters or by counting them into a tuple, and let a defaultdict collect every word that shares the same key.

This is the boss of the meadows because grouping by a canonical key is an idea you will reuse for the rest of your career.
[Solve on LeetCode](https://leetcode.com/problems/group-anagrams/)

#### #151 Reverse Words in a String
Medium · 20 XP
You are given a string that may carry leading, trailing and repeated spaces between its words, and you must return the words in reverse order, joined by single spaces, with no extra space anywhere.

**Example 1**

```text
Input: s = "the sky is blue"
Output: "blue is sky the"
```

**Example 2**

```text
Input: s = "  hello world  "
Output: "world hello"
```

**Example 3**

```text
Input: s = "a good   example"
Output: "example good a"
```

**Nudges**
1. The mess in the input — the stray spaces — is half the problem, so look for a first move that makes the mess disappear on its own.
2. Splitting the string on whitespace throws the extra spaces away for free and hands you a clean list of words; from there the job is only about the order of that list and how it is joined back together.
3. Split the string so that the extra spaces disappear on their own, reverse the list of words, and join it back together, and then be ready to show the two-pointer version as a follow-up.

This problem checks whether your string handling stays clean when the input is messy, which is a quiet fluency test that interviewers love.
[Solve on LeetCode](https://leetcode.com/problems/reverse-words-in-a-string/)

#### #5 Longest Palindromic Substring
Medium · 20 XP
You are given a string, and you must find the longest substring within it that reads the same forwards and backwards — the longest palindromic substring — and return that substring itself.

**Example 1**

```text
Input: s = "babad"
Output: "bab"
```

**Example 2**

```text
Input: s = "cbbd"
Output: "bb"
```

**Nudges**
1. Every palindrome has a centre, and it grows outward from that centre in both directions for exactly as long as the characters keep matching.
2. There are two kinds of centre to try: one sitting on a single character, for palindromes of odd length, and one sitting between two characters, for the even kind. Try them all and keep the longest stretch any of them produces.
3. Expand outward from every possible centre, remembering that there are two kinds of centre, one sitting on a character and one sitting between two characters, and keep the longest stretch you find.

Palindromes are a recurring interview theme, and this is the friendliest door into them because the core idea fits inside a single sentence.
[Solve on LeetCode](https://leetcode.com/problems/longest-palindromic-substring/)

#### #166 Fraction to Recurring Decimal
Medium · 20 XP
You are given a numerator and a denominator, and you must return their fraction as a string. If the decimal part repeats forever, the repeating part is written once, wrapped in parentheses, exactly where the repetition begins.

**Example 1**

```text
Input: numerator = 1, denominator = 2
Output: "0.5"
```

**Example 2**

```text
Input: numerator = 2, denominator = 1
Output: "2"
```

**Example 3**

```text
Input: numerator = 4, denominator = 333
Output: "0.(012)"
```

**Nudges**
1. Forget fractions for a moment and remember primary-school long division: at every step there is a remainder, and that remainder alone decides everything that happens next.
2. Because the remainder decides the future, a remainder you have seen before means the digits are about to repeat. A map from each remainder to the position where it first appeared tells you exactly where the repeating part begins.
3. Perform long division one digit at a time while recording the position where each remainder first appeared, because a repeated remainder is exactly where the recurring cycle begins.

This one is pure hashing wearing a maths costume, and it shows how a map can detect a cycle inside a process rather than inside a data structure.
[Solve on LeetCode](https://leetcode.com/problems/fraction-to-recurring-decimal/)

#### #454 4Sum II
Medium · 20 XP
You are given four lists of numbers, all the same length, and you must count how many ways of picking one number from each list produce four numbers that add up to exactly zero.

**Example 1**

```text
Input: nums1 = [1,2], nums2 = [-2,-1], nums3 = [-1,2], nums4 = [0,2]
Output: 2
```

**Example 2**

```text
Input: nums1 = [0], nums2 = [0], nums3 = [0], nums4 = [0]
Output: 1
```

**Nudges**
1. Picking from all four lists at once explodes combinatorially, so ask what happens if you split the four lists into two pairs and deal with each pair separately.
2. Every pair from the first two lists makes one sum, and you can count how often each sum occurs in a hash map. Then every pair from the other two lists needs exactly one completing value — and the map already knows how many times that value exists.
3. Compute every pair sum from the first two arrays into a hash map, and then, for each pair sum from the other two arrays, look up the value that would complete it to zero.

This problem teaches the meet-in-the-middle instinct, which turns an impossible quartic search into a comfortable quadratic one.
[Solve on LeetCode](https://leetcode.com/problems/4sum-ii/)

#### #3 Longest Substring Without Repeating Characters
Medium · 20 XP
You are given a string, and you must find the length of the longest substring within it that contains no repeated character — a stretch where every character appears at most once.

**Example 1**

```text
Input: s = "abcabcbb"
Output: 3
```

**Example 2**

```text
Input: s = "bbbbb"
Output: 1
```

**Example 3**

```text
Input: s = "pwwkew"
Output: 3
```

**Nudges**
1. Think of a window that slides across the string: it can always grow at its right edge, and the only thing that ever forces it to shrink at its left edge is a character appearing twice inside it.
2. Keep a set of the characters currently inside the window. Grow the right edge one character at a time, and whenever the newcomer is already in the set, shrink from the left until it is not — the widest the window ever gets is your answer.
3. Grow a window across the string while a set tracks what is inside it, and whenever a character repeats, shrink the window from the left until the repeat is gone.

This is the sliding-window archetype, and it has been one of the most reported problems of the last two interview seasons for a very good reason.
[Solve on LeetCode](https://leetcode.com/problems/longest-substring-without-repeating-characters/)

#### #705 Design HashSet
Easy · 10 XP
You are asked to design a hash set of your own — a small structure that can add a key, remove a key, and say whether a key is present — without using any built-in hash table library. Keys are numbers within a known range, and every operation should stay fast.

**Example 1**

```text
Input: ["MyHashSet", "add", "add", "contains", "contains", "add", "contains", "remove", "contains"]
[[], [1], [2], [1], [3], [2], [2], [2], [2]]
Output: [null, null, null, true, false, null, true, null, false]
```

**Nudges**
1. A set that stores everything in one long list answers every question by scanning, so the real design problem is dividing the keys into many small groups that can be searched quickly.
2. Choose a fixed number of buckets and let a simple hash — the key modulo the bucket count — decide which bucket a key belongs to. Each bucket holds a short list, and every operation only ever searches one bucket.
3. Choose a fixed number of buckets, hash each key into its bucket, and store each bucket as a small list that you search linearly, which is the chaining strategy real hash tables begin from.

Building a hash set yourself, just once, is how you stop treating the built-in set as magic and start understanding what it costs.
[Solve on LeetCode](https://leetcode.com/problems/design-hashset/)

**Where to go next:** Two Pointer Foothills

## 3. Two Pointer Foothills
Level 2 · Arrays & Two Pointers
The ground lifts here, and the problems change character with it. Instead of counting things, you are now moving through arrays with intent: editing them in place, rotating them, merging them, and walking two pointers toward each other until they meet in the middle with the answer between them. This family is the single most tested one in phone screens, so it deserves your full attention. The good news is that nearly every problem on this stop is the same small idea wearing a different coat, and once your hands learn the two-pointer rhythm, you will start recognising it everywhere.
The first real climbs, where the problems stop being about counting things and start being about moving through arrays with intent.
The Foothills are climbed. Editing in place, rotating without spare memory, and walking two pointers toward each other until the answer stands between them — these are the moves phone screens are made of, and they are in your hands now.

### Editing the ground while you stand on it
**XP:** 0
Here is where almost everyone trips. If you modify a list while you are iterating over it, elements will skip past you without a sound, so iterate over a copy, walk the list backwards, or build a new list instead. When a problem asks you to rotate an array by k places, reduce k first with `k %= len(nums)`, because k is allowed to be larger than the array itself and forgetting that is a free bug. And when an interviewer says a solution must work in place, they mean it must use constant extra space, so returning a brand-new list is a silent failure even when every test case passes.

#### Make room for the shifting elements
Watch what happens when two unwanted values sit together. Removing the first shifts the second into the index the loop has already passed. Walking backward keeps upcoming indices valid, and a comprehension works when the caller can accept a separate list.
- A comprehension builds a fresh list.
- Deleting from the middle of a list can shift many values.

**By hand**

```python
nums = [0, 0, 4]
for index in range(len(nums) - 1, -1, -1):
    if nums[index] == 0:
        nums.pop(index)
print(nums)
```

Output:
```text
[4]
```

**Comprehension**

```python
nums = [0, 0, 4]
kept = [value for value in nums if value != 0]
print(kept)
```

Output:
```text
[4]
```

#### Count only the turns that change the array
On a four-item array, four moves bring every item home. Seven moves leave only three useful moves. Compute that remainder before you pick an in-place rotation strategy, and handle an empty input before taking a remainder.

**Reduce a rotation**

```python
nums = [10, 20, 30, 40]
turns = 7
if nums:
    turns %= len(nums)
print(turns)
```

Output:
```text
3
```

Before editing an array, name which indices remain valid and whether the caller expects the original object to change.

### Side quest: Product of Array Except Self
**XP:** 20
When you feel ready to stretch, this Medium problem asks you to produce, for every position in an array, the product of everything except the value sitting there, and it forbids division so that you have to think in prefix and suffix products instead. It stayed an evergreen at Meta and Google through 2025 and 2026, and you can open it on LeetCode whenever you are ready: <a href="https://leetcode.com/problems/product-of-array-except-self/" target="_blank" rel="noopener">Product of Array Except Self on LeetCode</a>.

#### Meet in the middle of two running products
At each position, imagine a boundary just before and just after the current value. The product on the left and the product on the right together cover everything the position needs. An empty side contributes one, which keeps the ends of the array in the same pattern as the middle.
- `prod()` starts from one, so an empty side still contributes one.
- These slices illustrate one position. Reuse running products when you need every position.

**By hand**

```python
nums = [2, 3, 5, 7]
index = 2
left = 1
for value in nums[:index]:
    left *= value
right = 1
for value in nums[index + 1:]:
    right *= value
print(left, right, left * right)
```

Output:
```text
6 7 42
```

**math.prod**

```python
from math import prod
nums = [2, 3, 5, 7]
index = 2
left = prod(nums[:index])
right = prod(nums[index + 1:])
print(left, right, left * right)
```

Output:
```text
6 7 42
```

Give each running product a clear boundary. The current element belongs to neither side.

### Problems

#### #88 Merge Sorted Array
Easy · 10 XP
You are given two sorted lists of numbers, the first with enough empty slots at its end to hold the second, together with the counts of real values in each. You must merge the second list into the first so that the first list ends up fully sorted, doing the work inside the first list itself.

**Example 1**

```text
Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
Output: [1,2,3,5,6]
```

**Example 2**

```text
Input: nums1 = [1], m = 1, nums2 = [], n = 0
Output: [1]
```

**Nudges**
1. Filling the merged list from the front forces you to keep moving values out of your own way, so consider which end of the first list is genuinely free space.
2. The empty slots are all at the back, which makes the back the safe place to build. Point at the last real value of each list and place whichever is larger into the last free slot, working backwards until one list runs out.
3. Point at the ends of both arrays and place the larger value into the last free slot, working backwards until one of the arrays runs out.

Merging in place is a rite of passage, and this problem teaches the trick of filling an array from the back so that nothing you still need gets overwritten.
[Solve on LeetCode](https://leetcode.com/problems/merge-sorted-array/)

#### #189 Rotate Array
Easy · 10 XP
You are given a list of numbers and a number k, and you must rotate the list to the right by k steps, so that each element moves k places toward the end and the ones that fall off the end reappear at the front. The rotation should happen inside the list itself.

**Example 1**

```text
Input: nums = [1,2,3,4,5,6,7], k = 3
Output: [5,6,7,1,2,3,4]
```

**Example 2**

```text
Input: nums = [-1,-100,3,99], k = 2
Output: [3,99,-1,-100]
```

**Nudges**
1. Rotating by the full length of the list changes nothing at all, so the first job is shrinking k down to the rotation that actually matters.
2. Three reversals compose into one rotation: reverse the whole list, then reverse the first k elements, then reverse everything that remains — each reversal is a walk you already know how to do in place.
3. Reduce k modulo the length first, then reverse the whole array, and then reverse the first k elements and the remaining elements separately.

Rotation problems punish people who reach for extra memory, and this one shows how three simple reversals do the whole job in place.
[Solve on LeetCode](https://leetcode.com/problems/rotate-array/)

#### #169 Majority Element
Easy · 10 XP
You are given a list of numbers, and one of them — the majority element — appears more than half the time. You must find and return that element, and the problem promises it always exists.

**Example 1**

```text
Input: nums = [3,2,3]
Output: 3
```

**Example 2**

```text
Input: nums = [2,2,1,1,1,2,2]
Output: 2
```

**Nudges**
1. Counting everything with a dictionary certainly works, but there is a stranger idea available: imagine every occurrence of the majority element doing battle with one occurrence of anything else, both falling together.
2. Keep one candidate and one counter. When the counter is at zero, the current number becomes the candidate; matches raise the counter and mismatches lower it — and a true majority element can never be fully cancelled out, so it is always the candidate left standing.
3. Run a Boyer–Moore vote by keeping one candidate and one counter, raising the counter when the candidate matches and lowering it when it does not, because a true majority element can never be fully cancelled out.

This problem hands you one of the most elegant algorithms in the whole catalogue, and the beautiful part is that it fits inside four lines.
[Solve on LeetCode](https://leetcode.com/problems/majority-element/)

#### #448 Find All Numbers Disappeared in an Array
Easy · 10 XP
You are given a list of n numbers, each between one and n inclusive, where some numbers appear twice and others never appear at all. You must return every number in that range that does not appear in the list.

**Example 1**

```text
Input: nums = [4,3,2,7,8,2,3,1]
Output: [5,6]
```

**Example 2**

```text
Input: nums = [1,1]
Output: [2]
```

**Nudges**
1. Every value in the list points at a position in the same list — the value v is naturally tied to index v minus one — so the list itself carries enough room to record what has been seen.
2. For each value, visit the index it points to and mark what is stored there by negating it, taking care to read the value's absolute size first. Afterwards, every index still holding a positive value names a number that never appeared.
3. For each value, visit the index it points to and negate what is stored there, and afterwards every index still holding a positive value names one of the missing numbers.

This one teaches you to use the array itself as its own hash set, which is a space-saving trick that interviewers probe for deliberately.
[Solve on LeetCode](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/)

#### #605 Can Place Flowers
Easy · 10 XP
You are given a flowerbed, a row of plots where one means planted and zero means empty, together with a number n. Flowers cannot be planted in adjacent plots, and you must decide whether n new flowers can be planted in the bed without breaking that rule.

**Example 1**

```text
Input: flowerbed = [1,0,0,0,1], n = 1
Output: true
```

**Example 2**

```text
Input: flowerbed = [1,0,0,0,1], n = 2
Output: false
```

**Nudges**
1. There is no clever arrangement to search for here: a plot can take a flower exactly when it and both of its neighbours are empty, and planting greedily whenever that is true never hurts you.
2. Walk the bed once, checking each empty plot together with the plot before it and the plot after it — treating the space beyond both ends as empty — and plant whenever all three are clear, counting as you go.
3. Walk the flowerbed once and plant a flower wherever the current plot and both of its neighbours are empty, counting as you go and stopping early if you reach the target.

Greedy neighbour-checking is a small skill, but this problem isolates it so cleanly that it is worth doing slowly and well.
[Solve on LeetCode](https://leetcode.com/problems/can-place-flowers/)

#### #665 Non-decreasing Array
Easy · 10 XP
You are given a list of numbers, and you may change at most one element to any value you like. You must decide whether that single change is enough to make the whole list non-decreasing — each element no smaller than the one before it.

**Example 1**

```text
Input: nums = [4,2,3]
Output: true
```

**Example 2**

```text
Input: nums = [4,2,1]
Output: false
```

**Nudges**
1. Scan until the sequence first drops, because everything before that point is already fine and the whole question lives at that one violation.
2. At the drop you have exactly two candidate repairs: lower the earlier element or raise the later one. Try each in turn — if either repair leaves the neighbourhood consistent and no second drop appears anywhere, the answer is yes.
3. Scan for the first place where the sequence drops, and try the fix on each side of it at most once, because a second drop means the answer is simply no.

This problem is about judgement rather than machinery, because the hard part is deciding which side of a violation deserves the fix.
[Solve on LeetCode](https://leetcode.com/problems/non-decreasing-array/)

#### #674 Longest Continuous Increasing Subsequence
Easy · 10 XP
You are given an unsorted list of numbers, and you must find the length of the longest stretch of consecutive elements — neighbours in the list, not in value — where each element is strictly greater than the one before it.

**Example 1**

```text
Input: nums = [1,3,5,4,7]
Output: 3
```

**Example 2**

```text
Input: nums = [2,2,2,2,2]
Output: 1
```

**Nudges**
1. The whole question can be answered in one walk, because at any moment you only need to know two things: how long the rising streak you are currently inside has lasted, and the best streak you have ever seen.
2. Carry the current streak as you walk, extending it by one whenever the sequence rises and resetting it to one whenever it drops, and update your best whenever the current streak passes it.
3. Walk the array once while carrying the length of the current increasing streak, resetting it to one whenever the sequence drops and remembering the best streak you have seen.

Treat this as a warm-up lap for the longest-subsequence thinking that waits near the summit, because the streak mechanic at its heart is the same.
[Solve on LeetCode](https://leetcode.com/problems/longest-continuous-increasing-subsequence/)

#### #11 Container With Most Water
Medium · 20 XP
You are given a row of vertical lines of different heights, and any two of them, together with the ground, form a container that holds water. The amount is set by the shorter of the two lines and the distance between them, and you must find the most water any pair of lines can hold.

**Example 1**

```text
Input: height = [1,8,6,2,5,4,8,3,7]
Output: 49
```

**Example 2**

```text
Input: height = [1,1]
Output: 1
```

**Nudges**
1. Start with the widest container the row allows — the two outermost lines — because whatever you do next will trade width away, and width is half of everything a container holds.
2. The shorter of your two walls is the only thing limiting the water, so it is always the shorter wall's pointer that should step inward, hoping to find a taller wall; stepping the taller one inward can never gain you anything.
3. Stand one pointer at each end and always move the pointer at the shorter wall inward, because the shorter wall is the only thing limiting the water you could gain.

This is the two-pointer problem interviewers reach for when they want to watch your reasoning rather than your memory.
[Solve on LeetCode](https://leetcode.com/problems/container-with-most-water/)

#### #75 Sort Colors
Medium · 20 XP
You are given a list whose values are only zero, one and two — standing for red, white and blue — and you must sort the list so that all the zeros come first, then all the ones, then all the twos, rearranging it inside itself in a single pass.

**Example 1**

```text
Input: nums = [2,0,2,1,1,0]
Output: [0,0,1,1,2,2]
```

**Example 2**

```text
Input: nums = [2,0,1]
Output: [0,1,2]
```

**Nudges**
1. Think of the list as four regions that grow and shrink: a settled region of zeros at the front, a settled region of twos at the back, the ones gathering in the middle, and a frontier of elements you have not examined yet.
2. Three pointers mark those regions — the boundary of the zeros, the element you are currently examining, and the boundary of the twos. Each examined value is swapped into its own region, and the frontier closes in until it disappears.
3. Keep three pointers marking the boundary of the zeros, the element you are currently examining, and the boundary of the twos, and swap each value into its own region in a single pass.

The Dutch flag partition is a classic three-way dance, and learning it here makes every partition problem afterwards feel familiar.
[Solve on LeetCode](https://leetcode.com/problems/sort-colors/)

#### #179 Largest Number
Medium · 20 XP
You are given a list of non-negative integers, and you must arrange them, as strings end to end, so that the joined result forms the largest possible number. You return that arrangement as a string.

**Example 1**

```text
Input: nums = [10,2]
Output: "210"
```

**Example 2**

```text
Input: nums = [3,30,34,5,9]
Output: "9534330"
```

**Nudges**
1. Ordinary numeric sorting puts these in exactly the wrong order, because the question is never which number is biggest — it is which number deserves to stand first in a queue.
2. For any two numbers there is a direct test of their order: write them as strings and compare a-followed-by-b against b-followed-by-a. Sorting with that comparison — handed to Python's sort through functools.cmp_to_key — settles every pair correctly.
3. Sort the numbers as strings with a comparator that asks whether a followed by b beats b followed by a, using functools.cmp_to_key to hand that comparator to the sort.

Sorting with a custom comparator is a Python skill in its own right, and this problem is the standard place to learn it properly.
[Solve on LeetCode](https://leetcode.com/problems/largest-number/)

#### #48 Rotate Image
Medium · 20 XP
You are given a square grid of numbers, an image, and you must rotate it ninety degrees clockwise, turning it inside the grid itself rather than building a second grid to hold the answer.

**Example 1**

```text
Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]
Output: [[7,4,1],[8,5,2],[9,6,3]]
```

**Example 2**

```text
Input: matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]
Output: [[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]
```

**Nudges**
1. A ninety-degree rotation can be taken apart into two simpler movements, each of which you can do in place without losing track of a single value.
2. First transpose the grid — swap every element across the main diagonal, so rows become columns — and then reverse each row. Those two moves, composed, are exactly a quarter-turn clockwise.
3. Transpose the matrix by swapping across its main diagonal, and then reverse each row, because those two simple moves compose into a perfect ninety-degree rotation.

This is where the grid lesson from Python Village collects its debt, because rotating a matrix in place is exactly the kind of two-dimensional work that punishes fuzzy thinking.
[Solve on LeetCode](https://leetcode.com/problems/rotate-image/)

#### #15 3Sum
Medium · 20 XP
You are given a list of numbers, and you must find every triplet of values at three different positions that adds up to exactly zero. The answer must not contain duplicate triplets, even when the list itself contains duplicate values.

**Example 1**

```text
Input: nums = [-1,0,1,2,-1,-4]
Output: [[-1,-1,2],[-1,0,1]]
```

**Example 2**

```text
Input: nums = [0,1,1]
Output: []
```

**Example 3**

```text
Input: nums = [0,0,0]
Output: [[0,0,0]]
```

**Nudges**
1. Fix one member of the triplet, and the other two become a two-sum problem on the rest of the list — and two-sum on a sorted list is a walk you can do with two pointers instead of a map.
2. Sort the list first. Then, for each position you fix, run one pointer up from just after it and one down from the end, moving them by whether their sum is too small or too large — and at every level, skip over values equal to the one you just used, because that skipping is the whole deduplication discipline.
3. Sort the array, fix one element at a time, and run two pointers over the remainder while carefully skipping duplicate values at every level.

3Sum is one of the most carefully graded problems in modern loops, because it shows whether your deduplication discipline survives contact with a real question.
[Solve on LeetCode](https://leetcode.com/problems/3sum/)

#### #53 Maximum Subarray
Medium · 20 XP
You are given a list of numbers, and you must find the contiguous subarray — a run of neighbouring elements, at least one long — whose elements add up to the largest possible sum, and return that sum.

**Example 1**

```text
Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
Output: 6
```

**Example 2**

```text
Input: nums = [1]
Output: 1
```

**Example 3**

```text
Input: nums = [5,4,-1,7,8]
Output: 23
```

**Nudges**
1. Stand at any position and ask a smaller question: what is the best sum of a subarray that ends exactly here? That answer only depends on the same question asked one position earlier.
2. Carry that best-ending-here sum as you walk. At each element, either extend the run you are carrying or start a fresh run at this element, whichever is larger — and whenever the carried sum has gone negative, it can only drag the future down, so let it restart. Remember the best value you ever carried.
3. Walk the array while carrying the best sum of a subarray that ends exactly where you are standing, restarting the run whenever that sum turns negative, and remember the best value you ever carried.

This is your first dynamic program whether anyone calls it that or not, and Kadane's idea will follow you all the way to the summit.
[Solve on LeetCode](https://leetcode.com/problems/maximum-subarray/)

#### #128 Longest Consecutive Sequence
Medium · 20 XP
You are given an unsorted list of numbers, and you must find the length of the longest run of numbers that follow one another consecutively — like one, two, three, four — wherever those numbers happen to sit in the list. The run's numbers do not need to be neighbours in the list, only neighbours in value, and the problem asks for a solution whose work grows in proportion to the size of the list.

**Example 1**

```text
Input: nums = [100,4,200,1,3,2]
Output: 4
```

**Example 2**

```text
Input: nums = [0,3,7,2,5,8,4,6,0,1]
Output: 9
```

**Nudges**
1. Sorting would reveal every run at once, but the problem quietly forbids paying that price — so ask what you could know about a single number that would tell you a run exists, without arranging the whole list first.
2. A set gives you instant membership tests, and every run has one special member: its smallest number, the one whose predecessor is missing. Only that number is worth counting upward from, which is exactly what keeps the total work proportional to the list.
3. Put every number into a set, and only start counting a run upward from a number that has no predecessor in the set, because that one rule is what keeps the whole solution linear.

This problem teaches the sequence-head trick, which is one of those ideas that feels like cheating the first time you see it work.
[Solve on LeetCode](https://leetcode.com/problems/longest-consecutive-sequence/)

**Where to go next:** The Chainwood

## 4. The Chainwood
Level 3 · Stacks & Linked Lists
The trees close in a little here. Stacks will teach you that any problem about matching or nesting usually collapses into a single honest pass, and linked lists will teach you something different and just as valuable, which is pointer discipline: the habit of slowing down, drawing the arrows, and never letting go of a node you still need. Nothing on this stop is truly hard once it is drawn on paper, and nearly everything on this stop is miserable when it is only held in your head. So keep a notebook beside you in the Chainwood, because drawing the chain before you rewire it is not a crutch here, it is the technique.
Wooded hills where the path narrows — stacks that collapse matching problems into one honest pass, and linked lists that teach your hands pointer discipline.
You walked out of the Chainwood without losing the chain once. The dummy head, the saved pointer, the tortoise and the hare — pointer discipline is a habit now, and the forest ahead will quietly depend on it.

### Letting go of the chain
**XP:** 0
Here is where almost everyone trips. Whenever the head of a list might itself change, give yourself a dummy head node to hold on to, because that one small habit deletes about half of the edge cases you would otherwise be juggling. Before you rewire any node's `next` pointer, save the old one somewhere safe, because losing the rest of the list that way is the most common way beginners wipe out in this forest. And when you meet Floyd's cycle trick, remember its rhythm: the slow pointer moves one step while the fast pointer moves two, and if they ever land on the same node, you have proven there is a cycle — after which resetting one pointer to the head and walking both at the same speed leads you straight to the cycle's entry.

#### Save the next link before you rewire
Start with a dummy node so the head has a predecessor. In the example, save the second node before you move the first one to the end. The saved reference is the handle you need to reconnect the chain.

**Move the first node**

```python
class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

dummy = Node(None, Node("A", Node("B")))
first = dummy.next
second = first.next
first.next = None
second.next = first
dummy.next = second
print(dummy.next.value, dummy.next.next.value)
```

Output:
```text
B A
```

#### Look for two pointers on the same node
The sample cycle has a short tail before it loops. Follow the slow pointer one link at a time and the fast pointer two links at a time. The meeting shows a cycle exists. Starting one pointer at the head and advancing both one link at a time finds the entry.

**Follow a cycle by index**

```python
next_node = [1, 2, 3, 1]
slow = fast = 0
while True:
    slow = next_node[slow]
    fast = next_node[next_node[fast]]
    if slow == fast:
        break

entry = 0
while entry != slow:
    entry = next_node[entry]
    slow = next_node[slow]
print(entry)
```

Output:
```text
1
```

Keep a reference to every piece you still need, and compare pointer identity when the question is about the chain.

### Your list is already a stack
**XP:** 0
A plain Python list is a perfectly good stack, because appending and popping from the end both run in amortised constant time, so you never need to import anything for stack work. What you must not do is pop from index zero inside a loop, because that costs linear time on every single call as the whole list shifts over. When a problem truly needs a queue, reach for `collections.deque`, whose `popleft()` gives you the constant-time removal that a list cannot.

#### Use the end that matches the job
A stack gives the last arrival back first, so a list can do its work at one end. A queue gives the first arrival back first. Compare the two ways of taking the oldest item and take a moment to picture what a list has to shift.
- `list.append()` and `list.pop()` give you a stack at the right end.
- `deque.popleft()` removes the oldest item in constant time.

**By hand**

```python
jobs = ["draft", "review"]
first = jobs[0]
del jobs[0]
print(first, jobs)
```

Output:
```text
draft ['review']
```

**deque**

```python
from collections import deque
jobs = deque(["draft", "review"])
print(jobs.popleft(), list(jobs))
```

Output:
```text
draft ['review']
```

Use a list for last-in, first-out work and a deque when you need efficient access to both ends.

### Problems

#### #20 Valid Parentheses
Easy · 10 XP
You are given a string made only of the six bracket characters — round, square and curly, opening and closing — and you must decide whether it is valid: every opening bracket closed by the same type, in the correct order, with nothing left open and nothing closed early.

**Example 1**

```text
Input: s = "()"
Output: true
```

**Example 2**

```text
Input: s = "()[]{}"
Output: true
```

**Example 3**

```text
Input: s = "(]"
Output: false
```

**Example 4**

```text
Input: s = "([)]"
Output: false
```

**Nudges**
1. The bracket that must close next is always the one that was opened most recently — validity is a question about the latest opener, never about the whole string at once.
2. A stack is exactly the structure that remembers openers in that order. Push every opening bracket, and whenever a closing bracket arrives, it must match the opener waiting on top of the stack — a small map from closers to their openers makes that check one line.
3. Push every opening bracket onto a stack, and whenever a closing bracket arrives, check that it matches the opener waiting on top, using a small map from closers to openers.

This is the stack archetype, and if you learn only one stack problem by heart, it should be this one.
[Solve on LeetCode](https://leetcode.com/problems/valid-parentheses/)

#### #155 Min Stack
Easy · 10 XP
You are asked to design a stack that supports the usual push, pop and top operations, and one more besides: retrieving the smallest element currently in the stack — and every operation, including that retrieval, must run in constant time.

**Example 1**

```text
Input: ["MinStack", "push", "push", "push", "getMin", "pop", "top", "getMin"]
[[], [-2], [0], [-3], [], [], [], []]
Output: [null, null, null, null, -3, null, 0, -2]
```

**Nudges**
1. The minimum of the whole stack only ever changes at the moment of a push or a pop, so the question is what extra information each element could carry with it as it enters.
2. Store pairs on the stack: each pair holds the value together with the smallest value seen anywhere up to and including that point. The top pair then answers getMin in one glance, and popping simply uncovers the previous pair's remembered minimum.
3. Store pairs on the stack, where each pair holds the value together with the smallest value seen up to that point, so the minimum is always readable from the top pair.

Design etiquette starts here, because this problem teaches you to carry auxiliary information alongside your data instead of recomputing it every time.
[Solve on LeetCode](https://leetcode.com/problems/min-stack/)

#### #21 Merge Two Sorted Lists
Easy · 10 XP
You are given the heads of two sorted linked lists, and you must splice them into one single sorted list, reusing their nodes, and return the head of the merged list.

**Example 1**

```text
Input: list1 = [1,2,4], list2 = [1,3,4]
Output: [1,1,2,3,4,4]
```

**Example 2**

```text
Input: list1 = [], list2 = []
Output: []
```

**Example 3**

```text
Input: list1 = [], list2 = [0]
Output: [0]
```

**Nudges**
1. The head of the merged list is a special case that will annoy you exactly once — unless you give yourself a dummy node to stand in front of it and hold the result while you work.
2. Walk both lists at once behind that dummy head. At every step, attach whichever current node is smaller to the tail of your result and advance that list, and when one list runs out, attach whatever remains of the other.
3. Create a dummy node to hold the result, then walk both lists at once, always attaching the smaller head and advancing that list, until one of them runs out.

This is the dummy head's first appearance, and the calm it brings to linked-list code is something you will feel immediately.
[Solve on LeetCode](https://leetcode.com/problems/merge-two-sorted-lists/)

#### #141 Linked List Cycle
Easy · 10 XP
You are given the head of a linked list, and you must decide whether the list contains a cycle — whether some node can be reached again by endlessly following next pointers — returning true if it does and false if the list simply ends.

**Example 1**

```text
Input: head = [3,2,0,-4], pos = 1
Output: true
```

**Example 2**

```text
Input: head = [1,2], pos = 0
Output: true
```

**Example 3**

```text
Input: head = [1], pos = -1
Output: false
```

**Nudges**
1. You could remember every node you visit, but there is a way to detect the loop using nothing but two pointers and the shape of the race between them.
2. Move one pointer a single step at a time and another two steps at a time. On a straight list the fast pointer simply reaches the end; on a cyclic list it laps the slow one, and the moment they land on the same node you have your proof.
3. Move one pointer a single step at a time and another pointer two steps at a time, because if a cycle exists, they are guaranteed to meet inside it.

Floyd's tortoise and hare is one of the great party tricks of algorithms, and this problem is its home.
[Solve on LeetCode](https://leetcode.com/problems/linked-list-cycle/)

#### #24 Swap Nodes in Pairs
Medium · 20 XP
You are given the head of a linked list, and you must swap every two adjacent nodes — the first with the second, the third with the fourth, and so on — changing the nodes' links rather than their values, and return the new head. A final unpaired node stays where it is.

**Example 1**

```text
Input: head = [1,2,3,4]
Output: [2,1,4,3]
```

**Example 2**

```text
Input: head = []
Output: []
```

**Example 3**

```text
Input: head = [1]
Output: [1]
```

**Nudges**
1. Each swap is the same small rotation of three pointers, and it is far easier to perform standing behind the pair than standing on it — which is what a dummy head in front of the list gives you.
2. Before you rewire anything, save the node that comes after the pair, because it is the one thing the rewiring can lose. Then point the predecessor at the second node, the second back at the first, and the first forward at the saved node, and step forward to repeat.
3. Stand behind a dummy head and repeatedly perform the same three-pointer rotation on the next pair of nodes, saving the node after the pair before you rewire anything.

Swapping pairs is pointer judo in miniature, and it teaches your hands the rotation that bigger list problems will demand.
[Solve on LeetCode](https://leetcode.com/problems/swap-nodes-in-pairs/)

#### #142 Linked List Cycle II
Medium · 20 XP
You are given the head of a linked list that may contain a cycle, and this time detecting the cycle is not enough: you must return the exact node where the cycle begins, or report that there is no cycle at all.

**Example 1**

```text
Input: head = [3,2,0,-4], pos = 1
Output: the node with value 2
```

**Example 2**

```text
Input: head = [1,2], pos = 0
Output: the node with value 1
```

**Example 3**

```text
Input: head = [1], pos = -1
Output: no cycle
```

**Nudges**
1. Begin with the tortoise and the hare, because their meeting point inside the cycle is not the answer — but it is closer to the answer than it looks, thanks to a small piece of arithmetic about the distances involved.
2. Once the pointers meet, reset one of them to the head of the list and walk both forward a single step at a time. The geometry of the cycle guarantees they meet again at exactly one place: the node where the cycle begins.
3. After the two pointers meet inside the cycle, reset one of them to the head and walk both a single step at a time, because they will meet again precisely at the cycle's entry node.

This sequel asks the question everyone forgets to ask, which is not whether a cycle exists but exactly where it begins.
[Solve on LeetCode](https://leetcode.com/problems/linked-list-cycle-ii/)

#### #150 Evaluate Reverse Polish Notation
Medium · 20 XP
You are given a list of tokens that form an arithmetic expression written in Reverse Polish Notation — numbers, and the operators +, −, * and /, each operator standing after the two values it works on — and you must evaluate the expression and return its result. Division rounds toward zero.

**Example 1**

```text
Input: tokens = ["2","1","+","3","*"]
Output: 9
```

**Example 2**

```text
Input: tokens = ["4","13","5","/","+"]
Output: 6
```

**Example 3**

```text
Input: tokens = ["10","6","9","3","+","-11","*","/","*","17","+","5","+"]
Output: 22
```

**Nudges**
1. In this notation an operator always applies to the two most recent values that are still waiting, which means the expression carries its own order of operations and never needs parentheses.
2. Keep those waiting values on a stack. Push numbers as you meet them, and whenever an operator arrives, pop the two most recent values, apply the operator — minding which one was on top, because subtraction and division care about order — and push the result back.
3. Push numbers onto a stack as you meet them, and whenever an operator arrives, pop the two most recent numbers, apply the operator in the correct order, and push the result back.

A small stack machine is hiding inside this problem, and building one teaches you to respect operand order in a way that transfers to every evaluation problem afterwards.
[Solve on LeetCode](https://leetcode.com/problems/evaluate-reverse-polish-notation/)

#### #328 Odd Even Linked List
Medium · 20 XP
You are given the head of a linked list, and you must reorder it so that every node originally at an odd position comes first, in order, followed by every node originally at an even position, in order — rearranging the links inside the list itself.

**Example 1**

```text
Input: head = [1,2,3,4,5]
Output: [1,3,5,2,4]
```

**Example 2**

```text
Input: head = [2,1,3,5,6,4,7]
Output: [2,3,6,7,1,5,4]
```

**Nudges**
1. Trying to reorder one chain in place invites exactly the lost-node accidents this forest is famous for, so consider building the answer as two separate chains first and joining them at the end.
2. Grow one chain from the nodes at odd positions and another from the nodes at even positions, each with its own head and tail, walking the original list once. When the walk ends, attach the even chain to the tail of the odd one.
3. Weave two separate chains, one collecting the nodes at odd positions and one collecting the nodes at even positions, and then attach the even chain to the end of the odd one.

Growing two chains in parallel and stitching them together is a pattern that returns in harder list problems, so it is worth meeting in this friendly form first.
[Solve on LeetCode](https://leetcode.com/problems/odd-even-linked-list/)

#### #1171 Remove Zero Sum Consecutive Nodes
Medium · 20 XP
You are given the head of a linked list, and you must repeatedly remove every consecutive run of nodes whose values sum to zero, until no such run remains anywhere in the list, and return what is left.

**Example 1**

```text
Input: head = [1,2,-3,3,1]
Output: [3,1]
```

**Example 2**

```text
Input: head = [1,2,3,-3,4]
Output: [1,2,4]
```

**Example 3**

```text
Input: head = [1,2,3,-3,-2]
Output: [1]
```

**Nudges**
1. A run of nodes sums to zero exactly when the running total before the run and the running total after it are the same number — so this is a question about repeated prefix sums, wearing a linked list as a costume.
2. Walk the list accumulating a prefix sum, and record in a hash map the last node at which each prefix sum occurs. A second walk can then cut out everything between any two nodes that share a prefix sum, because everything between them sums to nothing.
3. Walk the list while accumulating a running prefix sum, and whenever a prefix sum repeats, use a hash map to find the earlier node carrying that same sum and cut out everything between the two.

Two topics fuse in this problem, because the prefix-sum idea from arrays turns out to work beautifully on a linked list.
[Solve on LeetCode](https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/)

#### #739 Daily Temperatures
Medium · 20 XP
You are given a list of daily temperatures, and for each day you must say how many days you would have to wait until a warmer temperature arrives — or zero, if no warmer day ever comes for that day.

**Example 1**

```text
Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]
```

**Example 2**

```text
Input: temperatures = [30,40,50,60]
Output: [1,1,1,0]
```

**Example 3**

```text
Input: temperatures = [30,60,90]
Output: [1,1,0]
```

**Nudges**
1. Most days cannot be answered when you first meet them — their answer depends on a day that has not happened yet — so the real question is how to keep the unanswered days organised while you wait.
2. Keep a stack of the indexes of days still waiting for a warmer one, in decreasing temperature order. Each new day resolves every waiting day colder than it, one after another, and the distance between their indexes is the answer each was waiting for.
3. Walk the temperatures while keeping a stack of indexes whose days are still waiting for a warmer one, and resolve each waiting index the moment a warmer temperature finally arrives.

The monotonic stack is the pattern behind half of all stack Mediums, and this is the problem that teaches it most clearly.
[Solve on LeetCode](https://leetcode.com/problems/daily-temperatures/)

**Where to go next:** The Branching Forest

## 5. The Branching Forest
Level 4 · Trees & BST
This is recursion country, and it frightens people far more than it should. Here is the secret that makes the whole forest manageable: every tree problem is really one question, which is what you need to ask your children before you can answer for yourself. Once you can phrase a problem that way, the code tends to write itself, and the forest turns from a maze into a place you can navigate. You will master the depth-first shapes on this stop, and breadth-first search will arrive naturally when level-order problems ask you to visit the forest one storey at a time. Take the recursion slowly at first, because the calm you build here is what the graph country ahead will quietly depend on.
Recursion country, where every problem is one question — what do you need to ask your children before you can answer for yourself?
The Branching Forest is mapped. Depth-first shapes, level-order walks, ancestors bubbling up from the leaves — the recursion is calm in your hands now, and the graph country ahead is built on exactly this calm.

### Trusting recursion without a floor
**XP:** 0
Here is where almost everyone trips. Python stops recursion at a depth of about a thousand by default, and a badly skewed tree can walk straight into that ceiling, so it is worth knowing that an iterative version with an explicit stack always exists. Whatever style you choose, write your base case first, every time, because checking `if not node` before you touch `node.left` is what keeps a null child from ending your solution and your interview at the same moment. One more warning belongs here even though its home is the next stop: the shared-row grid bug from Python Village returns when grids arrive, so keep that lesson warm.

#### Give the missing child an answer
Start with the empty-tree case. If an empty tree contributes zero nodes, the same rule works for a leaf and for a branch. Read the recursive call for the right child when that child is missing, then count what the left child returns.

**Count a small tree**

```python
def count(node):
    if node is None:
        return 0
    value, left, right = node
    return 1 + count(left) + count(right)

root = ("A", ("B", None, None), None)
print(count(root))
```

Output:
```text
2
```

#### Keep your own stack on a deep tree
A skewed tree can grow as deep as it has nodes. Put the unfinished work on an explicit stack when the depth can exceed Python’s recursion limit. Push the right child first when you want the left child to be processed first.

**Visit left before right**

```python
left = ("B", None, None)
right = ("C", None, None)
root = ("A", left, right)
pending = [root]
visited = []
while pending:
    node = pending.pop()
    if node is None:
        continue
    value, left, right = node
    visited.append(value)
    pending.extend([right, left])
print(visited)
```

Output:
```text
['A', 'B', 'C']
```

Say what an empty child contributes before writing the recursive call. Keep an explicit stack handy when the tree can get deep.

### Side quest: Binary Tree Right Side View
**XP:** 20
This Medium problem asks you to stand at the right side of a binary tree and report what you can see, which turns out to be a level-order traversal with a small twist at the end of each level. Reports from Google and Microsoft loops mentioned it constantly through 2025, and you can open it on LeetCode here: <a href="https://leetcode.com/problems/binary-tree-right-side-view/" target="_blank" rel="noopener">Binary Tree Right Side View on LeetCode</a>.

#### Finish one level before starting the next
Lay out a tree one level at a time and read each level from left to right. A missing child leaves other nodes at its depth visible, so a node in the left subtree can appear in the right-side view. Try identifying the visible values from this drawing written as lists.

**Read a tree by levels**

```python
levels = [["A"], ["B", "C"], ["D"]]
visible = []
for level in levels:
    visible.append(level[-1])
print(visible)
```

Output:
```text
['A', 'C', 'D']
```

Keep the boundary between depths clear. A tree’s rightmost child and the rightmost node at a depth can be different nodes.

### Problems

#### #226 Invert Binary Tree
Easy · 10 XP
You are given the root of a binary tree, and you must invert the tree — every node's left and right children swapped, all the way down — and return the root of the inverted tree.

**Example 1**

```text
Input: root = [4,2,7,1,3,6,9]
Output: [4,7,2,9,6,3,1]
```

**Example 2**

```text
Input: root = [2,1,3]
Output: [2,3,1]
```

**Example 3**

```text
Input: root = []
Output: []
```

**Nudges**
1. Stand on any single node and ask what inverting means for that node alone, ignoring the rest of the tree completely.
2. For one node it means only this: swap its two children. Then let each child perform exactly the same swap on itself — the recursion carries the idea down the whole tree, and a missing child simply swaps with nothing.
3. Swap the left and right children of the node you are standing on, and then ask each child to do exactly the same thing to itself.

Inverting a tree is three lines of code, and its real purpose here is to prove to you that recursion can be a calm experience.
[Solve on LeetCode](https://leetcode.com/problems/invert-binary-tree/)

#### #108 Convert Sorted Array to BST
Easy · 10 XP
You are given a list of integers sorted in strictly increasing order, and you must build a height-balanced binary search tree from it — a tree where the depths of any node's two subtrees never differ by more than one — and return its root.

**Example 1**

```text
Input: nums = [-10,-3,0,5,9]
Output: [0,-3,9,-10,null,5]
```

**Example 2**

```text
Input: nums = [1,3]
Output: [3,1]
```

**Nudges**
1. A balanced tree is one whose root sits in the middle of everything it governs, so the whole question is which element of the sorted list deserves to be the root.
2. Take the midpoint of the sorted slice as the root, and then build the left subtree from everything before it and the right subtree from everything after it, the same way, recursively — the halving is what guarantees the balance.
3. Take the midpoint of the sorted slice as the root, and then build the left subtree from everything before it and the right subtree from everything after it.

This problem smuggles binary search thinking into the forest, because building a balanced tree from a sorted array is halving, all the way down.
[Solve on LeetCode](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/)

#### #572 Subtree of Another Tree
Easy · 10 XP
You are given the roots of two binary trees, and you must decide whether the second tree appears inside the first — whether some node of the first tree roots a subtree identical in structure and values to the whole second tree.

**Example 1**

```text
Input: root = [3,4,5,1,2], subRoot = [4,1,2]
Output: true
```

**Example 2**

```text
Input: root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]
Output: false
```

**Nudges**
1. The question divides into two smaller ones: how to test whether two trees are identical, node for node, and how to offer that test at every node of the larger tree.
2. Write the identity test first — two empty trees are identical, one empty tree never matches a full one, and otherwise the roots must agree and both pairs of children must match. Then walk the larger tree, running that test at every node you visit.
3. At each node of the larger tree, ask whether the subtree rooted there is identical to the target tree, and let a helper answer that identity question node by node.

Subtree questions teach you to run the same check at every node without losing your place, which is a core skill in this forest.
[Solve on LeetCode](https://leetcode.com/problems/subtree-of-another-tree/)

#### #617 Merge Two Binary Trees
Easy · 10 XP
You are given the roots of two binary trees, and you must merge them into one: where both trees have a node at the same position, the merged node holds the sum of their values; where only one tree has a node, that whole branch is carried over as it is.

**Example 1**

```text
Input: root1 = [1,3,2,5], root2 = [2,1,3,null,4,null,7]
Output: [3,4,5,5,4,null,7]
```

**Example 2**

```text
Input: root1 = [1], root2 = [1,2]
Output: [2,2]
```

**Nudges**
1. Walk the two trees in lockstep, always standing on a matching pair of positions, and let the three possible situations — both present, only one present, neither present — each dictate one simple action.
2. Where both nodes exist, add their values into one node and merge their children pairwise beneath it. Where only one exists, attach that whole branch exactly as it stands, and where neither exists, there is nothing to build.
3. Where both trees have a node, add their values into one, and where only one tree has a node, attach that whole branch exactly as it is.

Merging two trees teaches parallel traversal, where two structures are walked in lockstep and combined as you go.
[Solve on LeetCode](https://leetcode.com/problems/merge-two-binary-trees/)

#### #589 N-ary Tree Preorder Traversal
Easy · 10 XP
You are given the root of an N-ary tree — a tree where each node can hold any number of children, kept in a list — and you must return the values of its nodes in preorder: each node visited before its children, and the children visited in their given order.

**Example 1**

```text
Input: root = [1,null,3,2,4,null,5,6]
Output: [1,3,5,6,2,4]
```

**Example 2**

```text
Input: root = [1,null,2,3,4,5,null,null,6,7,null,8,null,9,10,null,null,11,null,12,null,13,null,null,14]
Output: [1,2,3,6,7,11,14,4,8,12,5,9,13,10]
```

**Nudges**
1. Preorder makes one promise: a node is always reported before anything beneath it. That promise does not care how many children a node has — only the order in which you honour it.
2. Visit the node first and record its value, then walk each of its children in order, applying exactly the same routine to each one. The shape of the recursion is unchanged from the binary case; only the loop over children is new.
3. Visit the node first, and then walk each of its children in order with the same preorder routine, because the shape of the recursion does not care how wide the tree grows.

This traversal keeps your depth-first rhythm honest when a node can have many children instead of only two.
[Solve on LeetCode](https://leetcode.com/problems/n-ary-tree-preorder-traversal/)

#### #669 Trim a BST
Easy · 10 XP
You are given the root of a binary search tree and a range from low to high, and you must trim the tree so that every remaining value lies inside that range, keeping the tree's relative structure intact, and return the root of the trimmed tree.

**Example 1**

```text
Input: root = [1,0,2], low = 1, high = 2
Output: [1,null,2]
```

**Example 2**

```text
Input: root = [3,0,4,null,2,null,null,1], low = 1, high = 3
Output: [3,2,null,1]
```

**Nudges**
1. The search-tree property is a pruning tool: if a node's value falls outside the range, you can know, without looking, which of its subtrees could still contain values that belong.
2. If a node is smaller than the range, then it and its entire left subtree are out, and the answer continues on its right. If it is larger, mirror the logic. A node inside the range stays, with both of its children trimmed beneath it.
3. If a node's value falls below the allowed range, discard it together with its left subtree and continue on the right, and mirror that logic when the value climbs too high.

This problem teaches the most valuable tree habit of all, which is letting the search-tree property prune away whole subtrees that you never need to visit.
[Solve on LeetCode](https://leetcode.com/problems/trim-a-binary-search-tree/)

#### #94 Binary Tree Inorder Traversal
Medium · 20 XP
You are given the root of a binary tree, and you must return the values of its nodes in inorder — for every node, its entire left subtree first, then the node itself, then its entire right subtree.

**Example 1**

```text
Input: root = [1,null,2,3]
Output: [1,3,2]
```

**Example 2**

```text
Input: root = []
Output: []
```

**Example 3**

```text
Input: root = [1]
Output: [1]
```

**Nudges**
1. Inorder is a rhythm before it is a result: descend left as far as you can, surface, step right, and repeat — and the recursive statement of that rhythm is only three lines long.
2. Learn it both ways, because interviewers ask for both. Recursively, visit the left subtree, then the node, then the right. Iteratively, simulate the same journey with an explicit stack: push your way down the left edge, pop and record, then turn into the popped node's right child and descend again.
3. For the recursive version, visit the left subtree, then the node, then the right subtree, and for the iterative version, simulate that same journey with an explicit stack.

Interviewers will ask for this traversal twice, once recursively and once iteratively, and this is where you prepare both answers.
[Solve on LeetCode](https://leetcode.com/problems/binary-tree-inorder-traversal/)

#### #102 Binary Tree Level Order Traversal
Medium · 20 XP
You are given the root of a binary tree, and you must return its level-order traversal: the values of its nodes grouped level by level, from the top of the tree downward, each level listed from left to right as its own list.

**Example 1**

```text
Input: root = [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]
```

**Example 2**

```text
Input: root = [1]
Output: [[1]]
```

**Example 3**

```text
Input: root = []
Output: []
```

**Nudges**
1. Levels are a queue's natural shape: parents are processed before their children, and children arrive in exactly the order their parents were met.
2. Use a deque as your queue. The one discipline that makes levels clean is to note, before processing each level, exactly how many nodes are currently queued — that count is one whole level, and processing precisely that many keeps the levels from bleeding into each other.
3. Use a deque as your queue, and before processing each level, note how many nodes are currently queued, because that snapshot is exactly one level of the tree.

Level-order traversal is breadth-first search in its most useful form, and half of the tree problems after this one are built on top of it.
[Solve on LeetCode](https://leetcode.com/problems/binary-tree-level-order-traversal/)

#### #106 Construct Binary Tree from Inorder and Postorder
Medium · 20 XP
You are given two lists of values — the inorder traversal and the postorder traversal of the same binary tree — and you must rebuild the tree they came from and return its root.

**Example 1**

```text
Input: inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]
Output: [3,9,20,null,null,15,7]
```

**Example 2**

```text
Input: inorder = [-1], postorder = [-1]
Output: [-1]
```

**Nudges**
1. Each traversal tells you something the other cannot: one of them always names the root directly, and the other tells you exactly which values belong to the root's left and which to its right.
2. Postorder visits the root last, so the final value of the postorder list is your root. Find that value's position in the inorder list — a prebuilt index map makes the finding instant — and that position splits both lists into a left problem and a right problem, which you solve the same way.
3. Take the last value of the postorder sequence as the root, find that value's position in the inorder sequence using an index map, and let that position split the problem into left and right subtrees.

Rebuilding a tree from its traversals sounds like a parlour trick until you realise it is just one root decision repeated recursively.
[Solve on LeetCode](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/)

#### #117 Populating Next Right Pointers II
Medium · 20 XP
You are given a binary tree of any shape, and you must connect each node's next pointer to the node immediately on its right at the same level, or to nothing if it is the last node of its level.

**Example 1**

```text
Input: root = [1,2,3,4,5,null,7]
Output: [1,#,2,3,#,4,5,7,#]
```

**Example 2**

```text
Input: root = []
Output: []
```

**Nudges**
1. Solve it the honest way first: a level-order walk already visits each level as a group, and a group of nodes in order is all the information linking them requires.
2. During a breadth-first pass, connect each node to the next node in its level group and the last one to nothing. Once that is solid, the celebrated constant-space version exists too: it walks the level you have already linked while stitching the level below it.
3. Solve it first with a breadth-first pass that connects each node to the next one on its level, and then chase the constant-space version once the simple one is solid.

Linking each level of a tree from left to right teaches you to think of levels as physical things, which pays off across the graph country as well.
[Solve on LeetCode](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/)

#### #236 Lowest Common Ancestor of a Binary Tree
Medium · 20 XP
You are given the root of a binary tree and two nodes within it, and you must find their lowest common ancestor: the deepest node in the tree that has both of them as descendants, where a node counts as a descendant of itself.

**Example 1**

```text
Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
Output: 3
```

**Example 2**

```text
Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
Output: 5
```

**Nudges**
1. Send the question down both subtrees and let the answers bubble back up: each node only needs to know whether its left side found something and whether its right side did.
2. Return whatever each subtree finds upward — a target node itself when it is met, or nothing when it is not. The first node that receives a find from both of its sides is the ancestor you are looking for, and a node that is itself one of the targets reports itself.
3. Return whatever you find upward from each subtree, and the first node that receives a find from both of its sides is the ancestor you are looking for.

The lowest common ancestor is a favourite because its solution is a beautiful example of information bubbling up from the leaves.
[Solve on LeetCode](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/)

#### #230 Kth Smallest Element in a BST
Medium · 20 XP
You are given the root of a binary search tree and a number k, and you must return the kth smallest value among all the values in the tree, counting from one.

**Example 1**

```text
Input: root = [3,1,4,null,2], k = 1
Output: 1
```

**Example 2**

```text
Input: root = [5,3,6,2,4,null,null,1], k = 3
Output: 3
```

**Nudges**
1. A search tree hides a sorted list inside itself, and one particular traversal reads that list out in order, one value at a time.
2. Walk the tree inorder — left, node, right — counting the nodes as you visit them. The moment your counter reaches k, the node you are standing on holds your answer, and the walk can stop.
3. Walk the tree inorder while counting the nodes you visit, and stop the moment your counter reaches k, because the node you are standing on is your answer.

This problem rewards a single lovely observation, which is that an inorder walk through a search tree visits its values in sorted order.
[Solve on LeetCode](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)

**Where to go next:** The Flooded Isles

## 6. The Flooded Isles
Level 5 · Graphs & Grids
Here is the idea that unlocks this whole coastline: a grid is only a graph wearing a costume. Every cell is a node, every neighbour is an edge, and the depth-first and breadth-first searches you learned in the forest work here exactly as they did among the trees, with a visited set standing guard so you never explore the same ground twice. Once that clicks, this stop opens up all at once, and islands, course schedules, minesweepers, and ocean flows all turn out to be cousins. This is also the stop where your earlier lessons come to collect their debts, because the grid traps from Python Village and the recursion habits from the forest both matter here at the same time.
A rocky coast where a grid turns out to be a graph in costume, and the searches you learned among the trees work here exactly as they did there.
The Flooded Isles are crossed. Islands, course schedules, minesweepers and ocean flows all turned out to be cousins, and you can see the family resemblance now — that recognition is the real prize of this coast.

### Visiting the same ground twice
**XP:** 0
Here is where almost everyone trips. Mark a cell as visited at the moment you push it onto your stack or queue, and not when you pop it off, because waiting until the pop lets the same cell be enqueued again and again until your solution drowns in duplicates and times out. Keep your bounds checking in one small helper built on `0 <= r < R and 0 <= c < C`, and keep a directions array of `[(1,0),(-1,0),(0,1),(0,-1)]` beside it, so that every flood fill you write on this coast has the same reliable skeleton. Finally, know that marking visited by mutating the grid itself saves memory but destroys your input, so say that trade-off out loud in the interview and be ready to offer the visited-set version, because naming the trade-off is often the point of the question.

#### Mark a neighbor as soon as you schedule it
Two neighboring cells can discover the same third cell. Mark each cell at the moment you put it on the stack, so the second discovery finds it already accounted for. This example keeps the marks in a separate set so the grid can be used again.

**Visit the open cells**

```python
grid = [[1, 1], [1, 1]]
steps = [(1, 0), (-1, 0), (0, 1), (0, -1)]
seen = {(0, 0)}
pending = [(0, 0)]
while pending:
    row, col = pending.pop()
    for dr, dc in steps:
        r, c = row + dr, col + dc
        cell = (r, c)
        inside = 0 <= r < 2 and 0 <= c < 2
        open_cell = inside and grid[r][c]
        if open_cell and cell not in seen:
            seen.add(cell)
            pending.append(cell)
print(sorted(seen))
```

Output:
```text
[(0, 0), (0, 1), (1, 0), (1, 1)]
```

A visited mark means the work is already scheduled. Put the mark where the work enters the stack or queue.

### Problems

#### #200 Number of Islands
Medium · 20 XP
You are given a grid of ones and zeros, where one is land and zero is water, and you must count the islands: groups of land cells connected horizontally or vertically, with water — or the edge of the grid — on every other side.

**Example 1**

```text
Input: grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]
Output: 1
```

**Example 2**

```text
Input: grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]
Output: 3
```

**Nudges**
1. You never need to understand an island's whole shape in advance — you only need a way to make sure that once you have found a piece of land, you account for its entire island exactly once.
2. Whenever you find a land cell, launch a flood from it — a depth-first search that walks every connected land cell and sinks it, marking it visited, so it can never be counted again. Each launch you are forced to make is exactly one island.
3. Whenever you find a piece of land, launch a depth-first flood from it that sinks every connected cell, and count one island each time you have to launch.

This is the grid problem, the one every other flood fill is measured against, and clearing it changes how the whole coastline feels.
[Solve on LeetCode](https://leetcode.com/problems/number-of-islands/)

#### #207 Course Schedule
Medium · 20 XP
You are given a number of courses and a list of prerequisite pairs, where each pair says one course must be completed before another. You must decide whether it is possible to finish all the courses, or whether the requirements chase each other in a circle.

**Example 1**

```text
Input: numCourses = 2, prerequisites = [[1,0]]
Output: true
```

**Example 2**

```text
Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
Output: false
```

**Nudges**
1. Draw the requirements as arrows between courses and the question becomes purely about the drawing: is there a circle in it, because a circle is the only thing that can make a schedule impossible.
2. Two honest tools both work: peel the graph course by course, always removing one with no outstanding prerequisites, or hunt for a cycle directly with a depth-first search that marks courses as visiting, visited, or untouched — meeting a visiting course is meeting a cycle.
3. Model the prerequisites as a directed graph and either topologically sort it or hunt for a cycle with three-state depth-first marking, because a cycle is the only thing that can make the schedule impossible.

Course scheduling is your graph literacy certificate, because it asks the most fundamental graph question there is, which is whether the thing contains a cycle.
[Solve on LeetCode](https://leetcode.com/problems/course-schedule/)

#### #417 Pacific Atlantic Water Flow
Medium · 20 XP
You are given a grid of heights forming an island, with the Pacific Ocean touching its top and left edges and the Atlantic touching its bottom and right edges. Water flows from a cell to any neighbouring cell of equal or lower height, and you must return every cell whose water can reach both oceans.

**Example 1**

```text
Input: heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]
Output: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]
```

**Example 2**

```text
Input: heights = [[1]]
Output: [[0,0]]
```

**Nudges**
1. Searching outward from every cell toward both oceans repeats enormous amounts of work, so try standing the problem on its head: start where the answers live instead of where the question points.
2. Run a search backwards from the Pacific's edges and another from the Atlantic's, each one marking every cell it can reach by flowing uphill — from an edge cell to neighbours of equal or greater height. The cells both searches reached are exactly your answer.
3. Run depth-first searches backwards from the Pacific edges and from the Atlantic edges, marking every cell each ocean can reach by flowing uphill, and the answer is the set of cells that both searches reached.

This problem teaches the reverse-search instinct, which is to start from where the answer lives instead of from where the question points.
[Solve on LeetCode](https://leetcode.com/problems/pacific-atlantic-water-flow/)

#### #529 Minesweeper
Medium · 20 XP
You are given a Minesweeper board mid-game, and the coordinates of the next click. You must reveal the board as the game would: a clicked mine ends the game, a cell beside mines shows their count, and a cell beside none opens up and spreads to its neighbours, following the game's usual rules.

**Example 1**

```text
Input: board = [["E","E","E","E","E"],["E","E","M","E","E"],["E","E","E","E","E"],["E","E","E","E","E"]], click = [3,0]
Output: [["B","1","E","1","B"],["B","1","M","1","B"],["B","1","1","1","B"],["B","B","B","B","B"]]
```

**Example 2**

```text
Input: board = [["E","E","E","E","E"],["E","E","M","E","E"],["E","E","E","E","E"],["E","E","E","E","E"]], click = [1,2]
Output: [["B","1","E","1","B"],["B","1","X","1","B"],["B","1","1","1","B"],["B","B","B","B","B"]]
```

**Nudges**
1. The search itself is the easy part — a flood across the board — and the discipline is in the bookkeeping: every opened cell needs the count of mines around it before you can know whether the flood spreads through it or stops at it.
2. Flood outward with breadth-first search from the clicked cell. For each cell you open, count the mines among its eight neighbours; a count above zero turns the cell into that number and stops the flood there, while a count of zero blanks the cell and lets the flood continue.
3. Flood outward with breadth-first search from the clicked cell, counting the mines around each cell you open and only expanding through cells whose count is zero.

Minesweeper is a discipline test, because the search itself is easy and the neighbour bookkeeping is where people slip.
[Solve on LeetCode](https://leetcode.com/problems/minesweeper/)

#### #208 Implement Trie (Prefix Tree)
Medium · 20 XP
You are asked to design a trie — a prefix tree — a structure that can insert a word, search for a complete word, and say whether any stored word begins with a given prefix.

**Example 1**

```text
Input: ["Trie", "insert", "search", "search", "startsWith", "insert", "search"]
[[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]
Output: [null, null, true, false, true, null, true]
```

**Nudges**
1. A hash set of whole words can answer 'is this exact word stored?' but it cannot answer the prefix question, because prefixes are not words — the structure has to store words in a way that shares their beginnings.
2. Let each node be a dictionary of children keyed by a single character, together with a marker recording whether a complete word ends at that node. Inserting, searching and prefix-checking all become the same walk: one character at a time, from the root downward.
3. Let each node be a dictionary of children keyed by character, with a marker that records when a complete word ends at that node, and walk or build one character at a time.

The trie is the data structure that ends prefix problems, and building one teaches you how a tree of characters can answer questions that a hash set cannot.
[Solve on LeetCode](https://leetcode.com/problems/implement-trie-prefix-tree/)

#### #139 Word Break
Medium · 20 XP
You are given a string and a dictionary of words, and you must decide whether the string can be cut into a sequence of one or more dictionary words, using every character exactly once and reusing dictionary words as often as you like.

**Example 1**

```text
Input: s = "leetcode", wordDict = ["leet","code"]
Output: true
```

**Example 2**

```text
Input: s = "applepenapple", wordDict = ["apple","pen"]
Output: true
```

**Example 3**

```text
Input: s = "catsandog", wordDict = ["cats","dog","sand","and","cat"]
Output: false
```

**Nudges**
1. Ask the question position by position: for each place the string could be cut, is everything before that cut segmentable, and does a dictionary word end exactly at the cut?
2. Keep a table where each position records whether the prefix ending there can be segmented. Answer each position by looking back: the prefix works if some earlier position works and the stretch between the two is a word in the dictionary — which is why the dictionary belongs in a set.
3. Ask, for every position in the string, whether the prefix ending there can be segmented, and answer each position by checking every dictionary word that could end exactly there.

Word Break pairs beautifully with the trie you just built, and it is one of the cleanest introductions to dynamic programming over positions.
[Solve on LeetCode](https://leetcode.com/problems/word-break/)

**Where to go next:** Heap Highlands

## 7. Heap Highlands
Level 6 · Heaps, Intervals & Greedy
This is top-K country. Whenever a problem asks you for the largest few, the most frequent few, or the closest few, it is asking the same question in a different costume, and the heap is the tool that answers it without the waste of sorting everything you own. Alongside the heaps, this stop teaches you the interval sweep, which is nothing more frightening than sorting meetings by when they start and then walking through them once, merging as you go. These patterns are beloved by interviewers because they separate people who recognise shapes from people who memorise solutions. By the end of this stop, the phrase "K largest" should make your hand reach for a heap before your brain has finished reading the question.
Top-K country, where only the top of the heap ever shows above the grass, and the interval sweep walks a day of meetings in a single pass.
The Highlands are behind you. The phrase K largest now makes your hand reach for a heap before your brain finishes reading the question — which is precisely the reflex this stop existed to build.

### Asking Python for a max-heap it does not have
**XP:** 0
Here is where almost everyone trips. The `heapq` module gives you a min-heap and nothing else, so the standard way to get max-heap behaviour is to push negative values and negate them again on the way out. Tuples in a heap compare element by element, which means a pair like `(freq, word)` hands you tie-breaking almost for free — although it will crash if two first elements tie and the second elements cannot be compared, which is why experienced hands add a counter as a final tiebreaker. When you do reach for `heapq.nlargest`, it is fine to name it in an interview, but show the manual heap at least once, because the interviewer is testing whether you understand the tool and not merely whether you can import it. And for streaming problems, keep the heap trimmed to exactly size k, because then the root of the heap is your answer at every moment.

#### Keep just enough values in the heap
Keep the three largest values you have seen by holding three candidates in a min-heap. The root is the weakest candidate, so each fourth value can compete with it. The negation trick in the introduction works on older Python releases. Python 3.14 added max-heap operations with a `_max` suffix.
- The root is the kth largest value once the heap holds k items.
- `nlargest()` returns values in descending order.

**By hand**

```python
from heapq import heappop, heappush
values = [7, 1, 9, 4, 8]
top = []
for value in values:
    heappush(top, value)
    if len(top) > 3:
        heappop(top)
print(sorted(top, reverse=True))
```

Output:
```text
[9, 8, 7]
```

**nlargest**

```python
from heapq import nlargest
values = [7, 1, 9, 4, 8]
print(nlargest(3, values))
```

Output:
```text
[9, 8, 7]
```

#### Make tie-breaking explicit
Give each task an arrival index after its priority. When priorities tie, the heap will stop comparing at the index, long before it could compare two task dictionaries.

**Break ties by arrival**

```python
from heapq import heappop, heappush
tasks = [{"name": "draft"}, {"name": "review"}]
queue = []
for index, task in enumerate(tasks):
    heappush(queue, (1, index, task))
print(heappop(queue)[2]["name"])
```

Output:
```text
draft
```

Decide what the root should represent, then give every heap entry a comparison that stays clear when priorities tie.

### Side quest: Meeting Rooms II
**XP:** 20
This Medium problem asks how many rooms a day of meetings truly needs, and it is the interval problem that 2025 and 2026 interview reports named most often for Google and Meta onsite loops. If the interval sweep from this stop felt good in your hands, this is the quest that proves it, and you can open it on LeetCode here: <a href="https://leetcode.com/problems/meeting-rooms-ii/" target="_blank" rel="noopener">Meeting Rooms II on LeetCode</a>.

#### Let one room serve back-to-back meetings
Imagine one person leaving at ten and another arriving at ten. If a meeting occupies its start time up to its end time, the same room can serve both. Use that convention to predict when the example needs two rooms.

**Walk a day of meetings**

```python
meetings = [(9, 10), (9, 11), (10, 12)]
for hour in [9, 10, 11, 12]:
    active = 0
    for start, end in meetings:
        if start <= hour < end:
            active += 1
    print(hour, active)
```

Output:
```text
9 2
10 2
11 1
12 0
```

State whether interval endpoints overlap before you count how many rooms are occupied.

### Problems

#### #703 Kth Largest Element in a Stream
Easy · 10 XP
You are asked to design a structure for a stream of numbers that never stops arriving: it is built with a number k and an initial list, it accepts new values one at a time, and after every arrival it must return the kth largest value seen so far.

**Example 1**

```text
Input: ["KthLargest", "add", "add", "add", "add", "add"]
[[3, [4, 5, 8, 2]], [3], [5], [10], [9], [4]]
Output: [null, 4, 5, 5, 8, 8]
```

**Nudges**
1. You do not need the whole stream — only its k largest values can ever matter, and among those, only the smallest is ever the answer.
2. Keep exactly those k largest values in a min-heap. Push each arrival, and whenever the heap grows past k, evict its smallest; the root of the heap is then the kth largest at every moment, readable in a glance.
3. Keep a min-heap that never holds more than k elements, pushing each new value and evicting the smallest whenever the heap grows past k, so that the root is always the kth largest.

This streaming problem teaches the size-k heap in its purest form, because the data never stops arriving and your structure has to stay small.
[Solve on LeetCode](https://leetcode.com/problems/kth-largest-element-in-a-stream/)

#### #852 Peak Index in a Mountain Array
Easy · 10 XP
You are given a list of numbers that strictly rises to a single peak and then strictly falls — a mountain — and you must return the index of that peak, the largest value in the list.

**Example 1**

```text
Input: arr = [0,1,0]
Output: 1
```

**Example 2**

```text
Input: arr = [0,2,1,0]
Output: 1
```

**Example 3**

```text
Input: arr = [0,10,5,2]
Output: 1
```

**Nudges**
1. You cannot see the whole mountain at once, but standing at any point you can always tell which way the ground is rising — and the peak is always on the rising side.
2. Binary search on that slope: compare the middle element with its right neighbour to learn which way the ground rises there, and always halve toward the rising side, until the peak is cornered between your two bounds.
3. Compare each middle element with its right neighbour to learn which way the ground is rising, and always halve toward the rising side until the peak is cornered.

This friendly problem is a bridge to the ridge ahead, because it asks you to binary search on a slope instead of inside a sorted array.
[Solve on LeetCode](https://leetcode.com/problems/peak-index-in-a-mountain-array/)

#### #56 Merge Intervals
Medium · 20 XP
You are given a collection of intervals, each a start and an end, and you must merge all the intervals that overlap, returning the smallest set of intervals that covers exactly the same ground.

**Example 1**

```text
Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]
```

**Example 2**

```text
Input: intervals = [[1,4],[4,5]]
Output: [[1,5]]
```

**Nudges**
1. Overlaps are much easier to see once the intervals are lined up in the order they begin, because after that, an interval can only ever overlap the one currently being built — never one far away.
2. Sort the intervals by their start times, then walk through them once while keeping one current interval. Extend it whenever the next interval begins before the current one ends, and close it and start a new one whenever there is a genuine gap.
3. Sort the intervals by their start times, then walk through them once while keeping one current interval that you extend whenever the next interval overlaps it.

Merging intervals is non-negotiable interview fare, and the sort-and-sweep rhythm it teaches generalises to a whole family of scheduling problems.
[Solve on LeetCode](https://leetcode.com/problems/merge-intervals/)

#### #215 Kth Largest Element in an Array
Medium · 20 XP
You are given a list of numbers and a number k, and you must return the kth largest element in the list — the element that would sit at that position if the list were sorted from largest to smallest, counting duplicates as separate places.

**Example 1**

```text
Input: nums = [3,2,1,5,6,4], k = 2
Output: 5
```

**Example 2**

```text
Input: nums = [3,2,3,1,2,4,5,5,6], k = 4
Output: 4
```

**Nudges**
1. Sorting everything answers the question but pays for information you never use — you only care about the neighbourhood of one position. Two respectable tools both avoid the full sort.
2. Either keep a min-heap holding the k largest values seen so far, so its root is the answer, or use quickselect: partition the list around a pivot, learn which side the kth position fell on, and repeat only on that side.
3. Either keep a min-heap holding the k largest values you have seen so far, or use quickselect to partition around the answer's position without fully sorting anything.

This is the top-K archetype in array form, and it gives you two respectable answers to compare, which interviewers tend to enjoy.
[Solve on LeetCode](https://leetcode.com/problems/kth-largest-element-in-an-array/)

#### #347 Top K Frequent Elements
Medium · 20 XP
You are given a list of numbers and a number k, and you must return the k most frequent elements in the list, in any order.

**Example 1**

```text
Input: nums = [1,1,1,2,2,3], k = 2
Output: [1,2]
```

**Example 2**

```text
Input: nums = [1], k = 1
Output: [1]
```

**Nudges**
1. The problem is two honest problems wearing one coat: first you must know how often everything occurs, and only then can you choose the winners.
2. Count the frequencies with a Counter first. Then select the k largest counts — either with a heap of size k keyed by frequency, or with bucket sort, placing each value into a bucket labelled by how often it occurs and reading the fullest buckets back.
3. Count the frequencies with a Counter first, and then select the winners either with a heap of size k or with bucket sort over the possible frequencies.

This problem is asked everywhere, constantly, because it chains counting and selection together inside one clean question.
[Solve on LeetCode](https://leetcode.com/problems/top-k-frequent-elements/)

#### #658 Find K Closest Elements
Medium · 20 XP
You are given a sorted list of numbers, a number k, and a target x, and you must return the k elements of the list that are closest to x, themselves in sorted order.

**Example 1**

```text
Input: arr = [1,2,3,4,5], k = 4, x = 3
Output: [1,2,3,4]
```

**Example 2**

```text
Input: arr = [1,1,2,3,4,5], k = 4, x = -1
Output: [1,1,2,3]
```

**Nudges**
1. The answer is always one unbroken window of k elements somewhere in the sorted list, so the search is not for an element at all — it is for the window's left edge.
2. Binary search for that left edge: compare the element just outside the window's left with the element just outside its right, and slide toward whichever side sits closer to the target, until the window settles where both outsiders are as far away as possible.
3. Binary search for the best left edge of a window of size k by comparing which side of the window sits closer to the target, and then slice that window out of the array.

Finding the closest elements teaches you to binary search for the position of a whole window rather than for a single value.
[Solve on LeetCode](https://leetcode.com/problems/find-k-closest-elements/)

#### #763 Partition Labels
Medium · 20 XP
You are given a string, and you must cut it into as many pieces as possible such that every letter appears in at most one piece — a letter that occurs anywhere in one piece may not occur in any other. You return the lengths of the pieces, in order.

**Example 1**

```text
Input: s = "ababcbacadefegdehijhklij"
Output: [9,7,8]
```

**Example 2**

```text
Input: s = "eccbbbbdec"
Output: [10]
```

**Nudges**
1. A piece cannot end while any letter inside it still has appearances waiting later in the string, so the whole question is decided by one fact per letter: where it appears for the very last time.
2. Record that last position for every character first. Then walk the string carrying the furthest last-occurrence of anything inside your current piece, and cut exactly when your position reaches that furthest point.
3. Record the last position where every character appears, then walk the string while extending your current part until its end reaches the furthest last occurrence of anything inside it.

This is one of the most elegant greedy problems in the catalogue, because a single map and a single pass produce a perfect partition.
[Solve on LeetCode](https://leetcode.com/problems/partition-labels/)

#### #767 Reorganize String
Medium · 20 XP
You are given a string, and you must rearrange its characters so that no two identical characters ever stand next to each other, returning any arrangement that works — or an empty string if it cannot be done.

**Example 1**

```text
Input: s = "aab"
Output: "aba"
```

**Example 2**

```text
Input: s = "aaab"
Output: ""
```

**Nudges**
1. The character you are most in danger from is always the most frequent one remaining, so it should be placed first — and then it must be kept away from itself for one turn while something else is placed.
2. Draw repeatedly from a max-heap ordered by remaining count. After placing a character, hold it aside for exactly one round before returning it to the heap, so the same letter can never land twice in a row; if the heap empties while a character is still held, no arrangement exists.
3. Repeatedly take the most frequent remaining character from a max-heap, and hold the previously used character aside for one round so that the same letter never lands twice in a row.

Reorganising a string is greedy scheduling in miniature, and it teaches the hold-one-back trick that harder scheduling problems reuse.
[Solve on LeetCode](https://leetcode.com/problems/reorganize-string/)

#### #973 K Closest Points to Origin
Medium · 20 XP
You are given a list of points on a plane and a number k, and you must return the k points closest to the origin, in any order, where distance is the ordinary straight-line distance.

**Example 1**

```text
Input: points = [[1,3],[-2,2]], k = 1
Output: [[-2,2]]
```

**Example 2**

```text
Input: points = [[3,3],[5,-1],[-2,4]], k = 2
Output: [[3,3],[-2,4]]
```

**Nudges**
1. Strip the geometry away and this is a top-K problem in a costume: every point can be reduced to a single number, and after that the machinery is one you already own.
2. That number is the squared distance — squared distances compare in exactly the same order as real ones and spare you every square root. Select the k smallest with a heap, or with quickselect, just as you would for any other top-K question.
3. Compute the squared distance of every point, since squared distances compare identically and save you the square roots, and then select the k smallest with a heap or with quickselect.

This is top-K wearing geometry clothes, and recognising the costume quickly is exactly the skill this stop exists to build.
[Solve on LeetCode](https://leetcode.com/problems/k-closest-points-to-origin/)

**Where to go next:** Precision Ridge

## 8. Precision Ridge
Level 7 · Binary Search, Sliding Window & Bits
The path narrows here, and the problems reward calm precision over speed. Binary search stops being a thing you improvise and becomes a template you trust, sliding windows turn quadratic substring problems into single honest passes, and bit manipulation rewards the people who stay unhurried while everyone else panics. None of these ideas is deep, but all of them are easy to fumble by one index or one update in the wrong order. That is why this stop exists as its own stretch of road: so that you can make those small mistakes here, in practice, where they are cheap, instead of in a room where they are expensive.
A narrow ridge where the footing is exact — one binary search template you trust, windows that shrink only while they are invalid, and bits handled calmly.
You crossed Precision Ridge without a single improvised binary search. One template, trusted every time, windows kept honest, and bits that no longer panic you — the summit is in sight from here.

### Improvising binary search
**XP:** 0
Here is where almost everyone trips. Choose one binary search template and never improvise another, because almost every infinite loop in this family is born when someone writes `lo = mid` without the `+1` that guarantees progress. A steady default is `lo, hi = 0, len(a)-1` with `mid = (lo+hi)//2`, always moving the bound past the middle you just examined. Remember also that the standard library has already solved the most common versions of this problem for you, because `bisect_left` and `bisect_right` answer first-position and last-position questions directly. In sliding windows, the discipline is similar: expand the right edge freely, shrink the left edge only while the window is invalid, and if you are maintaining counts in a map while you shrink, update the counts before you move the pointer, never after.

#### Move the boundary past what you checked
Look for the first value at least as large as the target. Keep the possible insertion positions between the two bounds. When the middle value is too small, move the lower bound past it. If the value could be the answer, hold it as the upper boundary.
- `bisect_left` gives the first insertion position in sorted data.
- `bisect_right` gives the position just after equal values.

**By hand**

```python
values = [2, 4, 4, 7]
target = 4
lo, hi = 0, len(values)
while lo < hi:
    mid = (lo + hi) // 2
    if values[mid] < target:
        lo = mid + 1
    else:
        hi = mid
print(lo)
```

Output:
```text
1
```

**bisect_left**

```python
from bisect import bisect_left
values = [2, 4, 4, 7]
print(bisect_left(values, 4))
```

Output:
```text
1
```

#### Update the window while you move it
Let the right edge bring in a value and update its count immediately. If that makes the window invalid, remove each left value from the counts before advancing the edge. Here a window is valid when it contains at most one kind of letter.

**Maintain a window of one kind**

```python
text = "abb"
counts = {}
left = 0
for right, char in enumerate(text):
    counts[char] = counts.get(char, 0) + 1
    while len(counts) > 1:
        outgoing = text[left]
        counts[outgoing] -= 1
        if counts[outgoing] == 0:
            del counts[outgoing]
        left += 1
    print(text[left:right + 1])
```

Output:
```text
a
b
bb
```

Give every boundary a precise meaning. Each change should shrink the search or update the window to match its counts.

### A bit trick that feels like a magic trick
**XP:** 0
The expression `n & (n-1)` deletes the lowest set bit from a number, so if you count how many times you can do it before the number reaches zero, you have counted its set bits, which is the beating heart of the Counting Bits problem on this stop. And when clarity matters more than cleverness, remember that `bin(n).count("1")` exists and says exactly what it does, because in an interview a clear line you can explain beats a clever line you cannot.

#### Clear the lowest one bit
Picture the binary form of thirteen as `1101`. Subtracting one changes the low end of that representation. The bitwise AND keeps only positions set in both numbers, so the lowest one disappears. Repeat until zero to count all the ones.
- `int.bit_count()` counts the ones in the binary representation of the absolute value.
- Use the clearing loop on nonnegative integers.

**By hand**

```python
n = 13
ones = 0
while n:
    n &= n - 1
    ones += 1
print(ones)
```

Output:
```text
3
```

**bit_count**

```python
n = 13
print(n.bit_count())
```

Output:
```text
3
```

Reach for `bit_count()` when you need a count. Keep the lowest-bit trick for algorithms that use the position or order of set bits.

### Problems

#### #204 Count Primes
Easy · 10 XP
You are given a number n, and you must count how many prime numbers are strictly smaller than n.

**Example 1**

```text
Input: n = 10
Output: 4
```

**Example 2**

```text
Input: n = 0
Output: 0
```

**Example 3**

```text
Input: n = 1
Output: 0
```

**Nudges**
1. Testing each number for primality one at a time repeats the same divisions endlessly, so invert the work: instead of asking which numbers are prime, cross out the ones that certainly are not.
2. Start with every number assumed prime. Take the smallest uncrossed number, declare it prime, and cross out all of its multiples; then move to the next uncrossed number. Anything still standing at the end truly is prime — that is the sieve.
3. Start with every number assumed prime, then cross out the multiples of each prime you confirm, working upward, because anything left standing at the end truly is prime.

The sieve is a small masterpiece of an idea, because it answers a question about every number by marking instead of testing.
[Solve on LeetCode](https://leetcode.com/problems/count-primes/)

#### #371 Sum of Two Integers
Easy · 10 XP
You are given two integers, and you must return their sum without using the + or − operators anywhere in your solution.

**Example 1**

```text
Input: a = 1, b = 2
Output: 3
```

**Example 2**

```text
Input: a = 2, b = 3
Output: 5
```

**Nudges**
1. Adding by hand is really two jobs done at once: combining the digits that do not interact, and carrying the ones that do. Bitwise operators can perform those two jobs separately.
2. XOR gives you the sum ignoring carries, and AND, shifted one place left, gives you exactly the carries. Repeat the pair of operations on those two results until no carry remains — and because Python's integers never overflow, mask to thirty-two bits so the process knows where the number ends.
3. Let XOR give you the sum ignoring carries and AND shifted left by one give you the carries, then repeat until no carry remains, remembering to mask to thirty-two bits because Python's integers are unbounded.

Adding without arithmetic operators sounds like a riddle, and it earns its place because it forces you to actually understand what the bits are doing.
[Solve on LeetCode](https://leetcode.com/problems/sum-of-two-integers/)

#### #33 Search in Rotated Sorted Array
Medium · 20 XP
You are given a list of distinct numbers that was sorted and then rotated at some unknown pivot — a suffix of it moved to the front — together with a target, and you must return the target's index, or minus one if it is not there. The search must take logarithmic time.

**Example 1**

```text
Input: nums = [4,5,6,7,0,1,2], target = 0
Output: 4
```

**Example 2**

```text
Input: nums = [4,5,6,7,0,1,2], target = 3
Output: -1
```

**Example 3**

```text
Input: nums = [1], target = 0
Output: -1
```

**Nudges**
1. The rotation broke the list's order, but it broke it in only one place — which means that at any moment, at least one half of the range you are searching is still perfectly sorted.
2. At every step, work out which half that is. If the target can live inside the sorted half, discard the other half; if it cannot, it must live in the broken half, so discard the sorted one. Your binary search template survives — it just asks one extra question per step.
3. At every step, work out which half of the current range is properly sorted, decide whether the target can live inside that half, and discard the other half.

Searching a rotated array is the binary search problem interviewers use to check whether your template survives a twist.
[Solve on LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array/)

#### #34 Find First and Last Position in Sorted Array
Medium · 20 XP
You are given a sorted list of numbers and a target, and you must return the starting and ending positions of the target's run in the list — or minus one twice if the target is absent. The search must take logarithmic time.

**Example 1**

```text
Input: nums = [5,7,7,8,8,10], target = 8
Output: [3,4]
```

**Example 2**

```text
Input: nums = [5,7,7,8,8,10], target = 6
Output: [-1,-1]
```

**Example 3**

```text
Input: nums = [], target = 0
Output: [-1,-1]
```

**Nudges**
1. Two questions hide inside this one: where does the target's run begin, and where does it end — and each of them is a boundary question rather than a finding question.
2. The standard library answers boundary questions directly: bisect_left finds the first position where the target could sit, and bisect_right finds the position just past its last occurrence. The run you want is the space between those two positions — empty exactly when the target is absent.
3. Use bisect_left to find the first position where the target could sit and bisect_right to find the position just past its last occurrence, because the answer is the space between those two positions.

This problem exists to introduce you to two standard library functions that answer it almost directly.
[Solve on LeetCode](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/)

#### #424 Longest Repeating Character Replacement
Medium · 20 XP
You are given a string of uppercase letters and a number k, and in one move you may change any character into any other uppercase letter. You may make at most k moves, and you must find the length of the longest substring that can be made of a single repeated character this way.

**Example 1**

```text
Input: s = "ABAB", k = 2
Output: 4
```

**Example 2**

```text
Input: s = "AABABBA", k = 1
Output: 4
```

**Nudges**
1. For any window, the cheapest way to unify it is to keep its most frequent character and repaint everything else — so a window is affordable exactly when the number of characters that are not its most frequent fits inside k.
2. Grow a window across the string while tracking character counts. Treat the window as valid whenever its length minus its most frequent character's count stays within k, shrink from the left when it stops being valid, and remember the widest valid window you ever hold.
3. Grow the window while tracking character counts, and treat the window as affordable whenever its length minus its most frequent character's count stays within k replacements.

This window problem teaches the validity test that most sliding-window questions share, which is asking how much repair the current window needs.
[Solve on LeetCode](https://leetcode.com/problems/longest-repeating-character-replacement/)

#### #525 Contiguous Array
Medium · 20 XP
You are given a list containing only zeros and ones, and you must find the longest contiguous subarray that contains an equal number of zeros and ones, and return its length.

**Example 1**

```text
Input: nums = [0,1]
Output: 2
```

**Example 2**

```text
Input: nums = [0,1,0]
Output: 2
```

**Example 3**

```text
Input: nums = [0,1,1,1,1,1,0,0,0]
Output: 6
```

**Nudges**
1. Equality of two counts can be rewritten as a difference of zero, and differences along a list are prefix sums in disguise — the rewriting is the whole trick, so perform it deliberately.
2. Rewrite every zero as minus one, so a balanced stretch is one whose values sum to zero. Then record the first index at which each prefix sum appears: whenever a prefix sum repeats, the stretch between its two appearances is balanced, and the widest such stretch is your answer.
3. Rewrite zeros as minus one so that equal numbers of zeros and ones sum to zero, and then record the first index at which each prefix sum appears, because a repeated prefix sum marks a balanced stretch.

Turning a balance problem into a prefix-sum problem is a transformation worth learning deliberately, because it recurs across the whole catalogue.
[Solve on LeetCode](https://leetcode.com/problems/contiguous-array/)

#### #338 Counting Bits
Medium · 20 XP
You are given a number n, and you must return a list of length n plus one where the entry at each index is the number of ones in that index's binary representation.

**Example 1**

```text
Input: n = 2
Output: [0,1,1]
```

**Example 2**

```text
Input: n = 5
Output: [0,1,1,2,1,2]
```

**Nudges**
1. Computing every entry from scratch wastes the fact that the entries are related to each other — shifting a number right by one drops its lowest bit but leaves every other bit's count untouched.
2. So each number's bit count is the bit count of itself shifted right by one, plus its own lowest bit. Build the table from that single observation, one entry at a time, and every entry costs you one lookup.
3. Notice that each number's bit count equals the bit count of itself shifted right by one, plus its own lowest bit, and build the whole table from that single observation.

This problem rewards pattern-spotting over brute force, which makes it a good test of whether you look before you compute.
[Solve on LeetCode](https://leetcode.com/problems/counting-bits/)

#### #421 Maximum XOR of Two Numbers
Medium · 20 XP
You are given a list of non-negative integers, and you must find the largest possible result of XOR-ing any two numbers in the list.

**Example 1**

```text
Input: nums = [3,10,5,25,2,8]
Output: 28
```

**Example 2**

```text
Input: nums = [14,70,53,83,49,91,36,80,92,51,66,70]
Output: 127
```

**Nudges**
1. XOR is decided bit by bit, and the highest bits matter more than everything below them combined — so the answer itself can be built greedily, one bit at a time, from the top down.
2. At each bit, tentatively set it in your answer and ask whether any pair of numbers could produce it: mask every number down to the bits decided so far, collect those prefixes in a set, and check whether two of them XOR to the candidate. Keep the bit only when the answer is yes.
3. Greedily try to set each bit of the answer from high to low, keeping prefixes of the numbers masked to the bits decided so far and checking whether any pair of prefixes can produce the bit you want.

Building an answer one bit at a time, starting from the most significant side, is a technique that feels advanced until you have done it once here.
[Solve on LeetCode](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/)

#### #981 Time Based Key-Value Store
Medium · 20 XP
You are asked to design a key-value store with a sense of time: setting a key stores a value stamped with a timestamp, and getting a key at a given timestamp must return the value that was in force at that moment — the one set at the largest timestamp not later than the one requested.

**Example 1**

```text
Input: ["TimeMap", "set", "get", "get", "set", "get", "get"]
[[], ["foo", "bar", 1], ["foo", 1], ["foo", 3], ["foo", "bar2", 4], ["foo", 4], ["foo", 5]]
Output: [null, null, "bar", "bar", null, "bar2", "bar2"]
```

**Nudges**
1. Each key lives its own separate timeline, and along any one timeline the values are only ever appended in time order — so the design question is how to find, quickly, the last entry at or before a requested moment.
2. Store, for each key, a list of timestamp-and-value pairs, which stays sorted by construction because timestamps only ever grow. A lookup is then a binary search over that list for the greatest timestamp not later than the one requested.
3. Store, for each key, a list of timestamp and value pairs that stays sorted by construction, and answer each lookup with a binary search for the greatest timestamp that is not later than the one requested.

This design-flavoured Medium was a favourite of recent seasons because it tests whether you can pair the right structure with the right search.
[Solve on LeetCode](https://leetcode.com/problems/time-based-key-value-store/)

**Where to go next:** Algorithmic Mountains

## 9. Algorithmic Mountains
Level 8 · Backtracking, DP & Design
You have climbed a long way, and this final ascent asks you to hold three bigger ideas at once. Backtracking teaches you to generate everything, patiently, by choosing, exploring, and then un-choosing so the next path starts clean. Dynamic programming teaches you the opposite kindness, which is to remember everything, so that no subproblem is ever solved twice. And the design problems ask whether you can hold a small system in your head, whole, while someone watches you think. When this stop is behind you, the breadth phase of your preparation is over, and the honest next step is timed mock interviews rather than more lists. So take the summit slowly, enjoy the view back down the road, and then go and prove it under a clock.
Summit country — backtracking that remembers to undo, dynamic programming that remembers everything, and design problems that ask you to hold a whole small system in your head.
The Algorithmic Mountains are climbed, and with them the whole road. You designed a small system that stays fast under pressure and faced the steepest wall on the road and went over it — the two proofs interviewers save for candidates they are already taking seriously, and you now hold both of them.

### Forgetting to undo, and coding DP before saying it
**XP:** 0
Here is where almost everyone trips. Backtracking lives or dies on one rhythm — choose, explore, and then un-choose — and forgetting the undo step is the classic silent bug that corrupts every result after the first. For the same reason, always append a copy of your current path, written as `path[:]`, to your results, and never the live list itself, because the live list will keep changing underneath the answers you already stored. With dynamic programming, write the recurrence in plain words before you write any code, because if you cannot say what the best answer ending at position i means, you cannot code it yet, and interviewers can tell the difference instantly. Finally, know that the fast longest-increasing-subsequence solution uses binary search on a tails array and does not actually build the subsequence itself, because interviewers love probing exactly that distinction.

#### Save a snapshot and then undo the choice
Let the path describe just the choices on the current branch. When the branch reaches an answer, make a copy before putting that answer away. The final pop returns the path to the state the next branch expects.

**Build two independent paths**

```python
answers = []
path = ["start"]
for choice in ["left", "right"]:
    path.append(choice)
    answers.append(path[:])
    path.pop()
print(answers)
```

Output:
```text
[['start', 'left'], ['start', 'right']]
```

#### Say what one table entry means
For this example, an entry means the best total ending at exactly that position when you can move one or two steps. At the next position, take the better of its two possible predecessors before adding its value.

**Write the recurrence in code**

```python
scores = [2, -3, 4, 6]
best = [scores[0], scores[0] + scores[1]]
for index in range(2, len(scores)):
    previous = max(best[-1], best[-2])
    best.append(scores[index] + previous)
print(best)
```

Output:
```text
[2, -1, 6, 12]
```

Name what a partial answer represents. That makes the backtracking undo step and the dynamic-programming recurrence easier to check.

### Remember like a cache
**XP:** 0
A cache is a small shelf for things you have used lately, and this one holds at most three — that limit is its capacity, and it shapes everything the shelf does. When something is used, it moves to the front. Ask for something that is already on the shelf and that is a hit, quick and free; ask for something that is not there and that is a miss, and the thing has to be fetched and shelved. When a miss arrives at a full shelf, whatever has sat untouched at the back for longest — the least recently used — is evicted to make room. Nothing on the shelf is scored or ranked: recency is the whole policy. Hold that picture in mind, and the LRU Cache quest below stops being an abstract design problem and becomes a shelf you can simply watch.

#### Keep the newest use at the front
Start with an empty shelf and follow one request at a time. A hit moves the item you already have. A miss may evict the oldest item if the shelf is full. Predict which item will leave when the fourth distinct request arrives.
- `move_to_end(last=False)` places the most recent item first.
- `popitem()` removes the last item, which is the oldest on this shelf.
- An ordered dictionary looks up hits by key without scanning the shelf.

Choose which end means most recent and use that convention for every hit, insertion, and eviction.

#### Walkthrough — Trace the cache shelf
1. Start — The shelf starts empty. The front will hold the most recently used item.
2. Shelve A — “A” is a miss. Put it on the front of the shelf.
3. Shelve B — “B” is a miss. Put it on the front of the shelf.
4. Shelve C — “C” is a miss. Put it on the front of the shelf.
5. Touch A — “A” is a hit. Move it to the front of the shelf.
6. Evict B — “D” is a miss. Shelve it at the front and evict “B” from the back.
7. Touch C — “C” is a hit. Move it to the front of the shelf.

**By hand**

```python
requests = ['A', 'B', 'C', 'A', 'D', 'C']
shelf = []
for key in requests:
    if key in shelf:
        shelf.remove(key)
    shelf.insert(0, key)
    if len(shelf) > 3:
        shelf.pop()
print(shelf)
```

Output:
```text
['C', 'D', 'A']
```

**OrderedDict**

```python
from collections import OrderedDict
requests = ['A', 'B', 'C', 'A', 'D', 'C']
capacity = 3
shelf = OrderedDict()
for key in requests:
    if key not in shelf:
        shelf[key] = None
    # First key is the most recent.
    shelf.move_to_end(key, last=False)
    if len(shelf) > capacity:
        shelf.popitem()
print(list(shelf))
```

Output:
```text
['C', 'D', 'A']
```

### The final boss gauntlet: only the Hards that actually come back
**XP:** 0
Most Hard problems are a poor use of your time, so this gauntlet keeps only the ones that genuinely recur in top-company loops, and the boss quest at the bottom of this stop is its centrepiece. Its companions are <a href="https://leetcode.com/problems/median-of-two-sorted-arrays/" target="_blank" rel="noopener">Median of Two Sorted Arrays</a>, which is binary search in its final and most elegant form, and <a href="https://leetcode.com/problems/merge-k-sorted-lists/" target="_blank" rel="noopener">Merge k Sorted Lists</a>, which fuses the Chainwood's linked lists with the Highlands' heaps in a single problem — while LRU Cache, officially a Medium, is treated as a boss on this road because it was the most reported design problem of 2025 and 2026, and it is already waiting in the quest list below. Clear the boss quest and any one of its companions, timed, while talking out loud the whole way, and this track is complete.

#### Give yourself one small check before the timer starts
Pick a tiny example you can run in your head before attempting the timed problem. For a water-level example, focus on one low bar with a wall on each side. The lower wall sets the limit, so you can compute the water over that one bar without solving the whole map.

**Check one low bar**

```python
left_wall, bar, right_wall = 4, 1, 3
water_line = min(left_wall, right_wall)
print(max(0, water_line - bar))
```

Output:
```text
2
```

On a timed problem, say the rule in plain words and check it on a tiny input before you reach for a general solution.

### Problems

#### #242 Valid Anagram — revisit timed
Easy · 10 XP
You are given two strings, and you must decide whether the second is an anagram of the first — exactly the same letters, each exactly as many times, in a different order. This time the quest is a warm-up lap: solve it in under five minutes, out loud, the way you would in the room.

**Example 1**

```text
Input: s = "anagram", t = "nagaram"
Output: true
```

**Example 2**

```text
Input: s = "rat", t = "car"
Output: false
```

**Nudges**
1. You have solved this before, in the meadows — the only thing being tested on this lap is whether the pattern arrives without being summoned.
2. It is the counting pattern: two strings are anagrams exactly when their letter counts agree completely, and a Counter compares those counts in a single line.
3. Count both strings with a Counter and compare the two maps directly, because equality of the counts is exactly what an anagram means.

You are starting here because comparing two frequency maps is the single most reusable move in the whole hashing family, and this problem teaches it in its purest form.
[Solve on LeetCode](https://leetcode.com/problems/valid-anagram/)

#### #46 Permutations
Medium · 20 XP
You are given a list of distinct numbers, and you must return every possible permutation of them — every ordering of the full list — in any order.

**Example 1**

```text
Input: nums = [1,2,3]
Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
```

**Example 2**

```text
Input: nums = [0,1]
Output: [[0,1],[1,0]]
```

**Example 3**

```text
Input: nums = [1]
Output: [[1]]
```

**Nudges**
1. A permutation is built one position at a time, and at each position the only question is which of the still-unused numbers goes there — after which the same question repeats on a smaller problem.
2. Keep a path for the choices made so far. Choose an unused number, place it on the path, explore every continuation, and then un-choose it so the next branch starts from a clean slate; when the path is as long as the list, record a copy of it.
3. Choose an unused number, place it on your path, explore every continuation, and then un-choose it so that the next branch starts from a clean slate.

This is backtracking template number one, and every generate-everything problem afterwards is a variation on the rhythm you learn here.
[Solve on LeetCode](https://leetcode.com/problems/permutations/)

#### #17 Letter Combinations of a Phone Number
Medium · 20 XP
You are given a string of digits from two to nine, where each digit stands for the letters printed on an old telephone keypad — two for a, b, c, and so on — and you must return every letter combination the number could represent.

**Example 1**

```text
Input: digits = "23"
Output: ["ad","ae","af","bd","be","bf","cd","ce","cf"]
```

**Example 2**

```text
Input: digits = ""
Output: []
```

**Example 3**

```text
Input: digits = "2"
Output: ["a","b","c"]
```

**Nudges**
1. Each digit multiplies the possibilities by its letters, and the combinations are best grown one digit at a time, carrying the partial string you have built so far.
2. Walk the digits from left to right. At each digit, branch over every letter it offers, appending the letter to your growing string, and when the digits run out, the string you are carrying is one complete combination — record it and step back.
3. Walk the digits one at a time while carrying the string you have built so far, branching over every letter the current digit offers and recording the string whenever the digits run out.

This problem wraps the same backtracking rhythm in a friendlier costume, which makes it a good place to check that the rhythm is truly yours.
[Solve on LeetCode](https://leetcode.com/problems/letter-combinations-of-a-phone-number/)

#### #22 Generate Parentheses
Medium · 20 XP
You are given a number n, and you must generate every valid combination of n pairs of parentheses — every string of n opening and n closing brackets where each closing bracket properly matches an earlier opening one and nothing is left open.

**Example 1**

```text
Input: n = 3
Output: ["((()))","(()())","(())()","()(())","()()()"]
```

**Example 2**

```text
Input: n = 1
Output: ["()"]
```

**Nudges**
1. Not every partial string deserves to be continued: one that has already closed more brackets than it opened can never become valid, and abandoning such branches the moment they turn hopeless is called pruning.
2. Grow the string under two simple rules: add an opening bracket whenever you still have some left to place, and add a closing bracket only when it would not exceed the number already opened. Every string that reaches length 2n under those rules is valid.
3. Add an opening bracket whenever you still have some left to place, and add a closing bracket only when it would not exceed the number already opened, so that every partial string stays valid.

Generating valid parentheses teaches pruning, which is the art of abandoning a branch the moment it can no longer lead anywhere good.
[Solve on LeetCode](https://leetcode.com/problems/generate-parentheses/)

#### #300 Longest Increasing Subsequence
Medium · 20 XP
You are given a list of numbers, and you must return the length of the longest strictly increasing subsequence — a selection of elements that keeps their original order, grows at every step, and need not be contiguous.

**Example 1**

```text
Input: nums = [10,9,2,5,3,7,101,18]
Output: 4
```

**Example 2**

```text
Input: nums = [0,1,0,3,2,3]
Output: 4
```

**Example 3**

```text
Input: nums = [7,7,7,7,7,7,7]
Output: 1
```

**Nudges**
1. For each position, ask for the best increasing run that ends exactly there — its length is one more than the best run ending at any earlier, smaller element. That honest version is worth solving first, in full.
2. Then learn the faster shape: keep a tails list holding, for every run length, the smallest possible tail value of a run that long. Each new number extends the longest run whose tail it beats, found with binary search — though note the tails list itself is not the subsequence, only its shadow.
3. First solve it by asking, for each position, for the best increasing run that ends exactly there, and then learn the tails method, which keeps the smallest possible tail for every run length and updates it with binary search.

This is the dynamic programming problem that separates two levels of understanding, because it has both an honest quadratic solution and a beautiful faster one.
[Solve on LeetCode](https://leetcode.com/problems/longest-increasing-subsequence/)

#### #355 Design Twitter
Medium · 20 XP
You are asked to design a simplified Twitter: users can post tweets, follow and unfollow each other, and request a news feed showing the ten most recent tweets from themselves and everyone they follow, newest first.

**Example 1**

```text
Input: ["Twitter", "postTweet", "getNewsFeed", "follow", "postTweet", "getNewsFeed", "unfollow", "getNewsFeed"]
[[], [1, 5], [1], [1, 2], [2, 6], [1], [1, 2], [1]]
Output: [null, null, [5], null, null, [6, 5], null, [5]]
```

**Nudges**
1. Three small structures have to cooperate here — a record of who follows whom, a record of each user's tweets, and a way of merging several timelines by recency — and the design stays clean if each one minds only its own business.
2. Keep each user's tweets in a list stamped with a global clock that ticks on every post, and keep follow relationships in sets. When a feed is requested, merge the recent tweets of the user and everyone they follow with a heap, newest first, and take ten.
3. Keep each user's tweets in a list stamped with a global clock, keep follow relationships in sets, and when a feed is requested, merge the recent tweets of everyone followed using a heap.

Design Twitter is the design etiquette final, because it asks you to keep several small structures cooperating without any one of them becoming a mess.
[Solve on LeetCode](https://leetcode.com/problems/design-twitter/)

#### #146 LRU Cache
Medium · 20 XP
You are asked to build a small cache — a key-and-value store with a fixed capacity — that behaves like a shelf for things you have used lately. Reading a key returns its value, or minus one if the key is not there, and writing a key adds or updates it; both actions mark that key as recently used, and when a write would overflow the capacity, the least recently used key is the one thrown out. Every operation is expected to stay fast, in effectively constant time.

**Example 1**

```text
Input: ["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]
[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]
Output: [null, null, null, 1, null, -1, null, -1, 3, 4]
```

**Nudges**
1. Two different demands are pulling at this design at once: finding any key instantly, and always knowing which key has gone longest untouched. Let each demand suggest its own tool before you try to combine them.
2. A hash map answers 'where is this key?' in a glance, while a doubly linked list kept in order of use answers 'what is oldest?' just as fast — the design is what happens when the map points into the list, so each structure covers the other's weakness.
3. Pair a hash map with a doubly linked list ordered by recency, or reach for an OrderedDict and use its move-to-end and pop-from-front operations, so that both reading and writing stay in constant time.

This is the hot boss of the whole track, because it was the most reported design problem of the last two seasons and it tests whether you can hold recency and lookup inside a single structure.
[Solve on LeetCode](https://leetcode.com/problems/lru-cache/)

#### #42 Trapping Rain Water
Hard · 50 XP · Boss problem
You are given a row of bars of different heights, drawn as an elevation map, and you must work out how much rain water the landscape would hold after a storm. Water settles in the dips between taller bars and spills away at the open edges, and your answer is the total amount trapped across the whole row.

**Example 1**

```text
Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
```

**Example 2**

```text
Input: height = [4,2,0,3,2,5]
Output: 9
```

**Nudges**
1. Pick any single dip and ask what decides how deep the water above it can be — the answer never depends on the bar itself, only on what stands around it.
2. The water above a bar is limited by the shorter of the tallest walls to its left and to its right. Two pointers walking inward, each carrying the tallest wall its side has seen, can settle one bar at a time by trusting whichever side's wall is currently shorter.
3. Start pointers at both ends with each side’s tallest wall recorded; at each step, advance the side whose wall is shorter, update that side’s record if the new bar beats it and otherwise add the difference between the wall and the bar to your total, and stop when the pointers meet.

When the answer at each position depends on the best value on both sides, two pointers carrying running records often replace a mountain of pre-computation — and the step to trust is always governed by the weaker side, because the weaker side is the one that truly limits you.
[Solve on LeetCode](https://leetcode.com/problems/trapping-rain-water/)

**Where to go next:** Return to the track overview.

