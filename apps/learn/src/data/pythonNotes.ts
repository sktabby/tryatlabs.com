import type { Block } from './types';
import { h, p, code, mistakes, tip } from './noteBlocks';

// Longer teaching notes for the Python galaxy, appended to each planet's short
// concept note in content.ts. In code samples, `print(...)  # value` shows the
// exact output; every sample has been run with Python 3.11.

export const pythonNotes: Record<string, Block[]> = {
  'py-variables': [
    h('How assignment works'),
    p('Read `=` as "make this name point at that value", not as "equals". Python works out the right side first, then attaches the name on the left. That is why `score = score + 5` makes sense: it takes the old value, adds 5, and moves the name to the new result.'),
    code(`
score = 10
score = score + 5
print(score)  # 15

price = "250"
print(type(price).__name__)  # str
print(int(price) + 50)  # 300
`),
    p('The type belongs to the value, not to the name. `price` above looks like a number, but the quotes make it text. Anything read from a form, a file or `input()` also arrives as text, so converting with `int()` or `float()` is one of the first things most programs do.'),
    ...mistakes(
      'Joining text and a number with `+`. `"Age: " + 36` raises a TypeError. Convert the number with `str()`, or pass both to `print()` separated by a comma.',
      'Treating capital letters as interchangeable. `Name` and `name` are two different variables.',
      'Starting a name with a digit. `2nd_place` is a syntax error; `second_place` is fine.'
    ),
    tip('Name variables after what they hold. `total_marks` explains itself next month; `x2` does not.'),
  ],
  'py-operators': [
    h('Where // and % earn their place'),
    p('Floor division and modulo work as a pair: one tells you how many whole groups fit, the other what is left over. Converting minutes into hours and minutes is the classic case.'),
    code(`
minutes = 135
print(minutes // 60, "h", minutes % 60, "min")  # 2 h 15 min

print(10 / 2)  # 5.0
print(2 + 3 * 4)  # 14
print((2 + 3) * 4)  # 20
`),
    p('Notice that `/` gives a float even when the answer is whole. Python follows normal maths precedence: powers first, then multiplication and division, then addition and subtraction. Brackets override everything, and they make your intention clear to readers.'),
    p('Comparisons such as `<`, `>=`, `==` and `!=` produce `True` or `False`. You can store that result in a variable or use it directly in an `if`.'),
    ...mistakes(
      'Using `=` when you mean `==`. One assigns a value, the other asks a question.',
      'Expecting `//` to round towards zero. It rounds down, so `-7 // 2` is `-4`, not `-3`.',
      'Comparing floats exactly. `0.1 + 0.2 == 0.3` is `False` because decimals are stored approximately. Use `round()` or `math.isclose()`.'
    ),
  ],
  'py-strings': [
    h('Strings never change in place'),
    p('A string cannot be modified once it exists. Methods such as `.upper()`, `.strip()` and `.replace()` hand back a new string and leave the original alone, so you need to store the result.'),
    code(`
city = "  mumbai "
city.strip()
print(len(city))  # 9
city = city.strip().title()
print(city)  # Mumbai

price = 1234.5
print(f"Total: {price:.2f}")  # Total: 1234.50
print("a,b,c".split(","))  # ['a', 'b', 'c']
`),
    p('The first `.strip()` above does nothing useful, because its result is thrown away. In the f-string, `:.2f` means "two digits after the decimal point", which is handy for money. `split()` breaks text into a list, and `", ".join(items)` does the reverse.'),
    ...mistakes(
      'Forgetting the `f` before the quote. Without it, Python prints the curly brackets literally.',
      'Reading one past the end. A 5-letter word has indexes 0 to 4, so `word[5]` raises an IndexError.',
      'Comparing text with different capitals. `"Yes" == "yes"` is `False`; compare `.lower()` versions instead.'
    ),
  ],
  'py-fix-code': [
    h('Read the error from the bottom up'),
    p('When Python stops, it prints a traceback. The last line names the problem, and the line above it shows where it happened. Start there before you change anything.'),
    {
      kind: 'list',
      items: [
        '`SyntaxError`: Python could not read the line. Look for a missing bracket, quote or colon, sometimes on the line before.',
        '`NameError`: the name does not exist. Usually a typo, or the variable was never created.',
        '`TypeError`: the operation does not suit the types, such as adding text to a number.',
        '`IndexError` and `KeyError`: you asked for a list position or dictionary key that is not there.',
      ],
    },
    p('The harder bugs give no error at all, just a wrong answer. Print the values halfway through and compare them with what you worked out by hand.'),
    code(`
a, b = 4, 8
print(a + b / 2)  # 8.0
print((a + b) / 2)  # 6.0
`),
    ...mistakes(
      'Changing several things at once. Change one thing, run it, and see what happened.',
      'Fixing the symptom. If a value is wrong, trace back to where it was first set.'
    ),
  ],
  'py-basics-check': [
    h('How to trace code by hand'),
    p('Take a piece of paper and make a column for each variable. Go line by line, crossing out the old value whenever a variable changes. It feels slow, but it is how experienced programmers find bugs too.'),
    code(`
x = 17
y = x // 5
x = x % 5
print(x, y)  # 2 3
`),
    p('Here `y` is worked out while `x` is still 17, so it becomes 3. Only afterwards does `x` change to 2. If you got 2 and 0, you used the new `x` too early.'),
    h('Before you start, check you can'),
    {
      kind: 'list',
      items: [
        'say whether a value is a str, int, float or bool just by looking at it',
        'explain the difference between `/`, `//` and `%`',
        'build a sentence from variables using an f-string',
        'find the first and last character of a string',
      ],
    },
  ],
  'py-basics-boss': [
    h('Plan, then type'),
    p('For the build challenge, write the steps as comments first and fill in the code underneath. A receipt is a good warm-up because it uses the same skills: store values, calculate, then format.'),
    code(`
# 1. store the values
item = "Notebook"
price = 40
quantity = 3
# 2. calculate
total = price * quantity
# 3. report
print(f"{quantity} x {item} = Rs {total}")  # 3 x Notebook = Rs 120
`),
    p('Changing `quantity` updates the total automatically. That is the point of computing a value rather than typing the answer in: the program stays correct when the inputs change.'),
    ...mistakes(
      'Putting the calculated answer inside the text by hand, so it goes wrong for other inputs.',
      'Forgetting that `**` happens before `*`, and that `** 0.5` means square root.',
      'Missing a space inside the quotes. Output has to match character by character.'
    ),
  ],
  'py-ifelse': [
    h('Order matters'),
    p('Python checks the conditions from top to bottom and stops at the first one that is true. Put the strictest test first. If you checked `score >= 40` before `score >= 75`, nobody would ever reach the distinction branch.'),
    code(`
def result(score):
    if score >= 75:
        return "Distinction"
    elif score >= 40:
        return "Pass"
    else:
        return "Fail"

print(result(82))  # Distinction
print(result(40))  # Pass

age = 25
print(18 <= age < 60)  # True
`),
    p('Combine conditions with `and`, `or` and `not`. Python also lets you chain comparisons, so `18 <= age < 60` reads just like maths. Always test the boundary values: here, exactly 40 and exactly 75.'),
    ...mistakes(
      'Leaving out the colon at the end of the `if` line.',
      'Writing `if colour == "red" or "blue"`. The second part is always true. Write `if colour in ("red", "blue")`.',
      'Using separate `if` statements when only one branch should run. Use `elif`.'
    ),
  ],
  'py-loops': [
    h('Looping over things, not just numbers'),
    p('A `for` loop can walk through any sequence: a list, a string or the lines of a file. If you need the position as well, `enumerate()` gives you both.'),
    code(`
for i, name in enumerate(["Asha", "Ravi"], start=1):
    print(i, name)
# 1 Asha
# 2 Ravi

biggest = 0
for n in [4, 9, 2]:
    if n > biggest:
        biggest = n
print(biggest)  # 9
`),
    p('The second loop shows a pattern you will reuse constantly: create a variable before the loop, update it inside, and read it afterwards. Totals, counts and "best so far" all work this way.'),
    p('`range()` takes up to three numbers: start, stop and step. `range(0, 10, 2)` gives 0, 2, 4, 6, 8. The stop value is never included.'),
    ...mistakes(
      'Setting `total = 0` inside the loop, which wipes the running total on every pass.',
      'Being off by one. To include 10, write `range(1, 11)`.',
      'Indenting the final `print()` by accident, so it runs every time instead of once at the end.'
    ),
  ],
  'py-functions': [
    h('return is not the same as print'),
    p('`print()` shows a value to a person. `return` gives a value back to the code that called the function, which can then store it, add to it or pass it on. A function that only prints cannot be reused in a calculation.'),
    code(`
def add_tax(price, rate=0.18):
    return round(price * (1 + rate), 2)

print(add_tax(100))  # 118.0
print(add_tax(100, rate=0.05))  # 105.0
print(add_tax(100) + add_tax(50))  # 177.0
`),
    p('`rate=0.18` is a default, used only when the caller leaves it out. Variables created inside a function, including parameters, disappear when it finishes. That keeps functions from interfering with each other.'),
    ...mistakes(
      'Forgetting `return`. The function then gives back `None`, and the error often appears somewhere else.',
      'Writing the function but never calling it. `def` only defines it; `add_tax(100)` runs it.',
      'Using a list as a default value, such as `def f(items=[])`. That one list is shared between calls. Use `None` and create the list inside.'
    ),
    tip('If you cannot name a function without using "and", it is probably doing two jobs. Split it.'),
  ],
  'py-collections': [
    h('Which one should I use?'),
    p('Use a list when order matters or the items are all the same kind of thing. Use a dictionary when you want to look something up by a label. Real data is often both: a list of dictionaries, one per record.'),
    code(`
students = [
    {"name": "Asha", "marks": 88},
    {"name": "Ravi", "marks": 71},
]
print(students[0]["name"])  # Asha
students[1]["marks"] = 75
print(sum(s["marks"] for s in students))  # 163

nums = [5, 1, 3]
print(sorted(nums), nums)  # [1, 3, 5] [5, 1, 3]
`),
    p('`sorted(nums)` returns a new sorted list, while `nums.sort()` rearranges the original and returns `None`. Negative indexes count from the end, so `nums[-1]` is the last item.'),
    ...mistakes(
      'Writing `nums = nums.sort()`, which replaces your list with `None`.',
      'Assuming `b = a` copies a list. Both names point to the same list, so changing one changes the other. Use `b = a.copy()`.',
      'Asking a dictionary for a missing key with `[ ]`, which raises a KeyError.'
    ),
  ],
  'py-guessing-game': [
    h('Build it in stages'),
    p('Do not write the whole game at once. Get a tiny version working, then add one feature at a time and run it after every step.'),
    {
      kind: 'list',
      items: [
        'Stage 1: fix the secret number at 7, ask once, and print whether the guess is right.',
        'Stage 2: put the question in a loop that repeats until the guess is right.',
        'Stage 3: add the "higher" and "lower" hints.',
        'Stage 4: replace the 7 with a random number and count the guesses.',
      ],
    },
    code(`
import random
random.seed(1)
secret = random.randint(1, 100)
print(1 <= secret <= 100)  # True
`),
    p('`randint(1, 100)` can return both 1 and 100, unlike `range()`. While testing, print the secret or set a seed so you can check your hints. Remove that line before a friend plays.'),
    ...mistakes(
      'Forgetting `int(input(...))`. `input()` returns text, and comparing text with a number using `<` raises a TypeError.',
      'Asking for the guess only before the loop, so it never changes and the loop never ends.',
      'Mixing up the hints. If the guess is too small, the player needs to go higher.'
    ),
  ],
  'py-control-boss': [
    h('Break the problem down'),
    p('Each challenge is a loop with a decision inside it, usually wrapped in a function. Answer three questions before typing: what do I loop over, what do I check each time, and what do I give back at the end?'),
    code(`
def count_long(words, size):
    total = 0
    for w in words:
        if len(w) >= size:
            total += 1
    return total

print(count_long(["sun", "planet", "galaxy"], 5))  # 2
print(count_long([], 5))  # 0
`),
    p('The second call is worth copying as a habit. Testing with an empty list, a single item and a value exactly on the boundary catches most mistakes.'),
    ...mistakes(
      'Putting `return` inside the loop, so the function stops after the first item.',
      'Checking general cases before specific ones. When one case is a combination of two others, test it first.',
      'Forgetting capital letters when you examine text. Lower-case it first.'
    ),
  ],
  'py-while': [
    h('for or while?'),
    p('Use `for` when you know what you are looping over. Use `while` when you are waiting for something to happen: a correct password, an empty queue, a balance reaching a target.'),
    code(`
balance = 1000
years = 0
while balance < 1500:
    balance = balance * 1.10
    years += 1
print(years)  # 5
print(round(balance))  # 1611
`),
    p('Nobody told the program it would take five years; the loop worked that out. When the exit test sits most naturally in the middle, write `while True:` with a `break` inside.'),
    ...mistakes(
      'Never changing the variable in the condition, which loops forever. Press Ctrl+C to stop a runaway program.',
      'Placing `continue` above the line that updates the counter. The update is skipped and the loop gets stuck.',
      'Using `!=` with decimals. The value may step over the target, so prefer `<` or `>`.'
    ),
  ],
  'py-comprehensions': [
    h('From loop to comprehension'),
    p('Every comprehension can be written as a normal loop. Seeing the two side by side makes the order easier to remember: what to keep, where it comes from, which items qualify.'),
    code(`
marks = [35, 72, 90, 28]

passed = []
for m in marks:
    if m >= 40:
        passed.append(m)
print(passed)  # [72, 90]

print([m for m in marks if m >= 40])  # [72, 90]
print(["pass" if m >= 40 else "fail" for m in marks])  # ['fail', 'pass', 'pass', 'fail']
print({w: len(w) for w in ["sun", "moon"]})  # {'sun': 3, 'moon': 4}
`),
    p('The position of `if` matters. At the end it filters items out. Before `for`, together with `else`, it picks a value for every item and nothing is dropped. Curly brackets with a colon build a dictionary instead.'),
    ...mistakes(
      'Squeezing in too much. If you need two conditions and a nested loop, a normal loop is easier to read.',
      'Using a comprehension only to call `print()`. It builds a list of `None` values you never use.',
      'Putting a filter `if` before `for` without an `else`, which is a syntax error.'
    ),
  ],
  'py-tuples-sets': [
    h('Choosing between list, tuple and set'),
    p('A tuple suits a small group of values that belong together and will not change, such as coordinates. A set suits questions about membership and overlap, where order and repeats do not matter.'),
    code(`
a, b = 1, 2
a, b = b, a
print(a, b)  # 2 1

maths = {"Asha", "Ravi", "Zoya"}
art = {"Zoya", "Omar"}
print(maths & art)  # {'Zoya'}
print(len(maths | art))  # 4
print(sorted(maths - art))  # ['Asha', 'Ravi']
`),
    p('`&` finds what both sets share, `|` combines them, and `-` keeps what is only in the first. Swapping two variables in one line works because Python packs the right side into a tuple first.'),
    ...mistakes(
      'Writing `{}` for an empty set. That creates an empty dictionary; use `set()`.',
      'Writing `(5)` for a one-item tuple. Those are only brackets; the comma makes the tuple, so write `(5,)`.',
      'Relying on the order of a set, or trying `my_set[0]`. Sets have no positions. Use `sorted()` for a stable order.'
    ),
  ],
  'py-dict-depth': [
    h('Looping and grouping'),
    p('`.items()` gives you each key and value together. The other everyday pattern is grouping: start with an empty dictionary and add to it as you go through the data.'),
    code(`
sales = [("pen", 3), ("book", 1), ("pen", 4)]
totals = {}
for item, qty in sales:
    totals[item] = totals.get(item, 0) + qty
print(totals)  # {'pen': 7, 'book': 1}

for item, qty in totals.items():
    print(item, qty)
# pen 7
# book 1

print(max(totals, key=totals.get))  # pen
`),
    p('`.get(item, 0)` handles the first time an item appears, when there is no total yet. The last line finds the key with the largest value, which answers questions like "what sold best?".'),
    ...mistakes(
      'Looping over a dictionary and expecting values. `for x in d` gives keys.',
      'Adding or removing keys while looping over the same dictionary, which raises a RuntimeError. Loop over `list(d)` instead.',
      'Using a list as a key. Keys must be unchangeable, so use a tuple.'
    ),
  ],
  'py-errors': [
    h('Catch what you expect, nothing more'),
    p('Put only the risky line inside `try`, and name the error you are prepared for. An `else` block runs when nothing went wrong, and `finally` always runs, which is useful for closing files.'),
    code(`
def average(text):
    try:
        numbers = [float(x) for x in text.split(",")]
    except ValueError:
        return "Please enter numbers only"
    else:
        return sum(numbers) / len(numbers)

print(average("4, 6, 8"))  # 6.0
print(average("4, six"))  # Please enter numbers only
`),
    p('A good message tells the user what to do next. To see the technical detail while developing, write `except ValueError as e:` and print `e`.'),
    ...mistakes(
      'Writing a bare `except:`. It hides typos and real bugs as well as the problem you had in mind.',
      'Using `except: pass`. The program carries on with bad data and fails somewhere harder to find.',
      'Wrapping the whole program in one `try`. You will not know which line failed.'
    ),
  ],
  'py-essentials-boss': [
    h('Combining the idioms'),
    p('Real scripts mix these tools: loop over messy input, skip what cannot be used, and summarise the rest. This example cleans a list of prices typed by hand.'),
    code(`
raw = ["120", "abc", "80", ""]
clean = []
for value in raw:
    try:
        clean.append(int(value))
    except ValueError:
        continue
print(clean)  # [120, 80]
print([v for v in clean if v > 100])  # [120]
print({"count": len(clean), "total": sum(clean)})  # {'count': 2, 'total': 200}
`),
    p('The `try` sits inside the loop, so one bad value costs you only that value. If it wrapped the whole loop, everything after `"abc"` would be lost.'),
    ...mistakes(
      'Mixing up `[x for ...]`, which makes a list, and `{x for ...}`, which makes a set.',
      'Using `/` where you need `%`. `/` divides, while `%` gives the remainder that tells odd from even.',
      'Forgetting the starting value in `.get(key, 0)` when counting.'
    ),
  ],
  'py-imports': [
    h('Built in, or installed separately?'),
    p('Python comes with a large standard library: `math`, `random`, `datetime`, `json`, `csv` and many more work straight away. Others, including NumPy and pandas, must be installed once from the terminal with `pip install numpy pandas`.'),
    code(`
import math
from datetime import date

print(math.ceil(4.2))  # 5
print(round(math.pi, 3))  # 3.142
days = date(2026, 3, 1) - date(2026, 2, 1)
print(days.days)  # 28
`),
    p('Plain `import math` keeps the `math.` prefix, so readers can see where each function comes from. `from datetime import date` is shorter, and sensible when you need just one or two names.'),
    ...mistakes(
      'Naming your own file `random.py` or `math.py`. A file called `random.py` gets imported instead of the real library, with confusing errors.',
      'Using `from math import *`. It fills your program with names you did not choose.',
      'Seeing `ModuleNotFoundError` after installing. You may have installed it for a different Python; try `python -m pip install numpy`.'
    ),
  ],
  'py-numpy': [
    h('Arrays versus lists'),
    p('The same operator means different things. Multiplying a list repeats it, while multiplying an array does maths on every element. That is the main reason data code uses arrays.'),
    code(`
import numpy as np
print([1, 2] * 2)  # [1, 2, 1, 2]
print(np.array([1, 2]) * 2)  # [2 4]

marks = np.array([[70, 80], [90, 60], [50, 100]])
print(marks.shape)  # (3, 2)
print(marks.mean(axis=0))  # [70. 80.]
print(marks[marks > 75])  # [ 80  90 100]
`),
    p('Think of `marks` as three students and two subjects. `axis=0` goes down the rows and gives one average per subject; `axis=1` would give one per student. The last line is a boolean mask: it keeps only the values where the condition is true.'),
    ...mistakes(
      'Calling `np.array(1, 2, 3)`. Pass a single list: `np.array([1, 2, 3])`.',
      'Combining arrays whose shapes do not match, which raises a "could not be broadcast" error. Print both `.shape` values first.',
      'Using `and` between masks. Use `&` with brackets: `(a > 1) & (a < 5)`.'
    ),
  ],
  'py-pandas-intro': [
    h('First look at any table'),
    p('Whenever you load data, check its size, column names and types before doing anything else. A price column stored as text will not average, and you want to find that out early.'),
    code(`
import pandas as pd
df = pd.DataFrame({
    "city": ["Pune", "Delhi", "Pune"],
    "rent": [15000, 22000, 18000],
})
print(df.shape)  # (3, 2)
print(list(df.columns))  # ['city', 'rent']
print(df["rent"].max())  # 22000
df["yearly"] = df["rent"] * 12
print(df.loc[0, "yearly"])  # 180000
`),
    p('Creating a column works like setting a dictionary key, and the maths applies to every row. `df["rent"]` with one pair of brackets gives a single column, called a Series. `df[["city", "rent"]]` with two pairs gives a smaller table.'),
    ...mistakes(
      'Misspelling a column. Names are case-sensitive, so `df["Rent"]` raises a KeyError here.',
      'Writing `df.shape()`. It is a property, not a function, so leave off the brackets.',
      'Giving columns of different lengths to `pd.DataFrame`, which raises a ValueError.'
    ),
  ],
  'py-pandas-select': [
    h('Filtering in two steps'),
    p('A condition on a column gives a list of True and False values, one per row. Putting that inside `df[ ]` keeps only the True rows. Printing the condition first is a good way to understand what your filter does.'),
    code(`
import pandas as pd
df = pd.DataFrame({
    "city": ["Pune", "Delhi", "Pune", "Goa"],
    "rent": [15000, 22000, 18000, 30000],
})
print((df["rent"] > 17000).tolist())  # [False, True, True, True]
cheap = df[(df["city"] == "Pune") & (df["rent"] < 17000)]
print(len(cheap))  # 1
print(df.groupby("city")["rent"].mean()["Pune"])  # 16500.0
print(df.sort_values("rent", ascending=False).iloc[0]["city"])  # Goa
`),
    p('`groupby` splits the table by a column and summarises each group, much like a pivot table in a spreadsheet. `sort_values` puts rows in order, and `.iloc[0]` takes the first one.'),
    ...mistakes(
      'Joining conditions with `and`. Pandas needs `&` or `|`, and each condition needs its own brackets.',
      'Expecting a filter to change `df`. It returns a new table, so save it to a variable.',
      'Forgetting missing values. `df.isna().sum()` counts the gaps in each column.'
    ),
  ],
  'py-explore-data': [
    h('A checklist for a new dataset'),
    {
      kind: 'list',
      items: [
        'Size: how many rows and columns are there?',
        'Meaning: what does one row represent, and what are the units?',
        'Gaps: which columns have missing values?',
        'Oddities: are there negative ages, prices of zero or repeated rows?',
        'Target: which column do you want to predict?',
      ],
    },
    code(`
import io
import pandas as pd
csv = io.StringIO("size,beds,price\\n80,2,300\\n120,3,450\\n95,,360")
df = pd.read_csv(csv)
print(df.shape)  # (3, 3)
print(int(df["beds"].isna().sum()))  # 1
df = df.dropna()
X = df[["size", "beds"]]
y = df["price"]
print(X.shape, y.shape)  # (2, 2) (2,)
`),
    p('This example reads text in place of a file so you can run it anywhere; normally you would pass a file name to `read_csv`. Dropping rows with gaps is the simplest fix, but with a lot of missing data you would lose too much, so filling the gaps may be better.'),
    ...mistakes(
      'Leaving the label inside X. The model sees the answer, and its score looks far too good.',
      'Getting FileNotFoundError because the CSV is in a different folder from where the program runs.',
      'Keeping an ID column as a feature. It identifies a row but says nothing useful about it.'
    ),
  ],
  'py-data-boss': [
    h('What a model expects'),
    p('Most machine learning libraries want the same two things: X, a table with one row per example and one column per feature, and y, a single column of answers in the same order. If X has 500 rows, y must have 500 values.'),
    code(`
import pandas as pd
df = pd.DataFrame({"hours": [1, 2, 3, 4], "sleep": [8, 7, 6, 7], "score": [40, 55, 65, 80]})
X = df.drop(columns=["score"])
y = df["score"]
print(X.shape)  # (4, 2)
print(len(X) == len(y))  # True
print(list(X.columns))  # ['hours', 'sleep']
`),
    p('`drop` is convenient when you have many features and only one label to remove. It returns a new table, so `df` still has every column.'),
    ...mistakes(
      'Selecting one feature as `df["hours"]`, which is one-dimensional. Libraries expect a table, so write `df[["hours"]]`.',
      'Filtering X but not y, so the rows no longer line up. Clean the full table first, then split it.',
      'Confusing the shape order. It is always rows first, then columns.'
    ),
  ],
};
