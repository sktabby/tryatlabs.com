import type { Universe, BadgeDef } from './types';
import { pythonNotes } from './pythonNotes';
import { aiNotes } from './aiNotes';

// ===========================================================================
// TryAtLabs Learning Universe — CONTENT (single source of truth)
//
// Learning here is TASK-FIRST and practice-heavy: each planet has a short
// intro + brief concept note, then SEVERAL interactive `tasks` that ramp in
// difficulty (warm-up -> applied -> a tougher "boss of this planet"), then an
// optional quiz as a secondary check. Everything the app renders comes from
// this file. To add a lesson, add a Planet; to add a module, add a System.
// See README.md ("Data model") for the rules the UI derives from this data.
// ===========================================================================

// ---------------------------------------------------------------------------
// AI / MACHINE LEARNING UNIVERSE
// ---------------------------------------------------------------------------

const aiml: Universe = {
  id: 'ai-ml',
  name: 'AI & Machine Learning',
  tagline: 'From your first line of Python to models that learn.',
  accent: 'violet',
  colors: ['#f0abfc', '#a855f7', '#3b0d6b'],
  scale: 1.4,
  active: true,
  galaxies: [
    // =====================================================================
    // GALAXY 1 — PYTHON
    // =====================================================================
    {
      id: 'python',
      name: 'Python',
      description:
        'The language that powers modern AI. Learn to think in code before you teach a machine to think.',
      systems: [
        // -------------------------------------------------------------
        // SYSTEM — Python basics
        // -------------------------------------------------------------
        {
          id: 'python-basics',
          name: 'Python basics',
          blurb: 'Values, names, and the raw materials of every program.',
          planets: [
            {
              id: 'py-variables',
              name: 'Variables & data types',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'A variable is a name that points at a value, and Python infers the type for you.',
              body: [
                {
                  kind: 'p',
                  text: 'Assign with `=`: name on the left, value on the right. The four everyday types are `str` (text in quotes), `int` (whole number), `float` (decimal) and `bool` (`True`/`False`).',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `name = "Ada"     # str
age = 36         # int
print(name, "is", age)`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — printing values',
                  prompt: 'Read the code and type exactly what it prints.',
                  code: `name = "Ada"
age = 36
print(name, "is", age)`,
                  answers: ['Ada is 36'],
                  placeholder: 'e.g. Some words 42',
                  hint: 'print() joins its arguments with a single space between each.',
                  solution: 'It prints: Ada is 36 — print separates each argument with one space.',
                },
                {
                  id: 't2',
                  kind: 'predict-output',
                  title: 'Level up — int vs str',
                  prompt: 'Same operator, two types. Work out both, then type the printed line.',
                  code: `x = 5
y = "5"
print(x + x, y + y)`,
                  answers: ['10 55'],
                  placeholder: 'two values',
                  hint: 'For ints + adds; for strings + joins them end to end.',
                  solution: 'It prints: 10 55 — 5 + 5 is 10, but "5" + "5" glues into "55".',
                },
                {
                  id: 't3',
                  kind: 'fix-bug',
                  title: 'Boss of this planet — fix the type crash',
                  prompt: 'This line raises a TypeError. Pick the version that prints "Age: 36".',
                  code: `age = 36
print("Age: " + age)   # TypeError`,
                  options: [
                    'print("Age: " + age)',
                    'print("Age: " + str(age))',
                    'print("Age: " - str(age))',
                    'print("Age: " + int(age))',
                  ],
                  answerIndex: 1,
                  hint: 'You cannot glue a str to an int — turn the number into text first.',
                  solution: 'print("Age: " + str(age)) — str() converts 36 to "36" so it can join the text.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What type does Python give the value `3.0`?',
                  options: ['int', 'float', 'str', 'bool'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — any number with a decimal point is a float.',
                  feedbackWrong: 'The decimal point makes it a float, not an int.',
                },
              ],
            },
            {
              id: 'py-operators',
              name: 'Operators & expressions',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'Operators combine values into expressions — the maths and comparisons behind every decision.',
              body: [
                {
                  kind: 'p',
                  text: 'Beyond `+ - * /`, three pull their weight constantly: `//` (floor division, drops the remainder), `%` (modulo, the remainder), and `**` (power).',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `7 // 2   # 3
7 % 2    # 1
2 ** 3   # 8`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — three operators',
                  prompt: 'Work out each value, then type the printed line.',
                  code: `print(7 // 2, 7 % 2, 2 ** 3)`,
                  answers: ['3 1 8'],
                  placeholder: 'three numbers',
                  hint: '// floor-divides (3), % is the remainder (1), ** is power (8).',
                  solution: 'It prints: 3 1 8 — floor division, remainder, then 2 to the power 3.',
                },
                {
                  id: 't2',
                  kind: 'predict-output',
                  title: 'Level up — divide and remainder',
                  prompt: 'Type the printed line.',
                  code: `print(17 % 5, 17 // 5)`,
                  answers: ['2 3'],
                  placeholder: 'two numbers',
                  hint: '17 = 3×5 + 2 — the remainder, then how many whole 5s fit.',
                  solution: 'It prints: 2 3 — 17 % 5 is the remainder 2, 17 // 5 is 3.',
                },
                {
                  id: 't3',
                  kind: 'fill-blank',
                  title: 'Boss of this planet — test for even',
                  prompt: 'Fill the blank so it prints True only when n is even.',
                  code: `n = 14
print(n ▢ 2 == 0)`,
                  options: ['%', '//', '/', '**'],
                  answers: ['%'],
                  hint: 'A number is even when the remainder after dividing by 2 is 0.',
                  solution: 'Use %: n % 2 == 0 is True for even numbers. 14 % 2 == 0 → True.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What is the value of `17 % 5`?',
                  options: ['3', '2', '3.4', '12'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — 17 = 3×5 + 2, so the remainder is 2.',
                  feedbackWrong: 'Modulo gives the remainder: 17 = 3×5 + 2, so 2.',
                },
              ],
            },
            {
              id: 'py-strings',
              name: 'Strings',
              type: 'lesson',
              xp: 50,
              estMinutes: 10,
              intro: 'Text is everywhere in real code. f-strings are the cleanest way to build it from values.',
              body: [
                {
                  kind: 'p',
                  text: 'Put an `f` before the quote and drop expressions inside `{ }`. `len(s)` counts characters; indexing `s[0]` starts at 0 and `s[-1]` is the last.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `name = "Ada"
print(f"{name} has {len(name)} letters")`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — an f-string',
                  prompt: 'The f-string inserts the value and the length. Type the printed line.',
                  code: `name = "Ada"
print(f"{name} has {len(name)} letters")`,
                  answers: ['Ada has 3 letters'],
                  placeholder: '... has ... letters',
                  hint: '"Ada" has 3 characters, and {name} inserts Ada.',
                  solution: 'It prints: Ada has 3 letters — {name} → Ada, {len(name)} → 3.',
                },
                {
                  id: 't2',
                  kind: 'predict-output',
                  title: 'Level up — methods & indexing',
                  prompt: 'Type exactly what prints (mind the spaces).',
                  code: `s = "galaxy"
print(s.upper(), s[0], s[-1])`,
                  answers: ['GALAXY g y'],
                  placeholder: 'three parts',
                  hint: '.upper() shouts, s[0] is the first char, s[-1] the last.',
                  solution: 'It prints: GALAXY g y — upper-cased, first character, last character.',
                },
                {
                  id: 't3',
                  kind: 'fill-blank',
                  title: 'Boss of this planet — build the sentence',
                  prompt: 'Fill the blank with an f-string that prints exactly: Ada scored 90',
                  code: `user = "Ada"
score = 90
print(▢)`,
                  answers: ['f"{user} scored {score}"', "f'{user} scored {score}'"],
                  placeholder: 'f"..."',
                  hint: 'Start with f, then drop {user} and {score} into the text.',
                  solution: 'f"{user} scored {score}" → Ada scored 90.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What does `"AI"[1]` return?',
                  options: ['"A"', '"I"', '"AI"', 'an error'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — indexing starts at 0, so [1] is the second character, "I".',
                  feedbackWrong: 'Indexing starts at 0: [0] is "A", [1] is "I".',
                },
              ],
            },
            {
              id: 'py-fix-code',
              name: 'Fix the code',
              type: 'practice',
              xp: 75,
              estMinutes: 11,
              intro: 'Spotting and fixing small bugs is half of real programming. Four snippets, four mistakes.',
              body: [
                {
                  kind: 'p',
                  text: 'Python happily adds a str to a str, but never a str to an int — you must convert first. Inside a condition you compare with `==`, not the assignment `=`. And parentheses decide what happens first.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'fix-bug',
                  title: 'Fix the type error',
                  prompt: 'This line crashes with a TypeError. Pick the version that runs.',
                  code: `age = 30
print("You are " + age + " years old")   # TypeError!`,
                  options: [
                    'print("You are " + age + " years old")',
                    'print("You are " + str(age) + " years old")',
                    'print("You are " - str(age) - " years old")',
                    'print("You are " age " years old")',
                  ],
                  answerIndex: 1,
                  hint: 'You cannot join a str and an int directly — convert the int with str().',
                  solution: 'Convert the number: print("You are " + str(age) + " years old"). An f-string works too.',
                },
                {
                  id: 't2',
                  kind: 'fill-blank',
                  title: 'Fix the comparison',
                  prompt: 'Choose the operator that makes this a valid comparison.',
                  code: `temperature = 5
if temperature ▢ 0:
    print("Freezing")`,
                  options: ['=', '==', '=>', ':='],
                  answers: ['=='],
                  hint: 'A single = assigns; comparison needs two.',
                  solution: 'Use ==: `if temperature == 0:`. A single = is assignment and is invalid here.',
                },
                {
                  id: 't3',
                  kind: 'fix-bug',
                  title: 'Fix the precedence',
                  prompt: 'This should print the average of 10 and 20 (15.0) but prints 20.0. Pick the fix.',
                  code: `print(10 + 20 / 2)   # 20.0, not 15.0`,
                  options: [
                    'print(10 + 20 / 2)',
                    'print((10 + 20) / 2)',
                    'print(10 + 20 // 2)',
                    'print(10 + (20 / 2))',
                  ],
                  answerIndex: 1,
                  hint: 'Division runs before addition — wrap the sum in parentheses.',
                  solution: 'print((10 + 20) / 2) → 15.0. Parentheses force the addition to happen first.',
                },
                {
                  id: 't4',
                  kind: 'fix-bug',
                  title: 'Fix the wrong name',
                  prompt: 'This raises a NameError. Pick the line that counts the letters.',
                  code: `word = "robot"
print(length(word))   # NameError`,
                  options: [
                    'print(length(word))',
                    'print(len(word))',
                    'print(word.length)',
                    'print(count(word))',
                  ],
                  answerIndex: 1,
                  hint: 'Python’s built-in for size is len().',
                  solution: 'print(len(word)) → 5. There is no length() built-in in Python.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Why does `"Score: " + 90` fail?',
                  options: [
                    'You cannot add a string and an int directly',
                    '90 is too large',
                    'Strings cannot be printed',
                    'The quotes are wrong',
                  ],
                  answerIndex: 0,
                  feedbackCorrect: 'Exactly — convert with str(90) or use an f-string.',
                  feedbackWrong: 'The issue is mixing types: a str and an int cannot be added.',
                },
              ],
            },
            {
              id: 'py-basics-check',
              name: 'Basics check',
              type: 'quiz',
              xp: 75,
              estMinutes: 8,
              intro: 'A checkpoint on types, operators and strings before you face the boss.',
              body: [
                {
                  kind: 'p',
                  text: 'Trace the code in your head — that mental execution is exactly the skill you are building.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — mix the operators',
                  prompt: 'Combine floor division, modulo and len(). Type the printed line.',
                  code: `x = 10
print(x // 3, x % 3, len("robot"))`,
                  answers: ['3 1 5'],
                  placeholder: 'three numbers',
                  hint: '10 // 3 = 3, 10 % 3 = 1, len("robot") = 5.',
                  solution: 'It prints: 3 1 5.',
                },
                {
                  id: 't2',
                  kind: 'predict-output',
                  title: 'Level up — string tricks',
                  prompt: 'Type exactly what prints.',
                  code: `name = "Sam"
print(f"{name[0]}-{len(name)}")`,
                  answers: ['S-3'],
                  placeholder: 'like X-9',
                  hint: 'name[0] is the first letter; len(name) is 3.',
                  solution: 'It prints: S-3 — first letter S, then the length 3.',
                },
                {
                  id: 't3',
                  kind: 'fix-bug',
                  title: 'Boss of this planet — print it safely',
                  prompt: 'Pick the line that prints exactly: Items: 3',
                  code: `count = 3
print("Items: " + count)   # TypeError`,
                  options: [
                    'print("Items: " + count)',
                    'print(f"Items: {count}")',
                    'print("Items: " count)',
                    'print("Items: " - count)',
                  ],
                  answerIndex: 1,
                  hint: 'An f-string inserts the number without a str + int crash.',
                  solution: 'print(f"Items: {count}") → Items: 3.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Which value is a bool?',
                  options: ['"True"', 'True', '1', '"yes"'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — the bare keyword True is a boolean; "True" is text.',
                  feedbackWrong: 'Quotes make text. The bare keyword True is the boolean.',
                },
                {
                  id: 'q2',
                  prompt: 'What does `10 // 3` evaluate to?',
                  options: ['3.33', '3', '1', '4'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — floor division drops the remainder, giving 3.',
                  feedbackWrong: '// is floor division: it drops the remainder, so 3.',
                },
              ],
            },
            {
              id: 'py-basics-boss',
              name: 'Basics boss',
              type: 'boss',
              xp: 200,
              estMinutes: 13,
              intro: 'A four-part gauntlet combining every basics skill. Clear it to open "Control flow & functions".',
              body: [
                {
                  kind: 'p',
                  text: 'Numbers, f-strings and type-safe printing all in one place. Take them one challenge at a time.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Challenge 1 — the hypotenuse',
                  prompt: 'Raising to the 0.5 power is a square root. Type what prints.',
                  code: `a = 4
b = 3
print((a**2 + b**2) ** 0.5)`,
                  answers: ['5.0', '5'],
                  placeholder: 'a number',
                  hint: '16 + 9 = 25, and 25 ** 0.5 is √25.',
                  solution: 'It prints 5.0 — 16 + 9 = 25, and 25 ** 0.5 = 5.0.',
                },
                {
                  id: 't2',
                  kind: 'fill-blank',
                  title: 'Challenge 2 — compute in an f-string',
                  prompt: 'Fill the blank so it prints "Area is 12" by computing, not hard-coding.',
                  code: `w, h = 3, 4
print(f"Area is ▢")`,
                  answers: ['{w*h}', '{w * h}', '{h*w}', '{h * w}'],
                  placeholder: '{ ... }',
                  hint: 'Put an expression inside the braces: {w*h}.',
                  solution: 'f"Area is {w*h}" → Area is 12. Expressions inside { } are evaluated.',
                },
                {
                  id: 't3',
                  kind: 'fix-bug',
                  title: 'Challenge 3 — print it safely',
                  prompt: 'Pick the line that prints exactly: Level 2 unlocked!',
                  code: `print("Level " + 2 + " unlocked!")   # crashes`,
                  options: [
                    'print("Level " + 2 + " unlocked!")',
                    'print(f"Level {2} unlocked!")',
                    'print("Level {2} unlocked!")',
                    'print("Level 2" unlocked!)',
                  ],
                  answerIndex: 1,
                  hint: 'An f-string inserts the number without a str + int crash.',
                  solution: 'print(f"Level {2} unlocked!") — the f-string inserts 2 safely.',
                },
                {
                  id: 't4',
                  kind: 'build-it',
                  title: 'Challenge 4 — rectangle report',
                  prompt: 'Write a few lines that report a rectangle’s area and perimeter, then confirm each requirement.',
                  requirements: [
                    'Uses two number variables w and h',
                    'Computes area as w * h',
                    'Computes perimeter as 2 * (w + h)',
                    'Prints both with an f-string (no str + int crash)',
                  ],
                  starter: `w = 6
h = 4`,
                  hint: 'area = w * h, perimeter = 2 * (w + h), then print(f"...{area}...{perimeter}").',
                  solution: `w = 6
h = 4
area = w * h
perimeter = 2 * (w + h)
print(f"Area {area}, perimeter {perimeter}")`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What prints? `x = 5; print(x > 3 and x < 10)`',
                  options: ['True', 'False', '5', 'error'],
                  answerIndex: 0,
                  feedbackCorrect: 'Correct — both 5 > 3 and 5 < 10 are True.',
                  feedbackWrong: '5 > 3 is True and 5 < 10 is True, so `and` yields True.',
                },
              ],
            },
          ],
        },
        // -------------------------------------------------------------
        // SYSTEM — Control flow & functions
        // -------------------------------------------------------------
        {
          id: 'control-flow',
          name: 'Control flow & functions',
          blurb: 'Make code decide, repeat, and be reused.',
          planets: [
            {
              id: 'py-ifelse',
              name: 'If / else',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'Conditionals let a program choose a path. Only the first matching branch runs.',
              body: [
                {
                  kind: 'p',
                  text: '`if` runs its block when the condition is True; `elif` adds more cases; `else` catches the rest. Indentation (4 spaces) marks what is inside.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `score = 82
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
else:
    print("C")`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — which branch?',
                  prompt: 'Which single branch runs for score = 82? Type what prints.',
                  code: `score = 82
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
else:
    print("C")`,
                  answers: ['B'],
                  placeholder: 'one letter',
                  hint: '82 is not ≥ 90, but it is ≥ 80.',
                  solution: 'It prints B — the first True branch (score >= 80) wins.',
                },
                {
                  id: 't2',
                  kind: 'fill-blank',
                  title: 'Level up — catch the rest',
                  prompt: 'Fill the blank so odd numbers print "odd".',
                  code: `n = 7
if n % 2 == 0:
    print("even")
▢:
    print("odd")`,
                  options: ['else', 'elif', 'otherwise', 'if not'],
                  answers: ['else'],
                  hint: 'One keyword catches every remaining case.',
                  solution: 'else: — it runs when the if condition is False. 7 is odd → prints odd.',
                },
                {
                  id: 't3',
                  kind: 'predict-output',
                  title: 'Boss of this planet — nested choice',
                  prompt: 'Trace the nested ifs and type what prints.',
                  code: `x = 5
if x > 0:
    if x > 10:
        print("big")
    else:
        print("small")`,
                  answers: ['small'],
                  placeholder: 'one word',
                  hint: 'x > 0 is True, but x > 10 is False.',
                  solution: 'It prints: small — the outer if passes, so the inner else runs.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'With `score = 90`, which grade prints?',
                  options: ['A', 'B', 'C', 'nothing'],
                  answerIndex: 0,
                  feedbackCorrect: 'Correct — 90 >= 90 is True, so the first branch wins.',
                  feedbackWrong: 'The first True branch runs: 90 >= 90 gives "A".',
                },
              ],
            },
            {
              id: 'py-loops',
              name: 'Loops',
              type: 'lesson',
              xp: 50,
              estMinutes: 10,
              intro: 'Loops repeat work. `for` walks a sequence; `range(n)` gives 0…n-1.',
              body: [
                {
                  kind: 'p',
                  text: 'A common pattern is to accumulate a running total inside the loop, updating a variable each pass. `range(a, b)` counts from a up to (but not including) b.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `total = 0
for i in range(4):
    total = total + i`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — a running total',
                  prompt: 'The loop adds 0,1,2,3 to total. Type the final printed value.',
                  code: `total = 0
for i in range(4):
    total = total + i
print(total)`,
                  answers: ['6'],
                  placeholder: 'a number',
                  hint: 'range(4) is 0,1,2,3 — add them up.',
                  solution: 'It prints 6 — 0 + 1 + 2 + 3 = 6.',
                },
                {
                  id: 't2',
                  kind: 'predict-output',
                  title: 'Level up — sum of squares',
                  prompt: 'The loop adds each i·i for i in 1,2,3. Type the printed total.',
                  code: `s = 0
for i in range(1, 4):
    s += i * i
print(s)`,
                  answers: ['14'],
                  placeholder: 'a number',
                  hint: '1×1 + 2×2 + 3×3.',
                  solution: 'It prints 14 — 1 + 4 + 9 = 14.',
                },
                {
                  id: 't3',
                  kind: 'fill-blank',
                  title: 'Boss of this planet — sum 1..100',
                  prompt: 'Fill the blank so total becomes 5050 (the sum of 1 to 100).',
                  code: `total = 0
for i in range(1, ▢):
    total += i
print(total)   # 5050`,
                  answers: ['101'],
                  placeholder: 'a number',
                  hint: 'range stops one BEFORE its end value, so to include 100 you need…',
                  solution: 'range(1, 101) — the end is exclusive, so 101 is needed to include 100.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'How many times does `for i in range(5):` run its body?',
                  options: ['4', '5', '6', 'forever'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — range(5) yields 0,1,2,3,4 — five iterations.',
                  feedbackWrong: 'range(5) produces 0 through 4 — five iterations.',
                },
              ],
            },
            {
              id: 'py-functions',
              name: 'Functions',
              type: 'lesson',
              xp: 50,
              estMinutes: 11,
              intro: 'A function packages code under a name and hands back a value with `return`.',
              body: [
                {
                  kind: 'p',
                  text: 'Define with `def`, list parameters in parentheses, and use `return` to send a result back. A parameter can have a default. A function with no return gives back `None`.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `def area(w, h):
    return w * h

print(area(3, 4))   # 12`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'fill-blank',
                  title: 'Warm-up — complete the function',
                  prompt: 'Fill the blank line so area(3, 4) prints 12.',
                  code: `def area(w, h):
    ▢

print(area(3, 4))`,
                  answers: ['return w * h', 'return w*h', 'return h * w', 'return h*w'],
                  placeholder: 'return ...',
                  hint: 'Hand the product back to the caller with return.',
                  solution: 'return w * h — without a return the function would give back None.',
                },
                {
                  id: 't2',
                  kind: 'predict-output',
                  title: 'Level up — default arguments',
                  prompt: 'greet is called with one argument. Type what prints.',
                  code: `def greet(name, greeting="Hi"):
    return f"{greeting}, {name}"

print(greet("Ada"))`,
                  answers: ['Hi, Ada', 'Hi Ada'],
                  placeholder: 'a greeting',
                  hint: 'No greeting was passed, so the default "Hi" is used.',
                  solution: 'It prints: Hi, Ada — the default greeting fills in.',
                },
                {
                  id: 't3',
                  kind: 'build-it',
                  title: 'Boss of this planet — write is_even',
                  prompt: 'Write a function is_even(n) that returns True for even numbers, then confirm each requirement.',
                  requirements: [
                    'Defined with def is_even(n):',
                    'Returns a boolean (True / False)',
                    'is_even(10) returns True',
                    'is_even(7) returns False',
                  ],
                  hint: 'return n % 2 == 0 hands back True/False directly.',
                  solution: `def is_even(n):
    return n % 2 == 0

print(is_even(10))  # True
print(is_even(7))   # False`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What does a function return if it has no `return` statement?',
                  options: ['0', 'None', 'an error', 'the last line'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — with no return, Python hands back None.',
                  feedbackWrong: 'A function with no return gives back None.',
                },
              ],
            },
            {
              id: 'py-collections',
              name: 'Lists & dictionaries',
              type: 'lesson',
              xp: 50,
              estMinutes: 11,
              intro: 'Lists hold ordered items; dictionaries map keys to values. Both are everywhere in data work.',
              body: [
                {
                  kind: 'p',
                  text: 'Lists use `[ ]`, grow with `.append()`, index from 0, and can be sliced with `[a:b]`. Dictionaries use `{ }` and look items up by key. `len()` counts either.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `planets = ["Mercury", "Venus", "Earth"]
planets.append("Mars")
print(planets[3], len(planets))`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — append & length',
                  prompt: 'After appending "Mars", what does the print show?',
                  code: `planets = ["Mercury", "Venus", "Earth"]
planets.append("Mars")
print(planets[3], len(planets))`,
                  answers: ['Mars 4'],
                  placeholder: 'word number',
                  hint: 'append adds Mars at index 3, making the length 4.',
                  solution: 'It prints: Mars 4 — Mars sits at index 3 and the list now has 4 items.',
                },
                {
                  id: 't2',
                  kind: 'predict-output',
                  title: 'Level up — dictionaries',
                  prompt: 'Type exactly what prints.',
                  code: `scores = {"a": 90, "b": 80}
scores["c"] = 70
print(scores["b"], len(scores))`,
                  answers: ['80 3'],
                  placeholder: 'value count',
                  hint: 'Look up "b", then count the keys after adding "c".',
                  solution: 'It prints: 80 3 — scores["b"] is 80, and there are now 3 keys.',
                },
                {
                  id: 't3',
                  kind: 'predict-output',
                  title: 'Boss of this planet — slicing',
                  prompt: 'A slice takes items from the start index up to (not including) the end. Type what prints.',
                  code: `nums = [10, 20, 30, 40]
print(nums[1:3])`,
                  answers: ['[20, 30]', '[20,30]'],
                  placeholder: 'a list',
                  hint: 'Indices 1 and 2 — the end index 3 is excluded.',
                  solution: 'It prints: [20, 30] — positions 1 and 2, stopping before 3.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'How do you add "Mars" to the end of a list called `planets`?',
                  options: ['planets.add("Mars")', 'planets.append("Mars")', 'planets + "Mars"', 'planets["Mars"]'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — .append() adds a single item to the end.',
                  feedbackWrong: 'Lists grow with .append(), not .add().',
                },
              ],
            },
            {
              id: 'py-guessing-game',
              name: 'Number-guessing game',
              type: 'project',
              xp: 150,
              estMinutes: 12,
              intro: 'Combine variables, loops, conditionals and input into a small but complete program.',
              body: [
                {
                  kind: 'p',
                  text: 'The game picks a secret number and loops, giving "higher"/"lower" hints until the guess is right. Every skill so far shows up here.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'fill-blank',
                  title: 'Warm-up — the loop condition',
                  prompt: 'Fill the blank so the loop keeps going until the guess matches.',
                  code: `while guess ▢ secret:
    guess = int(input("Guess: "))`,
                  options: ['!=', '==', '>', '<'],
                  answers: ['!='],
                  hint: 'Loop WHILE the guess is not equal to the secret.',
                  solution: 'Use != : keep looping while the guess is not the secret.',
                },
                {
                  id: 't2',
                  kind: 'reorder',
                  title: 'Order the game logic',
                  prompt: 'Arrange these steps into the correct order for the game.',
                  steps: [
                    'secret = random.randint(1, 20)',
                    'guess = int(input("Guess: "))',
                    'while guess != secret:',
                    'print "Higher"/"Lower", then read a new guess',
                    'print("You got it!")',
                  ],
                  hint: 'Pick the secret first; loop while the guess is wrong; celebrate last.',
                  solution: 'Set the secret → read a guess → loop while wrong (hint + re-read) → print success.',
                },
                {
                  id: 't3',
                  kind: 'build-it',
                  title: 'Build & run it',
                  prompt: 'Write the full game in your own editor and play it, then confirm each requirement.',
                  requirements: [
                    'Picks a secret number with random.randint(1, 20)',
                    'Reads a guess and converts it with int()',
                    'Loops until the guess equals the secret',
                    'Prints a "Higher"/"Lower" hint on each wrong guess',
                    'Prints a success message when correct',
                  ],
                  starter: `import random
secret = random.randint(1, 20)`,
                  hint: 'Use a while loop with the condition guess != secret.',
                  solution: `import random

secret = random.randint(1, 20)
guess = None
while guess != secret:
    guess = int(input("Guess (1-20): "))
    if guess < secret:
        print("Higher!")
    elif guess > secret:
        print("Lower!")
print("You got it! The number was", secret)`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Why wrap `input(...)` in `int(...)`?',
                  options: [
                    'To make it faster',
                    'input() returns text; we need a number to compare',
                    'To round the number',
                    'It is optional decoration',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Exactly — input() gives a string, so int() lets us compare numerically.',
                  feedbackWrong: 'input() returns a str; int() converts it so the comparison works.',
                },
              ],
            },
            {
              id: 'py-control-boss',
              name: 'Control flow boss',
              type: 'boss',
              xp: 200,
              estMinutes: 14,
              intro: 'Loops and functions together, four ways. Beat it to unlock the Machine Learning galaxy.',
              body: [
                {
                  kind: 'p',
                  text: 'Trace each snippet step by step. The last two challenges ask you to build working code yourself.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Challenge 1 — sum the evens',
                  prompt: 'The function adds only even numbers. Type what prints.',
                  code: `def total(nums):
    s = 0
    for n in nums:
        if n % 2 == 0:
            s = s + n
    return s

print(total([1, 2, 3, 4, 5, 6]))`,
                  answers: ['12'],
                  placeholder: 'a number',
                  hint: 'Keep only the evens: 2 + 4 + 6.',
                  solution: 'It prints 12 — the if keeps only evens, so 2 + 4 + 6 = 12.',
                },
                {
                  id: 't2',
                  kind: 'fill-blank',
                  title: 'Challenge 2 — the vowel test',
                  prompt: 'Fill the blank so the loop counts vowels.',
                  code: `def count_vowels(word):
    n = 0
    for ch in word:
        if ch in ▢:
            n = n + 1
    return n`,
                  answers: ['"aeiou"', "'aeiou'", 'aeiou'],
                  placeholder: 'a string of vowels',
                  hint: 'Check membership against a string of vowels, e.g. "aeiou".',
                  solution: 'if ch in "aeiou": — `in` tests whether the character is one of the vowels.',
                },
                {
                  id: 't3',
                  kind: 'build-it',
                  title: 'Challenge 3 — write count_vowels end to end',
                  prompt: 'Write count_vowels(word) yourself and test it, then confirm each requirement.',
                  requirements: [
                    'Loops over each character in the word',
                    'Counts characters that are vowels (a, e, i, o, u)',
                    'Returns the total count',
                    'count_vowels("galaxy") returns 3',
                  ],
                  hint: 'Start a counter at 0 and add 1 whenever ch is in "aeiou".',
                  solution: `def count_vowels(word):
    n = 0
    for ch in word:
        if ch in "aeiou":
            n = n + 1
    return n

print(count_vowels("galaxy"))  # 3`,
                },
                {
                  id: 't4',
                  kind: 'build-it',
                  title: 'Challenge 4 — FizzBuzz',
                  prompt: 'The classic interview task. Write FizzBuzz for 1 to 15, then confirm each requirement.',
                  requirements: [
                    'Loops over the numbers 1 to 15',
                    'Prints "Fizz" when the number is divisible by 3',
                    'Prints "Buzz" when divisible by 5',
                    'Prints "FizzBuzz" when divisible by both 3 and 5',
                    'Otherwise prints the number itself',
                  ],
                  hint: 'Check the both-case (divisible by 15) FIRST, then 3, then 5, else the number.',
                  solution: `for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'For a list of 6 items, how many times does the loop body run?',
                  options: ['3', '6', '5', 'once'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — the loop visits all 6 items; the if only filters what gets added.',
                  feedbackWrong: 'The loop visits every item — 6 times; the if just decides whether to add.',
                },
              ],
            },
          ],
        },
        // -------------------------------------------------------------
        // SYSTEM — Pythonic essentials
        // -------------------------------------------------------------
        {
          id: 'python-essentials',
          name: 'Pythonic essentials',
          blurb: 'The idioms and safety nets real Python code relies on.',
          planets: [
            {
              id: 'py-while',
              name: 'While loops & control',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'A while loop repeats as long as a condition stays True — perfect when you don’t know the count in advance.',
              body: [
                {
                  kind: 'p',
                  text: '`while condition:` runs until the condition is False. `break` exits the loop early; `continue` skips to the next pass. Always change something inside, or it loops forever.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `n = 3
while n > 0:
    print(n)
    n -= 1`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — count down and add',
                  prompt: 'The loop adds 5,4,3,2,1 into total. Type the final printed value.',
                  code: `total = 0
n = 5
while n > 0:
    total += n
    n -= 1
print(total)`,
                  answers: ['15'],
                  placeholder: 'a number',
                  hint: '5 + 4 + 3 + 2 + 1.',
                  solution: 'It prints 15 — the loop sums 5 down to 1.',
                },
                {
                  id: 't2',
                  kind: 'fill-blank',
                  title: 'Level up — stop early',
                  prompt: 'Fill the blank so the loop stops the moment n reaches 5.',
                  code: `n = 0
while True:
    n += 1
    if n == 5:
        ▢
print(n)`,
                  options: ['break', 'continue', 'return', 'pass'],
                  answers: ['break'],
                  hint: 'One keyword exits the loop immediately.',
                  solution: 'break — it leaves the loop as soon as n is 5, so it prints 5.',
                },
                {
                  id: 't3',
                  kind: 'predict-output',
                  title: 'Boss of this planet — skip the evens',
                  prompt: 'continue skips the rest of the current pass. Type the final printed value.',
                  code: `total = 0
for n in range(1, 6):
    if n % 2 == 0:
        continue
    total += n
print(total)`,
                  answers: ['9'],
                  placeholder: 'a number',
                  hint: 'Only the odds get added: 1 + 3 + 5.',
                  solution: 'It prints 9 — continue skips 2 and 4, so 1 + 3 + 5 = 9.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What does `break` do inside a loop?',
                  options: [
                    'Exits the loop immediately',
                    'Skips to the next iteration',
                    'Restarts the loop',
                    'Nothing',
                  ],
                  answerIndex: 0,
                  feedbackCorrect: 'Right — break leaves the loop entirely; continue is the one that skips ahead.',
                  feedbackWrong: 'break exits the whole loop. (continue is what skips to the next pass.)',
                },
              ],
            },
            {
              id: 'py-comprehensions',
              name: 'List comprehensions',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'A list comprehension builds a list in one readable line — the most Pythonic idiom you’ll use daily.',
              body: [
                {
                  kind: 'p',
                  text: '`[expr for item in iterable if condition]` maps each item, optionally filtering. It replaces a for-loop that keeps calling `.append()`.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `squares = [n * n for n in range(5)]
# [0, 1, 4, 9, 16]`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — map each item',
                  prompt: 'Type exactly what prints.',
                  code: `print([n * 2 for n in range(4)])`,
                  answers: ['[0, 2, 4, 6]', '[0,2,4,6]'],
                  placeholder: 'a list',
                  hint: 'range(4) is 0,1,2,3 — double each.',
                  solution: 'It prints: [0, 2, 4, 6].',
                },
                {
                  id: 't2',
                  kind: 'fill-blank',
                  title: 'Level up — add a filter',
                  prompt: 'Fill the blank so the list keeps only the even numbers.',
                  code: `evens = [n for n in range(10) if n ▢ 2 == 0]`,
                  options: ['%', '//', '/', '**'],
                  answers: ['%'],
                  hint: 'Even means the remainder after dividing by 2 is 0.',
                  solution: 'Use %: [n for n in range(10) if n % 2 == 0] → [0, 2, 4, 6, 8].',
                },
                {
                  id: 't3',
                  kind: 'predict-output',
                  title: 'Boss of this planet — map and filter',
                  prompt: 'Keep only the two-letter words, then upper-case them. Type what prints.',
                  code: `words = ["ai", "ml", "data", "x"]
print([w.upper() for w in words if len(w) == 2])`,
                  answers: ["['AI', 'ML']", "['AI','ML']"],
                  placeholder: 'a list of words',
                  hint: 'Only "ai" and "ml" have length 2.',
                  solution: "It prints: ['AI', 'ML'] — the filter keeps 2-letter words, then .upper() shouts them.",
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What does `[n * n for n in range(3)]` produce?',
                  options: ['[0, 1, 4]', '[1, 4, 9]', '[0, 1, 2]', '9'],
                  answerIndex: 0,
                  feedbackCorrect: 'Right — range(3) is 0,1,2, and their squares are 0,1,4.',
                  feedbackWrong: 'range(3) gives 0,1,2; squaring each gives [0, 1, 4].',
                },
              ],
            },
            {
              id: 'py-tuples-sets',
              name: 'Tuples & sets',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'Tuples are fixed, ordered groups (great for returning several values); sets are unordered collections of unique items.',
              body: [
                {
                  kind: 'p',
                  text: 'A tuple uses `( )` and can’t be changed; you can unpack it: `x, y = point`. A set uses `{ }` and automatically drops duplicates. `in` tests membership quickly.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `point = (3, 4)
x, y = point          # unpack
unique = {1, 2, 2, 3} # {1, 2, 3}`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — sets drop duplicates',
                  prompt: 'A set keeps only unique items. Type what prints.',
                  code: `nums = {1, 2, 2, 3, 3, 3}
print(len(nums))`,
                  answers: ['3'],
                  placeholder: 'a number',
                  hint: 'Duplicates collapse — how many distinct values are there?',
                  solution: 'It prints 3 — only 1, 2 and 3 survive.',
                },
                {
                  id: 't2',
                  kind: 'fill-blank',
                  title: 'Level up — return two values',
                  prompt: 'Fill the blank so the function returns both the min and the max (as a tuple).',
                  code: `def min_max(nums):
    return ▢

low, high = min_max([4, 1, 9])`,
                  answers: ['min(nums), max(nums)', '(min(nums), max(nums))'],
                  placeholder: 'min..., max...',
                  hint: 'Return two values separated by a comma — that makes a tuple.',
                  solution: 'return min(nums), max(nums) — Python packs them into a tuple you can unpack.',
                },
                {
                  id: 't3',
                  kind: 'predict-output',
                  title: 'Boss of this planet — index a tuple',
                  prompt: 'Tuples index just like lists. Type what prints.',
                  code: `a = (10, 20, 30)
print(a[1], len(a))`,
                  answers: ['20 3'],
                  placeholder: 'value count',
                  hint: 'a[1] is the second item; len counts all three.',
                  solution: 'It prints: 20 3 — index 1 is 20, and the tuple has 3 items.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Which statement about tuples is TRUE?',
                  options: [
                    'They can be changed after creation',
                    'They cannot be changed (immutable)',
                    'They automatically remove duplicates',
                    'They use square brackets',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — tuples are immutable; sets are the ones that drop duplicates.',
                  feedbackWrong: 'Tuples are immutable (unchangeable). Sets remove duplicates; lists use [ ].',
                },
              ],
            },
            {
              id: 'py-dict-depth',
              name: 'Dictionaries in depth',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'Beyond storing key→value, dictionaries shine when you iterate them and look things up safely.',
              body: [
                {
                  kind: 'p',
                  text: '`d.get(key, default)` avoids a crash when a key is missing. `d.values()` and `d.items()` let you loop over the contents. `key in d` tests membership.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `prices = {"pen": 2, "book": 8}
print(prices.get("cup", 0))   # 0 — safe default`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — a safe lookup',
                  prompt: '"cup" is not a key. Type what .get returns.',
                  code: `prices = {"pen": 2, "book": 8}
print(prices.get("cup", 0))`,
                  answers: ['0'],
                  placeholder: 'a number',
                  hint: 'Missing key → the default you passed.',
                  solution: 'It prints 0 — the default is returned instead of crashing.',
                },
                {
                  id: 't2',
                  kind: 'predict-output',
                  title: 'Level up — total the values',
                  prompt: 'Sum every value in the dict. Type the printed total.',
                  code: `prices = {"pen": 2, "book": 8, "bag": 5}
total = 0
for cost in prices.values():
    total += cost
print(total)`,
                  answers: ['15'],
                  placeholder: 'a number',
                  hint: '2 + 8 + 5.',
                  solution: 'It prints 15 — .values() yields 2, 8, 5.',
                },
                {
                  id: 't3',
                  kind: 'fill-blank',
                  title: 'Boss of this planet — count letters',
                  prompt: 'Fill the blank (the default) so this counts how often each letter appears.',
                  code: `counts = {}
for ch in "banana":
    counts[ch] = counts.get(ch, ▢) + 1
print(counts["a"])`,
                  options: ['0', '1', 'None', 'ch'],
                  answers: ['0'],
                  hint: 'The first time a letter appears there is no count yet — start from 0.',
                  solution: 'Use 0: the classic counting idiom. "banana" has 3 a’s, so it prints 3.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What does `d.get("x", 0)` return if "x" is not in d?',
                  options: ['an error', '0', 'None', '"x"'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — the default 0 is returned safely.',
                  feedbackWrong: 'With a default given, .get returns that default (0) instead of crashing.',
                },
              ],
            },
            {
              id: 'py-errors',
              name: 'Error handling',
              type: 'practice',
              xp: 75,
              estMinutes: 10,
              intro: 'Real programs meet bad input. try/except lets your code recover instead of crashing.',
              body: [
                {
                  kind: 'p',
                  text: '`try:` runs risky code; `except SomeError:` handles the failure. Catch specific errors (like `ValueError` or `ZeroDivisionError`) rather than everything.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `try:
    n = int("abc")
except ValueError:
    n = 0
print(n)   # 0`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — recover from divide-by-zero',
                  prompt: 'The division fails, so the except runs. Type what prints.',
                  code: `try:
    x = 10 / 0
except ZeroDivisionError:
    x = -1
print(x)`,
                  answers: ['-1', '−1'],
                  placeholder: 'a number',
                  hint: 'Dividing by zero triggers the except block.',
                  solution: 'It prints -1 — the except catches the ZeroDivisionError and sets x to -1.',
                },
                {
                  id: 't2',
                  kind: 'fill-blank',
                  title: 'Level up — the keyword',
                  prompt: 'Fill the blank with the keyword that handles the error.',
                  code: `try:
    n = int("12x")
▢ ValueError:
    n = 0`,
                  options: ['except', 'catch', 'else', 'finally'],
                  answers: ['except'],
                  hint: 'Python does not use "catch".',
                  solution: 'except ValueError: — this block runs when a ValueError happens.',
                },
                {
                  id: 't3',
                  kind: 'predict-output',
                  title: 'Applied — a safe divide',
                  prompt: 'Type exactly what prints (two values).',
                  code: `def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "undefined"

print(safe_div(6, 2), safe_div(6, 0))`,
                  answers: ['3.0 undefined'],
                  placeholder: 'value value',
                  hint: '6 / 2 works; 6 / 0 hits the except.',
                  solution: 'It prints: 3.0 undefined — the second call is caught and returns "undefined".',
                },
                {
                  id: 't4',
                  kind: 'build-it',
                  title: 'Boss of this planet — write to_int',
                  prompt: 'Write to_int(s) that returns the integer value of s, or 0 if it isn’t a number. Confirm each requirement.',
                  requirements: [
                    'Uses try / except',
                    'to_int("42") returns 42',
                    'to_int("hi") returns 0 (no crash)',
                    'Catches ValueError specifically',
                  ],
                  hint: 'Try int(s); on ValueError, return 0.',
                  solution: `def to_int(s):
    try:
        return int(s)
    except ValueError:
        return 0

print(to_int("42"))  # 42
print(to_int("hi"))  # 0`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Why catch a specific error like ValueError instead of catching everything?',
                  options: [
                    'It runs faster',
                    'So you don’t accidentally hide unrelated bugs',
                    'It is required syntax',
                    'To delete the error',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — a blanket except can swallow bugs you actually wanted to see.',
                  feedbackWrong: 'Catching everything hides unrelated bugs; catch the specific error you expect.',
                },
              ],
            },
            {
              id: 'py-essentials-boss',
              name: 'Essentials boss',
              type: 'boss',
              xp: 200,
              estMinutes: 14,
              intro: 'Comprehensions, dicts and error handling in one gauntlet. Clear it to reach Python for data.',
              body: [
                {
                  kind: 'p',
                  text: 'Each challenge uses a different idiom from this system. The last one you build yourself.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Challenge 1 — comprehension filter',
                  prompt: 'Type exactly what prints.',
                  code: `nums = [1, 2, 3, 4, 5, 6]
print([n for n in nums if n % 2 == 0])`,
                  answers: ['[2, 4, 6]', '[2,4,6]'],
                  placeholder: 'a list',
                  hint: 'Keep only the evens.',
                  solution: 'It prints: [2, 4, 6].',
                },
                {
                  id: 't2',
                  kind: 'fill-blank',
                  title: 'Challenge 2 — count letters',
                  prompt: 'Fill the blank so the counter increases each time.',
                  code: `counts = {}
for ch in "mississippi":
    counts[ch] = counts.get(ch, 0) ▢ 1
print(counts["s"])`,
                  options: ['+', '-', '*', '/'],
                  answers: ['+'],
                  hint: 'You want to add one to the running count.',
                  solution: 'Use +: it counts each letter, so "s" (which appears 4 times) prints 4.',
                },
                {
                  id: 't3',
                  kind: 'predict-output',
                  title: 'Challenge 3 — safe operation',
                  prompt: 'Type exactly what prints (two values).',
                  code: `def safe(a, b):
    try:
        return a // b
    except ZeroDivisionError:
        return 0

print(safe(9, 2), safe(9, 0))`,
                  answers: ['4 0'],
                  placeholder: 'value value',
                  hint: '9 // 2 is 4; 9 // 0 is caught and returns 0.',
                  solution: 'It prints: 4 0 — floor division then the caught divide-by-zero.',
                },
                {
                  id: 't4',
                  kind: 'build-it',
                  title: 'Challenge 4 — squares of the odds',
                  prompt: 'Write a one-line comprehension that squares only the odd numbers, then confirm each requirement.',
                  requirements: [
                    'Uses a list comprehension (square brackets)',
                    'Keeps only odd numbers (n % 2 == 1)',
                    'Squares each kept number',
                    'For nums = [1, 2, 3, 4, 5] the result is [1, 9, 25]',
                  ],
                  hint: '[n * n for n in nums if n % 2 == 1].',
                  solution: `nums = [1, 2, 3, 4, 5]
result = [n * n for n in nums if n % 2 == 1]
print(result)  # [1, 9, 25]`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'A list comprehension `[n for n in data if cond]` is a compact form of…',
                  options: [
                    'a while loop',
                    'a for-loop that appends to a list',
                    'a function definition',
                    'a dictionary',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — it replaces building a list with a for-loop and .append().',
                  feedbackWrong: 'It is shorthand for a for-loop that appends matching items to a new list.',
                },
              ],
            },
          ],
        },
        // -------------------------------------------------------------
        // SYSTEM — Python for data
        // -------------------------------------------------------------
        {
          id: 'python-for-data',
          name: 'Python for data',
          blurb: 'NumPy arrays and Pandas DataFrames — the on-ramp to machine learning.',
          planets: [
            {
              id: 'py-imports',
              name: 'Modules & imports',
              type: 'lesson',
              xp: 50,
              estMinutes: 8,
              intro: 'Python’s power comes from its libraries. import brings them in; the data world runs on numpy and pandas.',
              body: [
                {
                  kind: 'p',
                  text: '`import math` then use `math.sqrt(9)`. `from math import sqrt` imports just that name. Data code aliases libraries: `import numpy as np`, `import pandas as pd`.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `import math
print(math.sqrt(16))   # 4.0

import numpy as np      # np is the standard alias`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — use a module',
                  prompt: 'Type what prints.',
                  code: `import math
print(math.sqrt(81))`,
                  answers: ['9.0', '9'],
                  placeholder: 'a number',
                  hint: 'The square root of 81.',
                  solution: 'It prints 9.0 — math.sqrt returns a float.',
                },
                {
                  id: 't2',
                  kind: 'fill-blank',
                  title: 'Level up — the standard alias',
                  prompt: 'Fill the blank with the alias everyone uses for numpy.',
                  code: `import numpy as ▢`,
                  options: ['np', 'numpy', 'n', 'npy'],
                  answers: ['np'],
                  hint: 'Two letters — you will see it in every ML notebook.',
                  solution: 'import numpy as np — the universal convention.',
                },
                {
                  id: 't3',
                  kind: 'fix-bug',
                  title: 'Boss of this planet — fix the call',
                  prompt: 'This raises a NameError because sqrt was not imported by name. Pick the line that works.',
                  code: `import math
print(sqrt(25))   # NameError`,
                  options: [
                    'print(sqrt(25))',
                    'print(math.sqrt(25))',
                    'print(math sqrt(25))',
                    'print(Math.sqrt(25))',
                  ],
                  answerIndex: 1,
                  hint: 'You imported the whole module, so reach in with math.<name>.',
                  solution: 'print(math.sqrt(25)) → 5.0. With `import math`, call functions as math.sqrt.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What does `import pandas as pd` let you write?',
                  options: ['pandas.read_csv(...)', 'pd.read_csv(...)', 'read_csv(...)', 'import.read_csv(...)'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — the alias pd stands in for pandas everywhere.',
                  feedbackWrong: 'The alias lets you write pd.read_csv(...) instead of pandas.read_csv(...).',
                },
              ],
            },
            {
              id: 'py-numpy',
              name: 'NumPy arrays',
              type: 'lesson',
              xp: 50,
              estMinutes: 10,
              intro: 'NumPy arrays are fast, math-ready lists of numbers — the container every ML library speaks.',
              body: [
                {
                  kind: 'p',
                  text: '`np.array([...])` makes an array. Math applies to every element at once (vectorised): `a * 2` doubles all of them. `.sum()`, `.mean()` and `.shape` summarise it.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `import numpy as np
a = np.array([1, 2, 3])
print(a * 2)     # [2 4 6]
print(a.sum())   # 6`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Warm-up — sum an array',
                  prompt: 'Type what prints.',
                  code: `import numpy as np
a = np.array([1, 2, 3, 4])
print(a.sum())`,
                  answers: ['10'],
                  placeholder: 'a number',
                  hint: '1 + 2 + 3 + 4.',
                  solution: 'It prints 10.',
                },
                {
                  id: 't2',
                  kind: 'predict-output',
                  title: 'Level up — the mean',
                  prompt: 'Type what prints.',
                  code: `import numpy as np
a = np.array([2, 4, 6])
print(a.mean())`,
                  answers: ['4.0', '4'],
                  placeholder: 'a number',
                  hint: '(2 + 4 + 6) / 3.',
                  solution: 'It prints 4.0 — the average of 2, 4 and 6.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Boss of this planet — read the shape',
                  prompt: 'For a = np.array([[1, 2, 3], [4, 5, 6]]), what does a.shape print? Type it as (rows, columns).',
                  answers: ['(2, 3)', '(2,3)'],
                  placeholder: '(rows, cols)',
                  hint: 'Two inner lists, each with three numbers.',
                  solution: '(2, 3) — 2 rows and 3 columns.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Vectorised math means `np.array([1, 2, 3]) * 2` gives…',
                  options: ['[1, 2, 3, 1, 2, 3]', '[2, 4, 6]', '6', 'an error'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — the multiply hits every element at once.',
                  feedbackWrong: 'NumPy multiplies each element: [2, 4, 6]. (Plain lists would repeat instead.)',
                },
              ],
            },
            {
              id: 'py-pandas-intro',
              name: 'Pandas DataFrames',
              type: 'lesson',
              xp: 50,
              estMinutes: 10,
              intro: 'A DataFrame is a table — rows and named columns — like a spreadsheet you can code against.',
              body: [
                {
                  kind: 'p',
                  text: '`pd.DataFrame({...})` builds one from columns. `df.shape` gives (rows, cols), `df.columns` lists the names, `df["col"]` selects a column, and `df.head()` peeks at the top rows.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `import pandas as pd
df = pd.DataFrame({"size": [80, 120], "price": [300, 450]})
print(df.shape)            # (2, 2)
print(df["price"].mean())  # 375.0`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Warm-up — the shape',
                  prompt: 'A DataFrame has 100 rows and 4 columns. What does df.shape print? Type it as (rows, columns).',
                  answers: ['(100, 4)', '(100,4)'],
                  placeholder: '(rows, cols)',
                  hint: 'Rows first, then columns.',
                  solution: '(100, 4) — shape is always (rows, columns).',
                },
                {
                  id: 't2',
                  kind: 'predict-output',
                  title: 'Level up — a column average',
                  prompt: 'Type what prints.',
                  code: `import pandas as pd
df = pd.DataFrame({"price": [300, 450, 600]})
print(df["price"].mean())`,
                  answers: ['450.0', '450'],
                  placeholder: 'a number',
                  hint: '(300 + 450 + 600) / 3.',
                  solution: 'It prints 450.0 — the mean of the price column.',
                },
                {
                  id: 't3',
                  kind: 'fill-blank',
                  title: 'Boss of this planet — select a column',
                  prompt: 'Fill the blank to select just the "price" column into prices.',
                  code: `import pandas as pd
df = pd.DataFrame({"size": [80, 120], "price": [300, 450]})
prices = df▢`,
                  answers: ['["price"]', "['price']"],
                  placeholder: '["..."]',
                  hint: 'Index the DataFrame with the column name in brackets.',
                  solution: 'df["price"] selects that column as a Series.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What does df.head() do?',
                  options: ['Deletes rows', 'Shows the first few rows', 'Sorts the table', 'Adds a column'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — a quick peek at the top of the table.',
                  feedbackWrong: 'df.head() shows the first few rows so you can eyeball the data.',
                },
              ],
            },
            {
              id: 'py-pandas-select',
              name: 'Filter & explore',
              type: 'lesson',
              xp: 50,
              estMinutes: 10,
              intro: 'The daily data move: pick columns and filter the rows that match a condition.',
              body: [
                {
                  kind: 'p',
                  text: 'Boolean filtering: `df[df["age"] > 30]` keeps rows where the condition is True. Summarise with `len(df)`, `df["col"].mean()`, or `df.describe()`.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `adults = df[df["age"] >= 18]
print(len(adults))`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'fill-blank',
                  title: 'Warm-up — filter rows',
                  prompt: 'Fill the blank so it keeps only rows where price is above 400.',
                  code: `expensive = df[df["price"] ▢ 400]`,
                  options: ['>', '<', '==', '>='],
                  answers: ['>'],
                  hint: '"Above" means strictly greater than.',
                  solution: 'df[df["price"] > 400] keeps the rows over 400.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Level up — count the matches',
                  prompt: 'For the price column below, how many rows have price > 400?',
                  code: `price = [300, 450, 600, 200]`,
                  answers: ['2'],
                  placeholder: 'a number',
                  hint: 'Only 450 and 600 clear 400.',
                  solution: '2 — the values 450 and 600 are above 400.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Boss of this planet — spot the label',
                  prompt: 'You will predict price from size and beds. Which column is the LABEL (y)?',
                  code: `columns: size, beds, price`,
                  answers: ['price'],
                  placeholder: 'a column name',
                  hint: 'The label is the value you predict.',
                  solution: 'price is the label (y); size and beds are the features (X) — exactly the X/y setup a model needs.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: '`df[df["score"] > 90]` returns…',
                  options: ['a single number', 'the rows where score > 90', 'the column names', 'an error'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — boolean filtering returns the matching rows.',
                  feedbackWrong: 'It returns the subset of rows where the condition is True.',
                },
              ],
            },
            {
              id: 'py-explore-data',
              name: 'Load & explore a dataset',
              type: 'project',
              xp: 150,
              estMinutes: 12,
              intro: 'The first hour of every ML project: load a CSV, inspect it, and split it into features and label.',
              body: [
                {
                  kind: 'p',
                  text: 'This is the bridge into Machine Learning — get the table into pandas, understand it, then hand X (features) and y (label) to a model.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'fill-blank',
                  title: 'Warm-up — load the CSV',
                  prompt: 'Fill the blank with the pandas function that loads a CSV file.',
                  code: `import pandas as pd
df = pd.▢("houses.csv")`,
                  options: ['read_csv', 'load_csv', 'open', 'csv'],
                  answers: ['read_csv'],
                  hint: 'read_ + the file type.',
                  solution: 'pd.read_csv("houses.csv") loads the file into a DataFrame.',
                },
                {
                  id: 't2',
                  kind: 'reorder',
                  title: 'Order the exploration',
                  prompt: 'Arrange the steps of loading and preparing a dataset.',
                  steps: [
                    'df = pd.read_csv("houses.csv")',
                    'df.head()        # peek at the rows',
                    'df.describe()    # summary statistics',
                    'X = df[["size", "beds"]]   # features',
                    'y = df["price"]            # label',
                  ],
                  hint: 'Load → peek → summarise → split into features (X) and label (y).',
                  solution: 'Load the CSV → head() → describe() → X = feature columns → y = label column.',
                },
                {
                  id: 't3',
                  kind: 'build-it',
                  title: 'Build it — load and split',
                  prompt: 'Load a dataset and split it into X and y in your own editor, then confirm each requirement.',
                  requirements: [
                    'Loads the CSV with pd.read_csv',
                    'Inspects it with head() and/or describe()',
                    'Builds X from the feature columns',
                    'Builds y from the label column',
                  ],
                  starter: `import pandas as pd
df = pd.read_csv("houses.csv")`,
                  hint: 'X = df[[feature columns]]; y = df["label column"].',
                  solution: `import pandas as pd

df = pd.read_csv("houses.csv")
print(df.head())
print(df.describe())

X = df[["size", "beds", "age"]]   # features
y = df["price"]                    # label`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'In an X / y split, what is X?',
                  options: [
                    'the label to predict',
                    'the feature columns (the inputs)',
                    'the file name',
                    'the number of rows',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — X holds the features (inputs); y holds the label.',
                  feedbackWrong: 'X is the features (inputs); y is the label you predict.',
                },
              ],
            },
            {
              id: 'py-data-boss',
              name: 'Data boss',
              type: 'boss',
              xp: 200,
              estMinutes: 14,
              intro: 'NumPy, Pandas and the X/y setup together — the final gate before the Machine Learning galaxy.',
              body: [
                {
                  kind: 'p',
                  text: 'Clear this and the Machine Learning galaxy opens. You now speak the language ML libraries expect.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Challenge 1 — summarise an array',
                  prompt: 'Type exactly what prints (two values).',
                  code: `import numpy as np
a = np.array([10, 20, 30])
print(a.mean(), a.max())`,
                  answers: ['20.0 30'],
                  placeholder: 'value value',
                  hint: 'The average, then the largest value.',
                  solution: 'It prints: 20.0 30 — the mean is 20.0 and the max is 30.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Challenge 2 — the feature shape',
                  prompt: 'df has 500 rows and 6 columns; you keep 5 feature columns as X. What is X.shape? Type it as (rows, columns).',
                  answers: ['(500, 5)', '(500,5)'],
                  placeholder: '(rows, cols)',
                  hint: 'All 500 rows, but only the 5 feature columns.',
                  solution: '(500, 5) — every row, five feature columns.',
                },
                {
                  id: 't3',
                  kind: 'fill-blank',
                  title: 'Challenge 3 — grab the label',
                  prompt: 'Fill the blank to pull the label column "price" into y.',
                  code: `y = df[▢]`,
                  answers: ['"price"', "'price'", 'price'],
                  placeholder: 'a column name',
                  hint: 'Name the label column as a string.',
                  solution: 'y = df["price"] selects the label column.',
                },
                {
                  id: 't4',
                  kind: 'build-it',
                  title: 'Challenge 4 — prepare data for a model',
                  prompt: 'From a loaded df, prepare X and y for a model, then confirm each requirement.',
                  requirements: [
                    'Imports pandas',
                    'Selects the feature columns into X',
                    'Selects the single label column into y',
                    'X is 2D (a DataFrame) and y is one column',
                  ],
                  hint: 'X = df[[...feature columns...]]; y = df["label"].',
                  solution: `import pandas as pd

df = pd.read_csv("data.csv")
X = df[["size", "beds", "age"]]   # features (2D)
y = df["price"]                    # label (1D)
print(X.shape, y.shape)`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Why convert your data into numpy / pandas before ML?',
                  options: [
                    'It looks nicer',
                    'ML libraries expect arrays / DataFrames of numbers',
                    'To make files smaller',
                    'It is optional decoration',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — scikit-learn and friends work on numeric arrays and DataFrames.',
                  feedbackWrong: 'ML tools operate on numeric arrays/DataFrames, so you shape the data that way first.',
                },
              ],
            },
          ],
        },
      ],
    },
    // =====================================================================
    // GALAXY 2 — MACHINE LEARNING (locked until Python galaxy complete)
    // =====================================================================
    {
      id: 'machine-learning',
      name: 'Machine Learning',
      description:
        'Teach computers to find patterns from data instead of following hand-written rules.',
      systems: [
        // -------------------------------------------------------------
        // SYSTEM — ML foundations
        // -------------------------------------------------------------
        {
          id: 'ml-foundations',
          name: 'ML foundations',
          blurb: 'The vocabulary and mental model behind every model.',
          planets: [
            {
              id: 'ml-what-is',
              name: 'What is machine learning?',
              type: 'lesson',
              xp: 50,
              estMinutes: 8,
              intro: 'Machine learning is programming with examples instead of hand-written rules.',
              body: [
                {
                  kind: 'p',
                  text: 'Instead of coding "if the email says FREE MONEY, mark spam", you show the algorithm thousands of labelled emails and it discovers the rules itself — great for messy pattern problems.',
                },
                {
                  kind: 'callout',
                  text: 'Mental model: ML learns a function f(input) → output from examples, then applies it to unseen inputs.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Warm-up — say it in one word',
                  prompt: 'Complete the sentence: instead of hand-written rules, ML learns its rules from ____.',
                  answers: ['data', 'examples', 'example data', 'labelled data'],
                  placeholder: 'one word',
                  hint: 'It is the thing you feed the algorithm — lots of labelled examples.',
                  solution: 'Data (examples). ML infers the rules from data rather than being told them.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Level up — when NOT to use ML',
                  prompt: 'Converting Celsius to Fahrenheit follows a fixed formula. Would you use "ML" or plain "code"?',
                  answers: ['code', 'plain code', 'ordinary code', 'rules'],
                  placeholder: 'ML or code',
                  hint: 'If one exact rule already solves it, you don’t need to learn from data.',
                  solution: 'code — a known formula needs ordinary code; ML is for problems with no clean rule.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Boss of this planet — name the output',
                  prompt: 'In spam detection the input is the email. What is the OUTPUT the model produces?',
                  answers: ['label', 'spam or not spam', 'spam or not-spam', 'the class', 'a label', 'spam/not spam'],
                  placeholder: 'the output',
                  hint: 'It’s the decision: is this spam or not?',
                  solution: 'A label — spam vs not-spam. ML learns f(email) → label.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Which task is the best fit for machine learning?',
                  options: [
                    'Adding two numbers',
                    'Sorting a list alphabetically',
                    'Recognising handwritten digits',
                    'Printing "Hello"',
                  ],
                  answerIndex: 2,
                  feedbackCorrect: 'Right — messy pattern problems like handwriting are where ML shines.',
                  feedbackWrong: 'ML fits fuzzy pattern problems; simple deterministic tasks need plain code.',
                },
              ],
            },
            {
              id: 'ml-supervised',
              name: 'Supervised vs unsupervised',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'The first fork in ML: do your examples come with the right answer (a label), or not?',
              body: [
                {
                  kind: 'list',
                  items: [
                    'Supervised → labelled data → predict a label (classification or regression).',
                    'Unsupervised → unlabelled data → discover structure (e.g. clustering).',
                  ],
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Warm-up — classify case 1',
                  prompt: 'Read the scenario and type "supervised" or "unsupervised".',
                  code: '5,000 emails, each labelled spam or not-spam; goal: flag new emails.',
                  answers: ['supervised'],
                  placeholder: 'one word',
                  hint: 'The examples come with known correct answers (labels).',
                  solution: 'Supervised — labelled examples let the model learn to predict the label.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Level up — classify case 2',
                  prompt: 'Read the scenario and type "supervised" or "unsupervised".',
                  code: '1,000,000 customers, no labels; goal: discover natural groupings.',
                  answers: ['unsupervised'],
                  placeholder: 'one word',
                  hint: 'No labels — the model must find structure on its own.',
                  solution: 'Unsupervised — with no labels, clustering discovers the groups itself.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Boss of this planet — classification or regression?',
                  prompt: 'Predicting a house’s PRICE (a number) is which kind of supervised task?',
                  answers: ['regression'],
                  placeholder: 'one word',
                  hint: 'Predicting a continuous number (not a category) has its own name.',
                  solution: 'Regression — it predicts a number. Predicting a category would be classification.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Predicting tomorrow’s temperature from labelled historical data is…',
                  options: ['Unsupervised', 'Supervised', 'Neither', 'Reinforcement'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — known past temperatures are labels, so it is supervised.',
                  feedbackWrong: 'You have the correct past answers (labels), so it is supervised.',
                },
              ],
            },
            {
              id: 'ml-features-labels',
              name: 'Features & labels',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'Every supervised dataset is a table: input columns are features, the column you predict is the label.',
              body: [
                {
                  kind: 'p',
                  text: 'A feature is a measurable input (size, bedrooms, age). The label (a.k.a. target) is the answer you want back. Better features usually beat a fancier algorithm.',
                },
              ],
              visual: {
                kind: 'features-labels',
                caption: 'The left columns (features) feed the model; the right column (label) is what it predicts.',
              },
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Warm-up — spot the label',
                  prompt: 'In this tiny house dataset, which column is the LABEL (the value to predict)? Type its name.',
                  code: `size  beds  age  |  price
 85    2    10   |  320k
120    3     5   |  450k`,
                  answers: ['price'],
                  placeholder: 'a column name',
                  hint: 'The label is the thing you want the model to output — here, what a house sells for.',
                  solution: 'price — it is the value you predict; size, beds and age are the features.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Level up — count the features',
                  prompt: 'In the table size, beds, age → price, how many FEATURES are there? (a number)',
                  answers: ['3', 'three'],
                  placeholder: 'a number',
                  hint: 'Features are the input columns — everything except the label.',
                  solution: '3 — size, beds and age are features; price is the label.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Boss of this planet — a new dataset',
                  prompt: 'A new dataset: hours_studied, sleep_hours → exam_score. Which column is the label?',
                  answers: ['exam_score', 'exam score', 'score'],
                  placeholder: 'a column name',
                  hint: 'The label is the value you want to predict.',
                  solution: 'exam_score — it’s the target; the other two are features.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Another name commonly used for the label is the…',
                  options: ['feature', 'target', 'index', 'sample'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — "label" and "target" mean the same thing.',
                  feedbackWrong: 'The label is also called the target.',
                },
              ],
            },
            {
              id: 'ml-train-test',
              name: 'Train / test split',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'To know a model learned rather than memorised, test it on data it never saw in training.',
              body: [
                {
                  kind: 'p',
                  text: 'Split the data, commonly 80% train / 20% test. Learn on the training set; measure on the held-out test set. Great-on-train but poor-on-test means overfitting.',
                },
              ],
              visual: {
                kind: 'train-test-split',
                caption: 'A larger training portion to learn from and a held-out test portion to evaluate on.',
              },
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Warm-up — size the test set',
                  prompt: 'You have 1,000 rows and use an 80/20 split. How many rows are in the TEST set?',
                  answers: ['200'],
                  placeholder: 'a number',
                  hint: '20% of 1,000.',
                  solution: '200 rows — 20% of 1,000 is held out for testing (the other 800 train the model).',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Level up — size the training set',
                  prompt: 'Same 1,000 rows, 80/20 split. How many rows TRAIN the model?',
                  answers: ['800'],
                  placeholder: 'a number',
                  hint: '80% of 1,000.',
                  solution: '800 rows train the model; 200 are held out to test it honestly.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Boss of this planet — a different split',
                  prompt: 'You have 500 rows and use a 90/10 split. How many rows are in the TEST set?',
                  answers: ['50'],
                  placeholder: 'a number',
                  hint: '10% of 500.',
                  solution: '50 rows — 10% of 500 is held out to test; 450 train the model.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'A model that scores high on training but low on test data is…',
                  options: ['underfitting', 'overfitting', 'perfect', 'unsupervised'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — that train-vs-test gap is the classic sign of overfitting.',
                  feedbackWrong: 'Great-on-train, poor-on-test is overfitting — memorising, not generalising.',
                },
              ],
            },
            {
              id: 'ml-foundations-check',
              name: 'Foundations check',
              type: 'quiz',
              xp: 75,
              estMinutes: 8,
              intro: 'Lock in the core vocabulary before the boss: features, labels, supervision, splits.',
              body: [
                {
                  kind: 'p',
                  text: 'These terms return constantly in the Regression system.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Warm-up — fill the gap',
                  prompt: 'Complete: features are the inputs; the ____ is the value you predict.',
                  answers: ['label', 'target'],
                  placeholder: 'one word',
                  hint: 'It is also called the target.',
                  solution: 'label (also called the target).',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Level up — size the split',
                  prompt: '2,000 rows with a 75/25 split — how many TEST rows?',
                  answers: ['500'],
                  placeholder: 'a number',
                  hint: '25% of 2,000.',
                  solution: '500 — a quarter of 2,000 is held out for testing.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Boss of this planet — name the type',
                  prompt: 'Labelled data used to predict a label is which kind of learning? (one word)',
                  answers: ['supervised'],
                  placeholder: 'one word',
                  hint: 'Labels present → …',
                  solution: 'Supervised — labelled examples define supervised learning.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Clustering with no labels is which type of learning?',
                  options: ['Supervised', 'Unsupervised', 'Regression', 'Testing'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — no labels means unsupervised.',
                  feedbackWrong: 'No labels → unsupervised learning.',
                },
                {
                  id: 'q2',
                  prompt: 'The test set is used to…',
                  options: [
                    'train the model',
                    'evaluate the model on unseen data',
                    'label the data',
                    'speed up learning',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — evaluation on held-out data is its whole job.',
                  feedbackWrong: 'The test set evaluates the model on data it did not train on.',
                },
              ],
            },
            {
              id: 'ml-foundations-boss',
              name: 'Foundations boss',
              type: 'boss',
              xp: 200,
              estMinutes: 12,
              intro: 'Frame a real problem end to end. Clear it to unlock the Regression system.',
              body: [
                {
                  kind: 'p',
                  text: 'Scenario: a bank has 50,000 past loan applications, each labelled "repaid" or "defaulted", and wants to predict the outcome of new applications.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Challenge 1 — name the label',
                  prompt: 'In the loan dataset, the outcome "repaid vs defaulted" is the ____.',
                  answers: ['label', 'target'],
                  placeholder: 'one word',
                  hint: 'It is the value the model should predict.',
                  solution: 'label / target — the known outcome you are predicting.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Challenge 2 — supervised?',
                  prompt: 'Is predicting that outcome supervised or unsupervised? One word.',
                  answers: ['supervised'],
                  placeholder: 'one word',
                  hint: 'Each record has a known outcome.',
                  solution: 'Supervised — labelled outcomes make it supervised learning.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Challenge 3 — name the held-out set',
                  prompt: 'The bank checks the finished model on 10,000 applications it never trained on. What is that set called? (two words)',
                  answers: ['test set', 'the test set', 'test'],
                  placeholder: 'two words',
                  hint: 'It’s the honesty check you learned about.',
                  solution: 'Test set — held-out data that estimates real-world performance.',
                },
                {
                  id: 't4',
                  kind: 'build-it',
                  title: 'Challenge 4 — frame the problem',
                  prompt: 'Write out how you would set up this model, then confirm each point.',
                  requirements: [
                    'Label named: repaid vs defaulted',
                    'At least two sensible features listed (e.g. income, loan amount, credit history)',
                    'A held-out test set kept to check real-world performance',
                    'Named one sign of overfitting (great on train, poor on test)',
                  ],
                  hint: 'Label = what you predict; features = inputs; test set = honesty check.',
                  solution: `Label: repaid vs defaulted (supervised classification)
Features: annual income, loan amount, credit history length, ...
Split: e.g. 80% train / 20% test — evaluate ONLY on the test set
Overfitting sign: 99% train accuracy but 70% test accuracy`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'The model scores 99% on training but 70% on test data. This suggests…',
                  options: [
                    'the data was labelled wrong',
                    'overfitting',
                    'the test set is too big',
                    'perfect generalisation',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Exactly — a big train-vs-test gap is overfitting.',
                  feedbackWrong: 'That gap between train and test accuracy is the signature of overfitting.',
                },
              ],
            },
          ],
        },
        // -------------------------------------------------------------
        // SYSTEM — Regression
        // -------------------------------------------------------------
        {
          id: 'regression',
          name: 'Regression',
          blurb: 'Predict a number by fitting a line to data.',
          planets: [
            {
              id: 'reg-linear',
              name: 'Linear regression',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'Fit a straight line through data to predict a number, like price from size.',
              body: [
                {
                  kind: 'p',
                  text: 'The model is a line: prediction = w·x + b. `w` (slope/weight) is how much output changes per unit of input; `b` (bias/intercept) sets the starting height. Training finds the best w and b.',
                },
              ],
              visual: {
                kind: 'regression-line',
                caption: 'Data points with the best-fit line — predictions read straight off the line.',
              },
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Warm-up — use the fitted line',
                  prompt: 'A fitted line is price = 3·size + 20. What price does it predict for size = 50? (number only)',
                  answers: ['170'],
                  placeholder: 'a number',
                  hint: 'Multiply by 3, then add 20.',
                  solution: '170 — 3 × 50 + 20 = 170.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Level up — read the intercept',
                  prompt: 'Same line price = 3·size + 20. What price does it predict for size = 0? (number)',
                  answers: ['20'],
                  placeholder: 'a number',
                  hint: 'With size 0 only the +20 remains — that’s the intercept b.',
                  solution: '20 — at size 0 the prediction equals the intercept b.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Boss of this planet — read the slope',
                  prompt: 'For that line, if size increases by 1, by how much does the predicted price change? (number)',
                  answers: ['3'],
                  placeholder: 'a number',
                  hint: 'The slope w is the change in output per +1 of input.',
                  solution: '3 — the slope w = 3 means +1 size adds 3 to the price.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'In prediction = w·x + b, what does `w` represent?',
                  options: ['the intercept', 'the slope / weight', 'the error', 'the label'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — w is the slope: output change per unit of input.',
                  feedbackWrong: 'w is the slope (weight); b is the intercept.',
                },
              ],
            },
            {
              id: 'reg-cost',
              name: 'Cost function',
              type: 'lesson',
              xp: 50,
              estMinutes: 10,
              intro: 'A cost function turns the model’s errors into a single number to minimise.',
              body: [
                {
                  kind: 'p',
                  text: 'Mean Squared Error (MSE) squares each error (prediction − actual) so misses do not cancel and big ones hurt more, then averages them. Lower cost = better fit.',
                },
              ],
              visual: {
                kind: 'cost-parabola',
                caption: 'Cost vs. weight is a bowl; the lowest point is the best-fit weight.',
              },
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Warm-up — compute the MSE',
                  prompt: 'Errors are 2 and −2. Square each, then take the average. Type the MSE.',
                  code: `actual      = [10, 20]
predictions = [12, 18]`,
                  answers: ['4', '4.0'],
                  placeholder: 'a number',
                  hint: '(2² + (−2)²) / 2 = (4 + 4) / 2.',
                  solution: '4 — errors 2 and −2 square to 4 and 4; their average is 4.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Level up — MSE again',
                  prompt: 'Compute the MSE for these two predictions.',
                  code: `actual      = [0, 10]
predictions = [1, 8]`,
                  answers: ['2.5'],
                  placeholder: 'a number',
                  hint: 'Errors are 1 and −2 → squares 1 and 4 → average.',
                  solution: '2.5 — (1² + (−2)²) / 2 = (1 + 4) / 2 = 2.5.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Boss of this planet — lower is better',
                  prompt: 'Model A has MSE 4, model B has MSE 9. Type the MSE of the model that fits better.',
                  answers: ['4'],
                  placeholder: 'a number',
                  hint: 'Cost measures wrongness — you want it small.',
                  solution: '4 — the lower cost means the smaller average squared error.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Why does MSE square the errors?',
                  options: [
                    'To make the maths harder',
                    'So positive and negative errors do not cancel, and big errors count more',
                    'To convert to percentages',
                    'To remove the need for data',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — squaring keeps errors positive and punishes big misses.',
                  feedbackWrong: 'Squaring stops errors cancelling and makes large errors dominate.',
                },
              ],
            },
            {
              id: 'reg-gradient',
              name: 'Gradient descent',
              type: 'lesson',
              xp: 50,
              estMinutes: 11,
              intro: 'Gradient descent is how models learn: step downhill on the cost curve until you reach the bottom.',
              body: [
                {
                  kind: 'p',
                  text: 'The gradient points uphill, so you step the opposite way. The learning rate sets step size: too big overshoots, too small crawls. One step: w = w − learning_rate · gradient.',
                },
              ],
              visual: {
                kind: 'gradient-descent',
                caption: 'Steps march down the cost bowl toward the minimum.',
              },
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Warm-up — take one step',
                  prompt: 'w = w − learning_rate · gradient. With w = 1.0, learning_rate = 0.1, gradient = 4, what is the new w?',
                  answers: ['0.6', '.6'],
                  placeholder: 'a number',
                  hint: '1.0 − 0.1 × 4.',
                  solution: '0.6 — 1.0 − (0.1 × 4) = 1.0 − 0.4 = 0.6.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Level up — a bigger step',
                  prompt: 'Same rule. With w = 2, learning_rate = 0.5, gradient = 6, what is the new w?',
                  answers: ['-1', '−1'],
                  placeholder: 'a number',
                  hint: '2 − 0.5 × 6.',
                  solution: '−1 — 2 − (0.5 × 6) = 2 − 3 = −1.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Boss of this planet — diagnose it',
                  prompt: 'After a step the cost went UP instead of down. Your learning rate is probably too ___ (big or small)?',
                  answers: ['big', 'large', 'too big', 'high'],
                  placeholder: 'big or small',
                  hint: 'Overshooting the valley means each step is…',
                  solution: 'big — too-large steps overshoot the minimum, so the cost can rise.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'A learning rate that is too large tends to…',
                  options: [
                    'converge perfectly',
                    'overshoot and possibly diverge',
                    'have no effect',
                    'delete the data',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — steps that are too big overshoot the minimum and can diverge.',
                  feedbackWrong: 'Too-large steps overshoot the bottom and can make training blow up.',
                },
              ],
            },
            {
              id: 'reg-metrics',
              name: 'Evaluation metrics',
              type: 'lesson',
              xp: 50,
              estMinutes: 9,
              intro: 'A trained model needs a report card: MAE, RMSE and R² each tell a slightly different story.',
              body: [
                {
                  kind: 'list',
                  items: [
                    'MAE — average error size, in the target’s units. Easy to explain.',
                    'RMSE — like MAE but squares first, so large errors dominate.',
                    'R² — fraction of variance explained, from 0 toward 1 (perfect).',
                  ],
                },
                {
                  kind: 'callout',
                  text: 'Always report metrics on the TEST set — grading on training data is grading answers the model already saw.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Warm-up — pick the better model',
                  prompt: 'Model A has MAE 5, model B has MAE 8. Which predicts closer on average? Type A or B.',
                  answers: ['a', 'model a'],
                  placeholder: 'A or B',
                  hint: 'Lower error is better.',
                  solution: 'A — a smaller MAE (5) means predictions are closer to the truth on average.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Level up — same units as the target',
                  prompt: 'Which metric is in the target’s own units and easiest to explain — MAE or RMSE?',
                  answers: ['mae'],
                  placeholder: 'MAE or RMSE',
                  hint: 'The one that just averages the raw error sizes.',
                  solution: 'MAE — the mean absolute error is in the target’s units and easy to explain.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Boss of this planet — read R²',
                  prompt: 'An R² of 0 means the model explains what percent of the variance? (a number)',
                  answers: ['0', '0%', 'none', 'zero'],
                  placeholder: 'a percent',
                  hint: 'R² runs from 0 (explains nothing) to 1 (perfect).',
                  solution: '0% — R² = 0 means the model explains none of the variance.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'An R² of 1.0 means the model…',
                  options: [
                    'is completely wrong',
                    'explains all the variance (a perfect fit on this data)',
                    'has an error of 1 unit',
                    'ignored the labels',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — R² = 1 means predictions explain all variance in the target.',
                  feedbackWrong: 'R² near 1 is excellent; 1.0 means all variance is explained.',
                },
              ],
            },
            {
              id: 'reg-house-prices',
              name: 'Predict house prices',
              type: 'project',
              xp: 150,
              estMinutes: 12,
              intro: 'Assemble the whole pipeline: features → split → fit → predict → evaluate.',
              body: [
                {
                  kind: 'p',
                  text: 'This same shape works for almost every supervised project. Get the order right, then build it.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'fill-blank',
                  title: 'Warm-up — the learning call',
                  prompt: 'Fill the blank with the scikit-learn method that trains the model.',
                  code: `model = LinearRegression()
model.▢(X_train, y_train)`,
                  options: ['fit', 'predict', 'train', 'score'],
                  answers: ['fit'],
                  hint: 'In scikit-learn, learning always happens in one method.',
                  solution: '.fit(X_train, y_train) — this is where the model learns w and b.',
                },
                {
                  id: 't2',
                  kind: 'reorder',
                  title: 'Order the pipeline',
                  prompt: 'Arrange the regression pipeline into the order it must run.',
                  steps: [
                    'X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)',
                    'model = LinearRegression()',
                    'model.fit(X_train, y_train)',
                    'y_pred = model.predict(X_test)',
                    'mean_absolute_error(y_test, y_pred)',
                  ],
                  hint: 'Split first, create the model, fit on train, predict on test, then score.',
                  solution: 'Split → create model → fit(train) → predict(test) → evaluate MAE on test.',
                },
                {
                  id: 't3',
                  kind: 'build-it',
                  title: 'Build the predictor',
                  prompt: 'Recreate the pipeline in scikit-learn, then confirm each requirement.',
                  requirements: [
                    'Splits data into train and test sets',
                    'Fits a LinearRegression on the training set',
                    'Predicts on the held-out test set',
                    'Reports MAE on the test set (not train)',
                  ],
                  hint: 'Four calls: train_test_split, .fit, .predict, mean_absolute_error.',
                  solution: `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42)

model = LinearRegression()
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
print(mean_absolute_error(y_test, y_pred))`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Which line makes the model learn?',
                  options: [
                    'train_test_split(...)',
                    'model.fit(X_train, y_train)',
                    'model.predict(X_test)',
                    'mean_absolute_error(...)',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — .fit() is where learning (finding w and b) happens.',
                  feedbackWrong: 'Learning happens in .fit(); predict and the metric come after.',
                },
              ],
            },
            {
              id: 'reg-boss',
              name: 'Regression boss',
              type: 'boss',
              xp: 200,
              estMinutes: 14,
              intro: 'The final boss of Machine Learning — the line, the cost, and the whole story together.',
              body: [
                {
                  kind: 'p',
                  text: 'Scenario: you fit a model price = 4·size + 30. For a 60 m² flat the true price is 300.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Challenge 1 — predict',
                  prompt: 'What does price = 4·size + 30 predict for a 60 m² flat? (number only)',
                  answers: ['270'],
                  placeholder: 'a number',
                  hint: '4 × 60 + 30.',
                  solution: '270 — 4 × 60 + 30 = 270.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Challenge 2 — squared error',
                  prompt: 'Predicted 270, actual 300. What is the squared error?',
                  answers: ['900'],
                  placeholder: 'a number',
                  hint: 'Error = 270 − 300 = −30; square it.',
                  solution: '900 — the error is −30, and (−30)² = 900.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Challenge 3 — absolute error',
                  prompt: 'A second prediction is 210 while the true value is 200. What is the absolute error?',
                  answers: ['10'],
                  placeholder: 'a number',
                  hint: 'Absolute error ignores the sign of (prediction − actual).',
                  solution: '10 — |210 − 200| = 10.',
                },
                {
                  id: 't4',
                  kind: 'build-it',
                  title: 'Challenge 4 — tell the whole story',
                  prompt: 'Summarise regression in your own words, then confirm each beat of the story.',
                  requirements: [
                    'Model: a line, prediction = w·x + b',
                    'Cost: MSE measures how wrong the line is',
                    'Learning: gradient descent steps downhill to lower cost',
                    'Evaluation: MAE / RMSE / R² measured on the test set',
                  ],
                  hint: 'Model → cost → gradient descent → evaluation.',
                  solution: `Model      : predict with a line, y = w*x + b
Cost       : MSE = average of (prediction - actual)^2
Learning   : gradient descent nudges w, b downhill to cut cost
Evaluation : report MAE / RMSE / R2 on the held-out test set`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'To reduce cost, gradient descent adjusts the weight and bias by stepping…',
                  options: [
                    'in the direction of the gradient',
                    'opposite the gradient, scaled by the learning rate',
                    'to random values',
                    'only the bias, never the weight',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Exactly — step opposite the gradient, sized by the learning rate, and repeat.',
                  feedbackWrong: 'Gradient descent steps opposite the gradient, scaled by the learning rate.',
                },
              ],
            },
          ],
        },
      ],
    },
    // =====================================================================
    // GALAXY 3 — DEEP LEARNING (locked until Machine Learning is complete)
    // =====================================================================
    {
      id: 'deep-learning',
      name: 'Deep Learning',
      description: 'Neural networks, layers, and backpropagation.',
      systems: [
        {
          id: 'nn-basics',
          name: 'Neural network basics',
          blurb: 'From a single neuron to a network that learns.',
          planets: [
            {
              id: 'dl-neuron',
              name: 'The neuron',
              type: 'lesson',
              xp: 50,
              estMinutes: 6,
              intro: 'A neuron is just a weighted sum plus a bias — arithmetic you can do by hand.',
              body: [
                {
                  kind: 'p',
                  text: 'A neuron multiplies each input by its weight, adds them up, and adds a bias: output = w1·x1 + w2·x2 + b. Networks are only many of these stacked together.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `def neuron(x1, x2):
    return 2*x1 + 1*x2 - 5   # w = [2, 1], b = -5`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Fire the neuron',
                  prompt: 'Compute the weighted sum by hand. What does it print?',
                  code: `def neuron(x1, x2):
    return 2*x1 + 1*x2 - 5

print(neuron(3, 4))`,
                  answers: ['5'],
                  placeholder: 'a number',
                  hint: '2×3 + 1×4 − 5.',
                  solution: 'It prints 5 — 6 + 4 − 5 = 5. That weighted-sum-plus-bias IS the neuron.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Silence the neuron',
                  prompt: 'Same neuron: neuron(1, 2) returns what? (number, can be negative)',
                  answers: ['-1', '−1'],
                  placeholder: 'a number',
                  hint: '2×1 + 1×2 − 5.',
                  solution: '−1 — 2 + 2 − 5. Negative pre-activations get zeroed by ReLU on the next planet.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'A single neuron computes…',
                  options: [
                    'a random guess',
                    'a weighted sum of inputs plus a bias',
                    'the average of its inputs',
                    'a database lookup',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — inputs × weights, summed, plus a bias.',
                  feedbackWrong: 'It is a weighted sum of the inputs plus a bias term.',
                },
              ],
            },
            {
              id: 'dl-activation',
              name: 'Activation functions',
              type: 'lesson',
              xp: 50,
              estMinutes: 6,
              intro: 'Without a nonlinearity between layers, a deep network collapses into one boring line.',
              body: [
                {
                  kind: 'p',
                  text: 'ReLU is the workhorse: it passes positives through unchanged and clamps negatives to 0. That tiny kink is what lets networks bend and model complex shapes.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `def relu(z):
    return max(0, z)`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Run ReLU',
                  prompt: 'Apply ReLU to each value. Type the printed line.',
                  code: `def relu(z):
    return max(0, z)

print(relu(-2), relu(0), relu(3))`,
                  answers: ['0 0 3'],
                  placeholder: 'three numbers',
                  hint: 'Negatives clamp to 0; positives pass through.',
                  solution: 'It prints: 0 0 3 — ReLU zeroes anything below 0 and keeps the rest.',
                },
                {
                  id: 't2',
                  kind: 'fill-blank',
                  title: 'Write ReLU yourself',
                  prompt: 'Fill the blank to implement ReLU with max().',
                  code: `def relu(z):
    return ▢`,
                  answers: ['max(0, z)', 'max(z, 0)', 'max(0,z)', 'max(z,0)'],
                  placeholder: 'max(...)',
                  hint: 'The larger of 0 and z.',
                  solution: 'return max(0, z) — positives survive, negatives become 0.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Why do networks need activation functions at all?',
                  options: [
                    'To run faster',
                    'Without nonlinearity, stacked layers collapse into a single linear function',
                    'To save memory',
                    'They are only decoration',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Exactly — nonlinearity is what makes depth useful.',
                  feedbackWrong: 'Stacking linear layers gives you… one linear layer. The nonlinearity fixes that.',
                },
              ],
            },
            {
              id: 'dl-forward',
              name: 'The forward pass',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'A prediction is data flowing forward: inputs → weighted sums → activations → output.',
              body: [
                {
                  kind: 'p',
                  text: 'Each layer takes the previous layer’s outputs, computes its weighted sums, applies the activation, and passes the result on. Chain a few layers and you have a deep network.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'reorder',
                  title: 'Trace the forward pass',
                  prompt: 'Put one full forward pass into the correct order.',
                  steps: [
                    'Feed in the input features',
                    'Multiply by weights and add the bias',
                    'Apply the activation (e.g. ReLU)',
                    'Repeat for the next layer',
                    'Read the prediction off the output layer',
                  ],
                  hint: 'Input → weighted sum → activation → next layer → output.',
                  solution: 'Input → weighted sum + bias → activation → repeat per layer → output prediction.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Two layers by hand',
                  prompt: 'Layer 1: h = relu(2·3 − 4). Layer 2: y = h + 1. What is y?',
                  answers: ['3'],
                  placeholder: 'a number',
                  hint: 'h = relu(2) = 2, then 2 + 1.',
                  solution: 'y = 3 — h = relu(6 − 4) = 2, then 2 + 1 = 3. You just ran a 2-layer forward pass.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'In a 2-layer network, layer 2’s input is…',
                  options: ['the raw data again', 'layer 1’s activated output', 'the loss', 'random noise'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — each layer consumes the previous layer’s output.',
                  feedbackWrong: 'Layers chain: layer 2 eats layer 1’s activated output.',
                },
              ],
            },
            {
              id: 'dl-backprop',
              name: 'Loss & backpropagation',
              type: 'lesson',
              xp: 50,
              estMinutes: 8,
              intro: 'Backpropagation is gradient descent for networks: blame flows backward from the loss to every weight.',
              body: [
                {
                  kind: 'p',
                  text: 'Measure the error with a loss (like MSE from the Regression system). Backprop then computes, for every weight, how much it contributed to that error — its gradient — and each weight steps opposite its gradient, exactly like before.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'One weight update',
                  prompt: 'w = w − learning_rate · gradient. With w = 2.0, learning_rate = 0.5, gradient = 2, what is the new w? (number only)',
                  answers: ['1', '1.0'],
                  placeholder: 'a number',
                  hint: '2.0 − 0.5 × 2.',
                  solution: '1.0 — same update rule you used in Regression, applied to every weight in the network.',
                },
                {
                  id: 't2',
                  kind: 'reorder',
                  title: 'The training loop',
                  prompt: 'Order one full training step.',
                  steps: [
                    'Forward pass — make a prediction',
                    'Compute the loss vs the true label',
                    'Backprop — get each weight’s gradient',
                    'Update weights opposite their gradients',
                  ],
                  hint: 'Predict, measure, blame, adjust.',
                  solution: 'Forward → loss → backprop → update. Every deep-learning framework runs this exact loop.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Backpropagation computes…',
                  options: [
                    'the network’s accuracy',
                    'the gradient of the loss with respect to each weight',
                    'new training data',
                    'the number of layers needed',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — per-weight gradients, so each weight knows which way to step.',
                  feedbackWrong: 'It assigns blame: the gradient of the loss for every weight.',
                },
              ],
            },
            {
              id: 'dl-check',
              name: 'Network check',
              type: 'quiz',
              xp: 75,
              estMinutes: 5,
              intro: 'Neurons, activations, forward, backward — confirm the loop before the boss.',
              body: [
                { kind: 'p', text: 'Training is just: forward pass → loss → backprop → weight update → repeat.' },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Neuron + ReLU in one go',
                  prompt: 'Compute relu(3·2 − 10). (number only)',
                  answers: ['0'],
                  placeholder: 'a number',
                  hint: '6 − 10 is negative.',
                  solution: '0 — the pre-activation is −4, and ReLU clamps negatives to 0.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'ReLU(−7) equals…',
                  options: ['−7', '0', '7', '1'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — negatives clamp to zero.',
                  feedbackWrong: 'ReLU clamps negatives to 0.',
                },
                {
                  id: 'q2',
                  prompt: 'During training, weights move…',
                  options: ['along the gradient', 'opposite the gradient', 'randomly', 'toward zero always'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — downhill on the loss, opposite the gradient.',
                  feedbackWrong: 'Same rule as regression: step opposite the gradient.',
                },
              ],
            },
            {
              id: 'dl-boss',
              name: 'Deep learning boss',
              type: 'boss',
              xp: 200,
              estMinutes: 10,
              intro: 'Run a tiny network by hand — forward pass, ReLU and all. Clear it to unlock NLP.',
              body: [
                {
                  kind: 'p',
                  text: 'Network: hidden neuron h = relu(1·x − 4), output y = 3·h + 2. Work each challenge with pen and paper.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Challenge 1 — forward pass, x = 6',
                  prompt: 'h = relu(1·6 − 4), then y = 3·h + 2. What is y?',
                  answers: ['8'],
                  placeholder: 'a number',
                  hint: 'h = relu(2) = 2, then 3×2 + 2.',
                  solution: 'y = 8 — h = relu(2) = 2, and 3×2 + 2 = 8.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Challenge 2 — forward pass, x = 1',
                  prompt: 'Same network with x = 1. What is y now?',
                  answers: ['2'],
                  placeholder: 'a number',
                  hint: '1 − 4 is negative, so ReLU zeroes it.',
                  solution: 'y = 2 — h = relu(−3) = 0, so y = 3×0 + 2 = 2. The neuron is "off".',
                },
                {
                  id: 't3',
                  kind: 'build-it',
                  title: 'Challenge 3 — code the network',
                  prompt: 'Write this two-step network as Python functions and test both inputs.',
                  requirements: [
                    'A relu(z) function returning max(0, z)',
                    'A network(x) that computes h = relu(x − 4) then returns 3*h + 2',
                    'network(6) returns 8 and network(1) returns 2',
                  ],
                  hint: 'Two small functions; call one inside the other.',
                  solution: `def relu(z):
    return max(0, z)

def network(x):
    h = relu(1*x - 4)
    return 3*h + 2

print(network(6))  # 8
print(network(1))  # 2`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Why did x = 1 give a "flat" output of 2 regardless of the weight 3?',
                  options: [
                    'the network is broken',
                    'ReLU zeroed the hidden neuron, so only the bias survived',
                    'the bias is always the answer',
                    'x = 1 is special',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Exactly — a dead (zeroed) neuron passes nothing through; only +2 remains.',
                  feedbackWrong: 'ReLU output 0, so 3×0 + 2 = 2 — only the bias made it through.',
                },
              ],
            },
          ],
        },
      ],
    },
    // =====================================================================
    // GALAXY 4 — NLP
    // =====================================================================
    {
      id: 'nlp',
      name: 'Natural Language Processing',
      description: 'Teach machines to read, write, and understand text.',
      systems: [
        {
          id: 'text-to-numbers',
          name: 'Text to numbers',
          blurb: 'Models eat numbers — so text must become numbers first.',
          planets: [
            {
              id: 'nlp-tokens',
              name: 'Tokenization',
              type: 'lesson',
              xp: 50,
              estMinutes: 6,
              intro: 'Before a model can read, text is chopped into tokens — the atoms of NLP.',
              body: [
                {
                  kind: 'p',
                  text: 'The simplest tokenizer splits on spaces. Real systems use subword tokens (so "unhappiness" might become "un", "happi", "ness"), but the idea is the same: text in, list of tokens out.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `text = "I love machine learning"
tokens = text.split()`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Count the tokens',
                  prompt: 'Split on spaces and count. What does it print?',
                  code: `text = "I love machine learning"
print(len(text.split()))`,
                  answers: ['4'],
                  placeholder: 'a number',
                  hint: 'Count the space-separated words.',
                  solution: 'It prints 4 — ["I", "love", "machine", "learning"].',
                },
                {
                  id: 't2',
                  kind: 'predict-output',
                  title: 'Index a token',
                  prompt: 'Lists index from 0. What does this print?',
                  code: `tokens = "I love machine learning".split()
print(tokens[2])`,
                  answers: ['machine'],
                  placeholder: 'one word',
                  hint: 'Position 0 is "I".',
                  solution: 'machine — index 2 is the third token.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'A token is…',
                  options: [
                    'always a full sentence',
                    'a unit of text (word or subword) a model processes',
                    'a type of neural network',
                    'a password',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — tokens are the pieces text is chopped into.',
                  feedbackWrong: 'Tokens are the word/subword units the model actually sees.',
                },
              ],
            },
            {
              id: 'nlp-bow',
              name: 'Bag of words',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'The oldest trick in NLP: represent a text by how often each word appears.',
              body: [
                {
                  kind: 'p',
                  text: 'A bag-of-words vector counts each vocabulary word in the text and ignores order. Crude — "dog bites man" equals "man bites dog" — but enough for lots of classifiers.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Count a word',
                  prompt: 'How many times does "good" appear? Type what prints.',
                  code: `text = "good movie good acting bad ending"
print(text.split().count("good"))`,
                  answers: ['2'],
                  placeholder: 'a number',
                  hint: 'Scan the sentence for "good".',
                  solution: 'It prints 2 — that count is one cell of the bag-of-words vector.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Build the vector',
                  prompt: 'Vocabulary [good, bad]. For the text above, what is the count vector? Answer as two numbers, e.g. "1 1".',
                  answers: ['2 1', '2,1', '[2, 1]', '[2,1]'],
                  placeholder: 'two numbers',
                  hint: 'Count "good", then count "bad".',
                  solution: '2 1 — good appears twice, bad once. That pair of numbers IS the text, as far as the model sees.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What does bag-of-words throw away?',
                  options: ['word counts', 'word order', 'the vocabulary', 'the labels'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — only counts survive; order is lost.',
                  feedbackWrong: 'It keeps counts but discards word order entirely.',
                },
              ],
            },
            {
              id: 'nlp-embeddings',
              name: 'Word embeddings',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'Embeddings place words in space so that similar meanings sit close together.',
              body: [
                {
                  kind: 'p',
                  text: 'Each word becomes a vector of numbers learned from data. Distance now means something: "king" sits near "queen", far from "carburettor". This is how models capture meaning, not just spelling.',
                },
                {
                  kind: 'code',
                  lang: 'text',
                  code: `cat    → [0.9, 0.8]
kitten → [0.85, 0.75]
car    → [0.1, 0.2]`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Read the space',
                  prompt: 'Using the vectors above, which word is nearest to "cat" — kitten or car?',
                  answers: ['kitten'],
                  placeholder: 'one word',
                  hint: 'Compare the numbers coordinate by coordinate.',
                  solution: 'kitten — [0.85, 0.75] is almost on top of [0.9, 0.8]; car is far away. Near = similar meaning.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'In embedding space, two words with similar meanings have…',
                  options: ['identical spelling', 'nearby vectors', 'the same length', 'opposite signs'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — semantic similarity becomes geometric closeness.',
                  feedbackWrong: 'Similar meaning → nearby vectors. That is the whole point of embeddings.',
                },
              ],
            },
            {
              id: 'nlp-classify',
              name: 'Text classification',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'Sentiment analysis is supervised learning you already know — the features just come from text.',
              body: [
                {
                  kind: 'p',
                  text: 'Pipeline: tokenize → turn into numbers (counts or embeddings) → train a classifier on labelled examples. Same features-and-labels story as the ML galaxy.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'reorder',
                  title: 'Order the pipeline',
                  prompt: 'Arrange a sentiment classifier’s steps.',
                  steps: [
                    'Collect reviews labelled positive/negative',
                    'Tokenize each review',
                    'Convert tokens to numeric vectors',
                    'Train a classifier on the vectors + labels',
                    'Predict sentiment for a new review',
                  ],
                  hint: 'Data → tokens → numbers → train → predict.',
                  solution: 'Labelled data → tokenize → vectorize → train → predict. Supervised learning, text edition.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Sentiment analysis with labelled reviews is…',
                  options: ['unsupervised', 'supervised classification', 'clustering', 'regression'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — labels + discrete classes = supervised classification.',
                  feedbackWrong: 'Labelled examples predicting a category → supervised classification.',
                },
              ],
            },
            {
              id: 'nlp-check',
              name: 'Language check',
              type: 'quiz',
              xp: 75,
              estMinutes: 5,
              intro: 'Tokens, counts, vectors — lock in the text-to-numbers story.',
              body: [{ kind: 'p', text: 'Every modern language model starts with these exact steps.' }],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Fill the gap',
                  prompt: 'Complete: text is split into ____, which are then mapped to numeric vectors.',
                  answers: ['tokens', 'token'],
                  placeholder: 'one word',
                  hint: 'The atoms of NLP.',
                  solution: 'tokens — split first, vectorize second.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: '"dog bites man" and "man bites dog" have the SAME…',
                  options: ['meaning', 'bag-of-words vector', 'tone', 'grammar'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — identical counts, so identical bag-of-words. Order is lost.',
                  feedbackWrong: 'Counts match exactly, so their bag-of-words vectors are identical.',
                },
                {
                  id: 'q2',
                  prompt: 'Which representation captures MEANING similarity between words?',
                  options: ['bag of words', 'embeddings', 'string length', 'alphabetical order'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — embeddings place similar meanings near each other.',
                  feedbackWrong: 'Embeddings encode meaning as position in space.',
                },
              ],
            },
            {
              id: 'nlp-boss',
              name: 'NLP boss',
              type: 'boss',
              xp: 200,
              estMinutes: 10,
              intro: 'Build a spam detector on paper — tokens to verdict. Clear it to unlock Computer Vision.',
              body: [
                {
                  kind: 'p',
                  text: 'Toy rule: an email is spam if the words "free" and "winner" together appear 2 or more times. Email: "free prize winner free entry".',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Challenge 1 — tokenize',
                  prompt: 'How many tokens does "free prize winner free entry" have (split on spaces)?',
                  answers: ['5'],
                  placeholder: 'a number',
                  hint: 'Count the words.',
                  solution: '5 tokens: free / prize / winner / free / entry.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Challenge 2 — count the signal',
                  prompt: '"free" count plus "winner" count = ? (number only)',
                  answers: ['3'],
                  placeholder: 'a number',
                  hint: '"free" appears twice, "winner" once.',
                  solution: '3 — free×2 + winner×1. Since 3 ≥ 2, the rule flags this email as spam.',
                },
                {
                  id: 't3',
                  kind: 'build-it',
                  title: 'Challenge 3 — code the detector',
                  prompt: 'Write is_spam(text) implementing the rule, then confirm.',
                  requirements: [
                    'Tokenizes the text with .split()',
                    'Counts occurrences of "free" and "winner"',
                    'Returns True when the combined count is ≥ 2',
                    'is_spam("free prize winner free entry") returns True',
                  ],
                  hint: 'tokens.count("free") + tokens.count("winner") >= 2.',
                  solution: `def is_spam(text):
    tokens = text.split()
    signal = tokens.count("free") + tokens.count("winner")
    return signal >= 2

print(is_spam("free prize winner free entry"))  # True`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'A real spam filter would improve on this rule by…',
                  options: [
                    'hard-coding more words forever',
                    'learning weights for many word features from labelled emails',
                    'deleting all email',
                    'ignoring the text',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Exactly — learn the weights from data instead of hand-tuning rules.',
                  feedbackWrong: 'The ML answer: learn feature weights from labelled examples.',
                },
              ],
            },
          ],
        },
      ],
    },
    // =====================================================================
    // GALAXY 5 — COMPUTER VISION
    // =====================================================================
    {
      id: 'computer-vision',
      name: 'Computer Vision',
      description: 'From pixels to perception — images and video.',
      systems: [
        {
          id: 'pixels-and-filters',
          name: 'Pixels & filters',
          blurb: 'Images are grids of numbers; vision is math on those grids.',
          planets: [
            {
              id: 'cv-pixels',
              name: 'Images as numbers',
              type: 'lesson',
              xp: 50,
              estMinutes: 6,
              intro: 'A grayscale image is a grid of brightness values from 0 (black) to 255 (white).',
              body: [
                {
                  kind: 'p',
                  text: 'A 1080p photo is just a 1920×1080 grid of numbers (three grids for RGB). Every vision model starts from this: pixels are features.',
                },
                {
                  kind: 'code',
                  lang: 'text',
                  code: `image = [[  0, 128],
         [255,  64]]   # 2x2 grayscale`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Read the pixels',
                  prompt: 'In the 2×2 image above, what is the value of the brightest (white-est) pixel?',
                  answers: ['255'],
                  placeholder: 'a number',
                  hint: 'Higher = brighter; the max of the grid.',
                  solution: '255 — bottom-left. 0 is pure black, 255 pure white.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Invert a pixel',
                  prompt: 'Inverting a pixel is 255 − value. What is the inverted value of 200?',
                  answers: ['55'],
                  placeholder: 'a number',
                  hint: '255 − 200.',
                  solution: '55 — inversion flips bright↔dark; a photo negative is this applied to every pixel.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'A pixel value of 0 in grayscale means…',
                  options: ['white', 'black', 'red', 'transparent'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — 0 is black, 255 is white.',
                  feedbackWrong: 'The scale runs 0 = black up to 255 = white.',
                },
              ],
            },
            {
              id: 'cv-convolution',
              name: 'Convolution',
              type: 'lesson',
              xp: 50,
              estMinutes: 8,
              intro: 'A convolution slides a tiny grid of weights (a kernel) over the image, multiplying and summing.',
              body: [
                {
                  kind: 'p',
                  text: 'At each position: multiply the kernel’s weights by the pixels underneath, element by element, and add everything up. That single number says how strongly the patch matches the kernel’s pattern.',
                },
                {
                  kind: 'code',
                  lang: 'text',
                  code: `patch = [[1, 2],      kernel = [[ 1, 0],
         [3, 4]]                [ 0, 1]]

result = 1*1 + 2*0 + 3*0 + 4*1`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Convolve one patch',
                  prompt: 'Compute the result of the patch × kernel above. (number only)',
                  answers: ['5'],
                  placeholder: 'a number',
                  hint: 'Only the diagonal survives: 1×1 + 4×1.',
                  solution: '5 — 1 + 0 + 0 + 4. One multiply-and-sum per position, slid across the whole image.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'A second patch',
                  prompt: 'Same kernel on patch [[2, 0], [0, 3]]. What is the result?',
                  answers: ['5'],
                  placeholder: 'a number',
                  hint: '2×1 + 3×1.',
                  solution: '5 — again only the diagonal cells contribute: 2 + 3.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What does a convolution kernel detect?',
                  options: [
                    'the image’s filename',
                    'a local pattern (edge, texture) wherever it appears',
                    'only the centre pixel',
                    'the label',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — the same small pattern detector runs everywhere in the image.',
                  feedbackWrong: 'It scores how well each local patch matches a pattern like an edge.',
                },
              ],
            },
            {
              id: 'cv-edges',
              name: 'Edge detection',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'Edges are where brightness jumps — the first thing both eyes and CNNs look for.',
              body: [
                {
                  kind: 'p',
                  text: 'A horizontal edge kernel like [+1, −1] responds where a bright pixel sits next to a dark one, and stays silent on flat regions. Difference ≠ 0 → edge.',
                },
                {
                  kind: 'code',
                  lang: 'text',
                  code: `row = [200, 200, 50, 50]
kernel = [+1, -1]`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Score the edge',
                  prompt: 'With kernel [+1, −1] on pixels [200, 50], what is the edge score?',
                  answers: ['150'],
                  placeholder: 'a number',
                  hint: '1×200 + (−1)×50.',
                  solution: '150 — a big score marks a strong bright-to-dark edge. On flat [200, 200] it would be 0.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'The flat case',
                  prompt: 'Same kernel on [200, 200]. What is the score?',
                  answers: ['0'],
                  placeholder: 'a number',
                  hint: 'Equal neighbours cancel.',
                  solution: '0 — no brightness change, no edge. Edge detectors are silence-on-flat by design.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'On a perfectly flat region, an edge kernel outputs…',
                  options: ['255', 'a huge number', 'about 0', 'negative infinity'],
                  answerIndex: 2,
                  feedbackCorrect: 'Right — equal neighbours cancel: no change, no edge, score ~0.',
                  feedbackWrong: 'Equal pixels cancel out (+1·v −1·v = 0) — flat means no edge.',
                },
              ],
            },
            {
              id: 'cv-cnn',
              name: 'CNNs',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'A CNN stacks convolutions: early layers find edges, later layers combine them into shapes and objects.',
              body: [
                {
                  kind: 'p',
                  text: 'The classic recipe: convolution layers detect patterns, pooling layers shrink the grid, then the result is flattened into a plain network that outputs class scores.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'reorder',
                  title: 'Assemble the CNN',
                  prompt: 'Order the layers of a classic image classifier.',
                  steps: [
                    'Input image (pixel grid)',
                    'Convolution layers detect local patterns',
                    'Pooling shrinks the feature maps',
                    'Flatten into a vector',
                    'Dense layer outputs class scores',
                  ],
                  hint: 'Pixels → conv → pool → flatten → dense.',
                  solution: 'Image → convolutions → pooling → flatten → dense classifier. Edges become shapes become objects.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Early CNN layers tend to detect ____ while deeper layers detect ____.',
                  options: [
                    'objects / edges',
                    'edges / object parts and objects',
                    'labels / pixels',
                    'nothing / everything',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — simple patterns first, composed into complex ones with depth.',
                  feedbackWrong: 'It builds up: edges early, textures and object parts deeper.',
                },
              ],
            },
            {
              id: 'cv-check',
              name: 'Vision check',
              type: 'quiz',
              xp: 75,
              estMinutes: 5,
              intro: 'Pixels, kernels, edges, CNNs — confirm the chain before the boss.',
              body: [
                { kind: 'p', text: 'If you can convolve a 2×2 patch by hand, you understand the core of a CNN.' },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'One more patch',
                  prompt: 'Patch [[1, 1], [1, 1]] with kernel [[1, 0], [0, 1]] — what is the result?',
                  answers: ['2'],
                  placeholder: 'a number',
                  hint: '1×1 + 1×1.',
                  solution: '2 — the two diagonal ones. You now convolve on sight.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'A colour image has how many number-grids (channels)?',
                  options: ['1', '3 (red, green, blue)', '255', '10'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — one grid each for R, G and B.',
                  feedbackWrong: 'Colour = three stacked grids: red, green, blue.',
                },
                {
                  id: 'q2',
                  prompt: 'Pooling layers mainly…',
                  options: ['add colour', 'shrink feature maps while keeping strong signals', 'label images', 'increase resolution'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — downsample, keep the strongest responses.',
                  feedbackWrong: 'Pooling downsamples the grid, keeping the strongest activations.',
                },
              ],
            },
            {
              id: 'cv-boss',
              name: 'Vision boss',
              type: 'boss',
              xp: 200,
              estMinutes: 10,
              intro: 'Detect an edge in a real row of pixels, end to end. Clear it to unlock Reinforcement Learning.',
              body: [
                {
                  kind: 'p',
                  text: 'Row of pixels: [10, 10, 200, 200]. Slide kernel [+1, −1] across it — three positions, three scores.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Challenge 1 — position 1',
                  prompt: 'Kernel on [10, 10]: what is the score?',
                  answers: ['0'],
                  placeholder: 'a number',
                  hint: '1×10 + (−1)×10.',
                  solution: '0 — flat region, no edge.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Challenge 2 — position 2',
                  prompt: 'Kernel on [10, 200]: what is the score?',
                  answers: ['-190', '−190'],
                  placeholder: 'a number (can be negative)',
                  hint: '1×10 + (−1)×200.',
                  solution: '−190 — a strong dark-to-bright edge. The sign tells you the direction of the jump.',
                },
                {
                  id: 't3',
                  kind: 'build-it',
                  title: 'Challenge 3 — code the edge scanner',
                  prompt: 'Write a function that slides [+1, −1] over any pixel row.',
                  requirements: [
                    'Loops over adjacent pixel pairs',
                    'Computes row[i] − row[i+1] for each pair',
                    'Returns the list of scores',
                    'edge_scores([10, 10, 200, 200]) returns [0, -190, 0]',
                  ],
                  hint: 'range(len(row) − 1), append row[i] − row[i+1].',
                  solution: `def edge_scores(row):
    scores = []
    for i in range(len(row) - 1):
        scores.append(row[i] - row[i+1])
    return scores

print(edge_scores([10, 10, 200, 200]))  # [0, -190, 0]`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Where is the edge in [10, 10, 200, 200]?',
                  options: [
                    'between positions 1 and 2 (the 10→200 jump)',
                    'at the very start',
                    'at the very end',
                    'there is no edge',
                  ],
                  answerIndex: 0,
                  feedbackCorrect: 'Right — the only non-zero score sits exactly on the brightness jump.',
                  feedbackWrong: 'The non-zero score (−190) marks the 10→200 jump — that is the edge.',
                },
              ],
            },
          ],
        },
      ],
    },
    // =====================================================================
    // GALAXY 6 — REINFORCEMENT LEARNING
    // =====================================================================
    {
      id: 'reinforcement-learning',
      name: 'Reinforcement Learning',
      description: 'Agents that learn by trial, error, and reward.',
      systems: [
        {
          id: 'agents-and-rewards',
          name: 'Agents & rewards',
          blurb: 'No labels here — just actions, consequences, and scores.',
          planets: [
            {
              id: 'rl-loop',
              name: 'The RL loop',
              type: 'lesson',
              xp: 50,
              estMinutes: 6,
              intro: 'An agent acts in an environment, gets a reward, and updates — no labelled answers, just consequences.',
              body: [
                {
                  kind: 'p',
                  text: 'The loop: the agent observes the state, picks an action, the environment returns a reward and a new state, repeat. The goal is to maximise total reward over time — not the next reward, the total.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'reorder',
                  title: 'Order the loop',
                  prompt: 'Arrange one step of the agent-environment loop.',
                  steps: [
                    'Agent observes the current state',
                    'Agent picks an action',
                    'Environment returns a reward',
                    'Environment moves to a new state',
                    'Agent updates its strategy',
                  ],
                  hint: 'Observe → act → reward → new state → learn.',
                  solution: 'Observe → act → reward → next state → update. Every RL algorithm runs this loop.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'What replaces labelled answers in RL?',
                  options: [
                    'nothing — RL uses labels',
                    'reward signals from the environment',
                    'bigger datasets',
                    'human graders per step',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — the reward is the only feedback the agent gets.',
                  feedbackWrong: 'No labels — the agent learns purely from rewards.',
                },
              ],
            },
            {
              id: 'rl-explore',
              name: 'Explore vs exploit',
              type: 'lesson',
              xp: 50,
              estMinutes: 6,
              intro: 'Stick with the best-known move (exploit) or try something new (explore)? Every agent faces this trade-off.',
              body: [
                {
                  kind: 'p',
                  text: 'Always exploiting means you may never discover a better option; always exploring means you never cash in what you know. Agents mix both — e.g. explore 10% of the time (ε-greedy).',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Name the move',
                  prompt: 'A food-delivery app keeps recommending your usual order instead of showing new restaurants. Is that exploring or exploiting?',
                  answers: ['exploiting', 'exploit', 'exploitation'],
                  placeholder: 'one word',
                  hint: 'It is cashing in on what it already knows you like.',
                  solution: 'Exploiting — using the best-known option. Occasionally showing a new restaurant would be exploring.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Name the other move',
                  prompt: 'A chess bot plays a random opening it has never tried, just to see what happens. One word — exploring or exploiting?',
                  answers: ['exploring', 'explore', 'exploration'],
                  placeholder: 'one word',
                  hint: 'It is gathering information, not maximising.',
                  solution: 'Exploring — sacrificing short-term score to learn something new.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'An agent that NEVER explores risks…',
                  options: [
                    'nothing — that is optimal',
                    'getting stuck on a worse option and missing better ones',
                    'exploring too much',
                    'negative rewards only',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — without exploration you can lock onto a mediocre strategy forever.',
                  feedbackWrong: 'Never exploring means never finding the better options you have not tried.',
                },
              ],
            },
            {
              id: 'rl-rewards',
              name: 'Total reward',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'Agents maximise the SUM of rewards over an episode, not just the next one.',
              body: [
                {
                  kind: 'p',
                  text: 'A move that scores 0 now but sets up a +10 later beats a greedy +2. Summing rewards over the whole episode is what makes agents plan ahead.',
                },
                {
                  kind: 'code',
                  lang: 'text',
                  code: `episode rewards: [1, 0, 0, 10]`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Score the episode',
                  prompt: 'What is the total reward of the episode [1, 0, 0, 10]?',
                  answers: ['11'],
                  placeholder: 'a number',
                  hint: 'Just add them up.',
                  solution: '11 — 1 + 0 + 0 + 10. The two zero steps were worth it for the +10 payoff.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Which episode is better for the agent?',
                  options: ['[2, 2, 2] (total 6)', '[0, 0, 10] (total 10)', 'they are equal', 'the shorter one always'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — total reward is what counts: 10 beats 6.',
                  feedbackWrong: 'Compare totals: 0+0+10 = 10 beats 2+2+2 = 6.',
                },
              ],
            },
            {
              id: 'rl-discount',
              name: 'Discounting the future',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'A reward tomorrow is worth slightly less than a reward now — the discount factor γ encodes that.',
              body: [
                {
                  kind: 'p',
                  text: 'With discount γ = 0.9, a reward k steps away is worth reward × γᵏ. It keeps far-future rewards from dominating and the math stable: value = r₀ + γ·r₁ + γ²·r₂ + …',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Discount one step',
                  prompt: 'γ = 0.9. What is a +10 reward one step in the future worth now? (number only)',
                  answers: ['9', '9.0'],
                  placeholder: 'a number',
                  hint: '10 × 0.9.',
                  solution: '9 — one step of discounting: 10 × 0.9. Two steps away it would be 10 × 0.81 = 8.1.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Two-step value',
                  prompt: 'Rewards [5 now, 10 next step], γ = 0.5. Total discounted value = 5 + 0.5×10 = ?',
                  answers: ['10', '10.0'],
                  placeholder: 'a number',
                  hint: '5 + 5.',
                  solution: '10 — the future +10 only counts for 5 after discounting.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'A discount factor γ close to 0 makes the agent…',
                  options: [
                    'far-sighted (values distant rewards)',
                    'short-sighted (only cares about immediate reward)',
                    'explore more',
                    'stop learning',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — small γ crushes future rewards, so only "now" matters.',
                  feedbackWrong: 'γ near 0 wipes out future terms — the agent becomes greedy for immediate reward.',
                },
              ],
            },
            {
              id: 'rl-check',
              name: 'Agent check',
              type: 'quiz',
              xp: 75,
              estMinutes: 5,
              intro: 'Loop, trade-off, totals, discount — the four ideas every RL paper assumes.',
              body: [
                { kind: 'p', text: 'These four concepts underpin everything from game bots to robot control.' },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Value a delayed win',
                  prompt: 'γ = 0.9. A +100 reward two steps away is worth 100 × 0.9 × 0.9 = ? now.',
                  answers: ['81', '81.0'],
                  placeholder: 'a number',
                  hint: '100 × 0.81.',
                  solution: '81 — each step of delay multiplies by γ once.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'ε-greedy with ε = 0.1 means the agent explores…',
                  options: ['never', 'about 10% of the time', '90% of the time', 'exactly once'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — a small slice of random actions keeps discovery alive.',
                  feedbackWrong: 'ε is the exploration rate: 0.1 → explore ~10% of steps.',
                },
              ],
            },
            {
              id: 'rl-boss',
              name: 'RL boss',
              type: 'boss',
              xp: 200,
              estMinutes: 10,
              intro: 'Choose the best path like an agent would. Clear it to unlock MLOps.',
              body: [
                {
                  kind: 'p',
                  text: 'A robot picks one of two paths. Path A rewards [3, 3]. Path B rewards [0, 8]. Discount γ = 0.5 applies to the second step of each path.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Challenge 1 — value path A',
                  prompt: 'Path A = 3 + 0.5×3. What is its discounted value?',
                  answers: ['4.5'],
                  placeholder: 'a number',
                  hint: '3 + 1.5.',
                  solution: '4.5 — the second +3 is halved by the discount.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Challenge 2 — value path B',
                  prompt: 'Path B = 0 + 0.5×8. What is its discounted value?',
                  answers: ['4', '4.0'],
                  placeholder: 'a number',
                  hint: '0 + 4.',
                  solution: '4.0 — the big +8 loses half its value for arriving late.',
                },
                {
                  id: 't3',
                  kind: 'short-answer',
                  title: 'Challenge 3 — decide',
                  prompt: 'Which path should the agent exploit — A or B?',
                  answers: ['a', 'path a'],
                  placeholder: 'A or B',
                  hint: 'Compare 4.5 vs 4.0.',
                  solution: 'A — 4.5 beats 4.0. Note that WITHOUT discounting, B (8) would beat A (6): γ changes the decision.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'With γ = 1 (no discounting), which path wins?',
                  options: ['A (total 6)', 'B (total 8)', 'still a tie', 'neither'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — undiscounted, B’s 8 beats A’s 6. The discount factor changed the choice.',
                  feedbackWrong: 'Undiscounted totals: A = 6, B = 8 — B wins. γ genuinely changes decisions.',
                },
              ],
            },
          ],
        },
      ],
    },
    // =====================================================================
    // GALAXY 7 — MLOPS
    // =====================================================================
    {
      id: 'mlops',
      name: 'MLOps',
      description: 'Ship, monitor, and maintain models in production.',
      systems: [
        {
          id: 'ship-it',
          name: 'Ship it',
          blurb: 'A model in a notebook helps nobody — production is the point.',
          planets: [
            {
              id: 'ops-lifecycle',
              name: 'The ML lifecycle',
              type: 'lesson',
              xp: 50,
              estMinutes: 6,
              intro: 'Training a model is maybe 20% of the job. The rest is getting it into production and keeping it healthy.',
              body: [
                {
                  kind: 'p',
                  text: 'The lifecycle: collect data → train → evaluate → package → deploy → monitor → retrain. It is a loop, not a line — production feedback drives the next training round.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'reorder',
                  title: 'Order the lifecycle',
                  prompt: 'Arrange the ML lifecycle stages.',
                  steps: [
                    'Collect & prepare data',
                    'Train the model',
                    'Evaluate on held-out data',
                    'Package & deploy to production',
                    'Monitor live performance',
                    'Retrain when performance drops',
                  ],
                  hint: 'Data → train → evaluate → deploy → monitor → retrain.',
                  solution: 'Data → train → evaluate → deploy → monitor → retrain, and around again. It is a loop.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'After deployment, the lifecycle…',
                  options: ['is finished', 'loops — monitoring feeds the next retrain', 'restarts from scratch', 'needs no data'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — production is the start of the loop, not the end.',
                  feedbackWrong: 'Deployment is not the finish line: monitor, then retrain with what you learn.',
                },
              ],
            },
            {
              id: 'ops-versioning',
              name: 'Version everything',
              type: 'lesson',
              xp: 50,
              estMinutes: 6,
              intro: 'To reproduce (or roll back) a model, you must version three things — code alone is not enough.',
              body: [
                {
                  kind: 'p',
                  text: 'The same code on different data gives a different model. Reproducibility needs versions of: the code, the data, and the trained model artifact (plus its config). Tools like git, DVC and model registries exist for exactly this.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'The missing ingredient',
                  prompt: 'A teammate has your exact training code but gets a different model. Besides code, what else must be versioned to reproduce it? (one word)',
                  answers: ['data', 'the data', 'dataset', 'the dataset'],
                  placeholder: 'one word',
                  hint: 'Same code + different ____ = different model.',
                  solution: 'Data — version code, data AND the model artifact. Any one missing breaks reproducibility.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Why version the trained model artifact itself?',
                  options: [
                    'To make files bigger',
                    'So you can roll back instantly when a new model misbehaves',
                    'It is required by Python',
                    'To avoid writing tests',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Exactly — rollback is the fastest fix when a deploy goes wrong.',
                  feedbackWrong: 'A registry of past models lets you roll back in minutes, not days.',
                },
              ],
            },
            {
              id: 'ops-drift',
              name: 'Monitoring & drift',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'Models rot. The world changes; the training data does not. That gap is called drift.',
              body: [
                {
                  kind: 'p',
                  text: 'Data drift: the inputs change (new slang, new products, a pandemic). Concept drift: the input→output relationship itself changes. Either way, accuracy quietly decays — monitoring is how you notice.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Diagnose it',
                  prompt: 'A spam filter trained in 2020 slowly worsens as spammers invent new phrasing. This decay is called ____. (one word)',
                  answers: ['drift', 'data drift', 'concept drift'],
                  placeholder: 'one word',
                  hint: 'The world moved; the model stood still.',
                  solution: 'Drift — the live data no longer matches the training data. Monitoring catches it; retraining fixes it.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'The standard cure for detected drift is…',
                  options: ['a faster server', 'retraining on fresh data', 'ignoring it', 'more layers'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — retrain on data that reflects today’s world.',
                  feedbackWrong: 'Drift means stale training data — retrain on fresh data.',
                },
              ],
            },
            {
              id: 'ops-cicd',
              name: 'Testing & CI/CD',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'ML pipelines get the same discipline as software: automated tests and gated deploys.',
              body: [
                {
                  kind: 'p',
                  text: 'Before a new model ships, CI runs the test suite: data checks (schema, missing values) and a quality gate — e.g. "deploy only if new accuracy ≥ old accuracy". A bad model should fail the pipeline, not reach users.',
                },
                {
                  kind: 'code',
                  lang: 'python',
                  code: `if new_accuracy >= old_accuracy:
    print("deploy")
else:
    print("keep")`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'predict-output',
                  title: 'Run the quality gate',
                  prompt: 'old_accuracy = 0.91, new_accuracy = 0.88. What does the gate print?',
                  code: `old_accuracy = 0.91
new_accuracy = 0.88
if new_accuracy >= old_accuracy:
    print("deploy")
else:
    print("keep")`,
                  answers: ['keep'],
                  placeholder: 'deploy or keep',
                  hint: '0.88 is not ≥ 0.91.',
                  solution: 'keep — the gate blocks the worse model. That single if-statement is the heart of ML CI/CD.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'A model quality gate exists to…',
                  options: [
                    'slow the team down',
                    'stop a worse model from replacing a better one automatically',
                    'skip evaluation',
                    'rename the model',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — no regression reaches production unnoticed.',
                  feedbackWrong: 'It automatically blocks deploys that would make things worse.',
                },
              ],
            },
            {
              id: 'ops-check',
              name: 'Ops check',
              type: 'quiz',
              xp: 75,
              estMinutes: 5,
              intro: 'Lifecycle, versioning, drift, gates — the production vocabulary in one pass.',
              body: [
                {
                  kind: 'p',
                  text: 'If an interviewer asks "what happens after training?", this planet is your answer.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Complete the trio',
                  prompt: 'Reproducibility requires versioning code, the model, and the ____. (one word)',
                  answers: ['data', 'dataset'],
                  placeholder: 'one word',
                  hint: 'The third ingredient besides code and model.',
                  solution: 'data — code + data + model artifact, all three.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Which is a sign of drift in production?',
                  options: [
                    'accuracy slowly declining on live traffic',
                    'the server restarting',
                    'faster response times',
                    'more users',
                  ],
                  answerIndex: 0,
                  feedbackCorrect: 'Right — quiet accuracy decay on live data is the classic drift symptom.',
                  feedbackWrong: 'Watch the model’s live accuracy: a slow slide means drift.',
                },
              ],
            },
            {
              id: 'ops-boss',
              name: 'MLOps boss',
              type: 'boss',
              xp: 200,
              estMinutes: 10,
              intro: 'Run an incident like an ML engineer. Clear it to unlock Generative AI.',
              body: [
                {
                  kind: 'p',
                  text: 'Incident: your fraud model’s live accuracy fell from 95% to 82% over two months. Traffic and servers are healthy. Walk the response.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Challenge 1 — name the likely cause',
                  prompt: 'Healthy infra + slow accuracy decay over months points to ____. (one word)',
                  answers: ['drift', 'data drift', 'concept drift'],
                  placeholder: 'one word',
                  hint: 'Fraudsters adapt; your training data did not.',
                  solution: 'Drift — fraud patterns changed; the model’s training data no longer represents reality.',
                },
                {
                  id: 't2',
                  kind: 'reorder',
                  title: 'Challenge 2 — order the response',
                  prompt: 'Arrange the incident response steps.',
                  steps: [
                    'Confirm the drop with monitoring dashboards',
                    'Roll back or mitigate if losses are severe',
                    'Collect and label fresh, recent data',
                    'Retrain the model on the fresh data',
                    'Pass the quality gate, then deploy',
                    'Tighten monitoring to catch the next drift sooner',
                  ],
                  hint: 'Verify → stop the bleeding → new data → retrain → gated deploy → learn.',
                  solution: 'Verify, mitigate, fresh data, retrain, gated deploy, better monitoring — the standard drift playbook.',
                },
                {
                  id: 't3',
                  kind: 'build-it',
                  title: 'Challenge 3 — design the guardrails',
                  prompt: 'Write down the guardrails you would add so this never surprises you again, then confirm.',
                  requirements: [
                    'A live accuracy metric with an alert threshold (e.g. alert below 90%)',
                    'Scheduled retraining on fresh data (e.g. monthly)',
                    'A quality gate comparing new vs old model before deploy',
                    'One-click rollback to the previous model version',
                  ],
                  hint: 'Alert, retrain cadence, gate, rollback.',
                  solution: `Monitoring : live accuracy + alert if < 90%
Retraining : monthly on the latest labelled data
Gate       : deploy only if new_accuracy >= old_accuracy
Rollback   : model registry keeps every version, one-click revert`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Why keep the previous model version deployable at all times?',
                  options: [
                    'nostalgia',
                    'instant rollback when a new deploy misbehaves',
                    'to use more storage',
                    'models expire otherwise',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Exactly — rollback turns a crisis into a five-minute fix.',
                  feedbackWrong: 'A kept old version means recovery is one click, not one week.',
                },
              ],
            },
          ],
        },
      ],
    },
    // =====================================================================
    // GALAXY 8 — GENERATIVE AI
    // =====================================================================
    {
      id: 'generative-ai',
      name: 'Generative AI',
      description: 'Large language models, diffusion, and prompting.',
      systems: [
        {
          id: 'llm-foundations',
          name: 'LLM foundations',
          blurb: 'How next-token prediction became the most useful trick in AI.',
          planets: [
            {
              id: 'gen-next-token',
              name: 'Next-token prediction',
              type: 'lesson',
              xp: 50,
              estMinutes: 6,
              intro: 'Under the hood, an LLM does one thing: predict the next token, again and again.',
              body: [
                {
                  kind: 'p',
                  text: 'Given "The capital of France is", the model assigns a probability to every possible next token — "Paris" scores highest — appends it, and repeats. Long answers are just many next-token steps chained together.',
                },
                {
                  kind: 'code',
                  lang: 'text',
                  code: `"The capital of France is" →
  Paris   0.92
  Lyon    0.03
  the     0.01  ...`,
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Predict like a model',
                  prompt: 'Given the probabilities above, which token does greedy decoding pick?',
                  answers: ['paris'],
                  placeholder: 'one word',
                  hint: 'Greedy = highest probability.',
                  solution: 'Paris — greedy decoding always takes the top-probability token (0.92).',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'An LLM fundamentally learns to…',
                  options: [
                    'search the internet',
                    'predict the next token given the previous ones',
                    'store every sentence ever written',
                    'run Python',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — everything else emerges from that one objective.',
                  feedbackWrong: 'The core objective is next-token prediction over huge text corpora.',
                },
              ],
            },
            {
              id: 'gen-temperature',
              name: 'Temperature & sampling',
              type: 'lesson',
              xp: 50,
              estMinutes: 6,
              intro: 'Temperature is the creativity dial: low = predictable, high = surprising.',
              body: [
                {
                  kind: 'p',
                  text: 'Instead of always taking the top token, models can sample from the distribution. Low temperature sharpens it (near-greedy, good for facts and code); high temperature flattens it (more variety, good for brainstorming — and more mistakes).',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Set the dial — case 1',
                  prompt: 'You are generating legal boilerplate that must be exact and consistent. Low or high temperature?',
                  answers: ['low'],
                  placeholder: 'low or high',
                  hint: 'Exact and repeatable → less randomness.',
                  solution: 'Low — near-deterministic output.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Set the dial — case 2',
                  prompt: 'Now you want 20 wildly different taglines for a soda brand. Low or high?',
                  answers: ['high'],
                  placeholder: 'low or high',
                  hint: 'Variety is the goal.',
                  solution: 'High — a flatter distribution gives the variety brainstorming needs.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Raising the temperature makes output…',
                  options: ['more deterministic', 'more varied and random', 'shorter', 'always better'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — a flatter distribution means more surprising picks.',
                  feedbackWrong: 'Higher temperature = flatter distribution = more randomness.',
                },
              ],
            },
            {
              id: 'gen-prompting',
              name: 'Prompting',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'A prompt is the model’s entire world. Clear role, task, context and format beat vague hoping.',
              body: [
                {
                  kind: 'p',
                  text: 'Strong prompts state: who the model is (role), what to do (task), what it needs to know (context), and what the answer should look like (format). Examples ("few-shot") help even more.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'fix-bug',
                  title: 'Pick the better prompt',
                  prompt: 'You want a customer-support reply about a late order. Which prompt will work best?',
                  code: `# Goal: a short, polite reply to a customer
# whose order #4521 is 5 days late.`,
                  options: [
                    '"write something about orders"',
                    '"You are a support agent. Write a 3-sentence apology for order #4521 being 5 days late, offering a 10% refund."',
                    '"orders late why"',
                    '"be helpful"',
                  ],
                  answerIndex: 1,
                  hint: 'Look for role + task + context + format in one prompt.',
                  solution: 'Option 2 — it sets a role (support agent), task (apology), context (order #4521, 5 days) and format (3 sentences, 10% refund).',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: '"Few-shot" prompting means…',
                  options: [
                    'using a tiny model',
                    'including worked examples in the prompt',
                    'asking few questions',
                    'training for a few steps',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — examples in the prompt steer the pattern the model continues.',
                  feedbackWrong: 'Few-shot = show a few input→output examples inside the prompt itself.',
                },
              ],
            },
            {
              id: 'gen-rag',
              name: 'RAG',
              type: 'lesson',
              xp: 50,
              estMinutes: 7,
              intro: 'Retrieval-Augmented Generation: fetch the right documents first, then let the model answer from them.',
              body: [
                {
                  kind: 'p',
                  text: 'LLMs don’t know your private docs and can hallucinate. RAG fixes both: embed your documents, retrieve the chunks most similar to the question, paste them into the prompt, and instruct the model to answer from that context.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'reorder',
                  title: 'Assemble the RAG pipeline',
                  prompt: 'Order the steps of answering a question with RAG.',
                  steps: [
                    'Split documents into chunks and embed them',
                    'Embed the user’s question',
                    'Retrieve the chunks nearest to the question',
                    'Build a prompt: question + retrieved context',
                    'The LLM answers using that context',
                  ],
                  hint: 'Index docs → embed question → retrieve → augment prompt → generate.',
                  solution: 'Embed docs → embed question → retrieve nearest chunks → augmented prompt → grounded answer.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'RAG reduces hallucination because the model…',
                  options: [
                    'gets smaller',
                    'answers from retrieved real documents instead of memory alone',
                    'stops generating',
                    'uses higher temperature',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Exactly — grounding in retrieved text beats free-styling from memory.',
                  feedbackWrong: 'The retrieved documents ground the answer in real source text.',
                },
              ],
            },
            {
              id: 'gen-check',
              name: 'GenAI check',
              type: 'quiz',
              xp: 75,
              estMinutes: 5,
              intro: 'Tokens, temperature, prompts, RAG — the modern AI toolkit in review.',
              body: [
                { kind: 'p', text: 'These four ideas explain most of what you see in AI products today.' },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Complete the loop',
                  prompt: 'An LLM writes a paragraph by repeatedly predicting the next ____. (one word)',
                  answers: ['token', 'tokens'],
                  placeholder: 'one word',
                  hint: 'The unit from the NLP galaxy.',
                  solution: 'token — one at a time, appended and fed back in.',
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'For reproducible, factual output you want…',
                  options: ['high temperature', 'low temperature', 'no prompt', 'random sampling'],
                  answerIndex: 1,
                  feedbackCorrect: 'Right — low temperature keeps output focused and repeatable.',
                  feedbackWrong: 'Facts and consistency call for low temperature.',
                },
                {
                  id: 'q2',
                  prompt: 'Which technique grounds answers in YOUR documents?',
                  options: ['temperature', 'RAG', 'greedy decoding', 'tokenization'],
                  answerIndex: 1,
                  feedbackCorrect: 'Correct — retrieve relevant chunks, answer from them.',
                  feedbackWrong: 'RAG retrieves your documents and answers from that context.',
                },
              ],
            },
            {
              id: 'gen-boss',
              name: 'Generative AI boss',
              type: 'boss',
              xp: 200,
              estMinutes: 12,
              intro: 'The final boss of the AI/ML universe: design a real AI assistant end to end.',
              body: [
                {
                  kind: 'p',
                  text: 'Brief: build "DocsBot" — an assistant that answers employee questions from your company’s internal handbook, accurately and consistently.',
                },
              ],
              tasks: [
                {
                  id: 't1',
                  kind: 'short-answer',
                  title: 'Challenge 1 — pick the architecture',
                  prompt: 'The handbook is private and changes monthly. Which technique grounds DocsBot in it — fine-tuning every month, or RAG?',
                  answers: ['rag', 'retrieval augmented generation', 'retrieval-augmented generation'],
                  placeholder: 'your answer',
                  hint: 'Which approach picks up document changes without retraining?',
                  solution: 'RAG — re-indexing documents is cheap and instant; monthly fine-tuning is slow, costly and still hallucinates.',
                },
                {
                  id: 't2',
                  kind: 'short-answer',
                  title: 'Challenge 2 — set the dial',
                  prompt: 'DocsBot must give consistent, factual policy answers. Low or high temperature?',
                  answers: ['low'],
                  placeholder: 'low or high',
                  hint: 'Same answer for the same question, every time.',
                  solution: 'Low — policy answers should be near-deterministic.',
                },
                {
                  id: 't3',
                  kind: 'build-it',
                  title: 'Challenge 3 — write the system design',
                  prompt: 'Sketch DocsBot’s full design (on paper or in a doc), then confirm each element.',
                  requirements: [
                    'Handbook chunked and embedded into a vector index, re-indexed on updates',
                    'Per question: embed → retrieve top chunks → build the prompt with that context',
                    'System prompt sets role, format, and "answer ONLY from the provided context"',
                    'Low temperature for consistency',
                    'A fallback: say "I don’t know — ask HR" when retrieval finds nothing relevant',
                  ],
                  hint: 'Index, retrieve, grounded prompt, low temp, honest fallback.',
                  solution: `1. Index    : chunk handbook -> embeddings -> vector store (re-index on change)
2. Retrieve : embed question -> top-k nearest chunks
3. Prompt   : "You are DocsBot. Answer ONLY from the context below. <chunks> <question>"
4. Decode   : low temperature for consistent policy answers
5. Fallback : no relevant chunk found -> "I don't know — please ask HR"`,
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  prompt: 'Why must DocsBot be told to answer ONLY from the provided context?',
                  options: [
                    'to make answers longer',
                    'to stop it hallucinating policies that are not in the handbook',
                    'to save tokens',
                    'context is decorative',
                  ],
                  answerIndex: 1,
                  feedbackCorrect: 'Exactly — grounding instructions are the last line of defence against hallucination.',
                  feedbackWrong: 'Without that constraint the model may invent plausible-sounding policies.',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// THE OTHER 7 UNIVERSES — coming soon (dimmed, not clickable on the multiverse)
// ---------------------------------------------------------------------------

const comingSoonUniverse = (
  id: string,
  name: string,
  tagline: string,
  colors: [string, string, string],
  scale: number
): Universe => ({
  id,
  name,
  tagline,
  accent: id,
  colors,
  scale,
  active: false,
  galaxies: [],
});

export const universes: Universe[] = [
  aiml,
  comingSoonUniverse('web-dev', 'Web Development', 'Build for the browser.', ['#7dd3fc', '#0ea5e9', '#0c3a5b'], 1.0),
  comingSoonUniverse('data-science', 'Data Science', 'Find stories in data.', ['#6ee7b7', '#10b981', '#064e3b'], 0.95),
  comingSoonUniverse('cybersecurity', 'Cybersecurity', 'Defend the systems.', ['#fca5a5', '#ef4444', '#5b1414'], 0.8),
  comingSoonUniverse('cloud-devops', 'Cloud & DevOps', 'Ship at scale.', ['#93c5fd', '#3b82f6', '#12275b'], 0.9),
  comingSoonUniverse('mobile-dev', 'Mobile Development', 'Apps in every pocket.', ['#fdba74', '#f97316', '#5b2a0c'], 0.75),
  comingSoonUniverse('cs-fundamentals', 'CS Fundamentals', 'Algorithms & data structures.', ['#c4b5fd', '#6366f1', '#20205b'], 0.85),
  comingSoonUniverse('game-dev', 'Game Development', 'Worlds you can play.', ['#f9a8d4', '#ec4899', '#5b1440'], 0.7),
];

// ---------------------------------------------------------------------------
// BADGES — awarded when every planet id in `requires` is completed.
// ---------------------------------------------------------------------------

export const badges: BadgeDef[] = [
  {
    id: 'first-contact',
    name: 'First Contact',
    description: 'Completed your very first planet.',
    glyph: '🚀',
    requires: ['py-variables'],
  },
  {
    id: 'python-novice',
    name: 'Python Novice',
    description: 'Cleared the Python basics boss.',
    glyph: '🐍',
    requires: ['py-basics-boss'],
  },
  {
    id: 'game-builder',
    name: 'Game Builder',
    description: 'Shipped the number-guessing game.',
    glyph: '🎮',
    requires: ['py-guessing-game'],
  },
  {
    id: 'pythonista',
    name: 'Pythonista',
    description: 'Cleared the Pythonic essentials boss.',
    glyph: '🧩',
    requires: ['py-essentials-boss'],
  },
  {
    id: 'data-wrangler',
    name: 'Data Wrangler',
    description: 'Loaded and explored your first dataset.',
    glyph: '🐼',
    requires: ['py-explore-data'],
  },
  {
    id: 'python-pilot',
    name: 'Python Pilot',
    description: 'Completed the entire Python galaxy.',
    glyph: '🛸',
    requires: ['py-data-boss'],
  },
  {
    id: 'ml-initiate',
    name: 'ML Initiate',
    description: 'Mastered the foundations of machine learning.',
    glyph: '🧠',
    requires: ['ml-foundations-boss'],
  },
  {
    id: 'regression-ranger',
    name: 'Regression Ranger',
    description: 'Built an end-to-end house-price predictor.',
    glyph: '📈',
    requires: ['reg-house-prices'],
  },
  {
    id: 'ml-navigator',
    name: 'ML Navigator',
    description: 'Conquered the Regression boss.',
    glyph: '🛰️',
    requires: ['reg-boss'],
  },
  {
    id: 'quiz-ace',
    name: 'Quiz Ace',
    description: 'Aced both knowledge checkpoints.',
    glyph: '🎯',
    requires: ['py-basics-check', 'ml-foundations-check'],
  },
  {
    id: 'net-runner',
    name: 'Net Runner',
    description: 'Ran a neural network by hand and beat the Deep Learning boss.',
    glyph: '🕸️',
    requires: ['dl-boss'],
  },
  {
    id: 'word-smith',
    name: 'Word Smith',
    description: 'Built a spam detector and cleared the NLP boss.',
    glyph: '📝',
    requires: ['nlp-boss'],
  },
  {
    id: 'eye-of-the-machine',
    name: 'Eye of the Machine',
    description: 'Detected edges by hand and cleared the Vision boss.',
    glyph: '👁️',
    requires: ['cv-boss'],
  },
  {
    id: 'reward-hacker',
    name: 'Reward Maximiser',
    description: 'Valued the futures and cleared the RL boss.',
    glyph: '🤖',
    requires: ['rl-boss'],
  },
  {
    id: 'ship-captain',
    name: 'Ship Captain',
    description: 'Ran a production incident and cleared the MLOps boss.',
    glyph: '🚢',
    requires: ['ops-boss'],
  },
  {
    id: 'universe-master',
    name: 'Universe Master',
    description: 'Designed DocsBot and conquered the entire AI/ML universe.',
    glyph: '🌌',
    requires: ['gen-boss'],
  },
];

// Add the longer teaching notes (pythonNotes.ts, aiNotes.ts) after each planet's concept note.
for (const planet of aiml.galaxies.flatMap((g) => g.systems.flatMap((s) => s.planets))) {
  planet.body = [...planet.body, ...(pythonNotes[planet.id] ?? aiNotes[planet.id] ?? [])];
}
