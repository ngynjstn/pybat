// PyBat problem bank.
// Each test is [callExpression, expectedExpression]; both are evaluated in Python.
// `starter`     - code preloaded into the editor (buggy code for debug categories).
// `solution`    - verified reference solution (matched against tests by .dist/validate.py).
// `explanation` - short "why" shown in the gated solution reveal.
// `concepts`    - tags that drive the mastery map.

const PROBLEM_SETS = [
  // ============================================================ WARMUP-1
  {
    id: "warmup1",
    name: "Warmup-1",
    blurb: "Simple warmup problems to get started, no loops",
    problems: [
      {
        id: "double_or_zero",
        desc: "Given an int n, return n doubled. But if n is negative, just return 0.",
        concepts: ["conditional expression", "comparison"],
        starter: "def double_or_zero(n):\n    ",
        solution: "def double_or_zero(n):\n    return 0 if n < 0 else n * 2",
        explanation: "A conditional expression (`a if cond else b`) picks between two values inline. Negatives short-circuit to 0; everything else doubles.",
        tests: [
          ["double_or_zero(3)", "6"],
          ["double_or_zero(0)", "0"],
          ["double_or_zero(-4)", "0"],
          ["double_or_zero(10)", "20"],
        ],
      },
      {
        id: "greet",
        desc: 'Given a string name, return the string "Hello, <name>!". So greet("Alex") returns "Hello, Alex!".',
        concepts: ["string concatenation"],
        starter: "def greet(name):\n    ",
        solution: "def greet(name):\n    return 'Hello, ' + name + '!'",
        explanation: "Joining string literals around the variable with `+` builds the greeting. (An f-string `f'Hello, {name}!'` works too.)",
        tests: [
          ["greet('Alex')", "'Hello, Alex!'"],
          ["greet('Sam')", "'Hello, Sam!'"],
          ["greet('')", "'Hello, !'"],
        ],
      },
      {
        id: "is_even",
        desc: "Given an int n, return True if n is even, and False otherwise.",
        concepts: ["modulo", "boolean return"],
        starter: "def is_even(n):\n    ",
        solution: "def is_even(n):\n    return n % 2 == 0",
        explanation: "`n % 2` is the remainder after dividing by 2; it's 0 exactly when n is even. Returning the comparison directly gives a clean bool.",
        tests: [
          ["is_even(4)", "True"],
          ["is_even(7)", "False"],
          ["is_even(0)", "True"],
          ["is_even(-2)", "True"],
        ],
      },
      {
        id: "first_last",
        desc: "Given a non-empty string s, return a new string made of its first and last characters. With a 1-character string, the same character is used twice.",
        concepts: ["string indexing", "negative indexing"],
        starter: "def first_last(s):\n    ",
        solution: "def first_last(s):\n    return s[0] + s[-1]",
        explanation: "`s[0]` is the first character and `s[-1]` is the last (negative indexes count from the end). On a 1-char string both point at the same character.",
        tests: [
          ["first_last('code')", "'ce'"],
          ["first_last('a')", "'aa'"],
          ["first_last('python')", "'pn'"],
        ],
      },
      {
        id: "abs_diff",
        desc: "Given two ints a and b, return their absolute difference — the distance between them on the number line.",
        concepts: ["abs()", "arithmetic"],
        starter: "def abs_diff(a, b):\n    ",
        solution: "def abs_diff(a, b):\n    return abs(a - b)",
        explanation: "`abs()` drops the sign, so the order of subtraction doesn't matter — you always get the non-negative distance.",
        tests: [
          ["abs_diff(5, 2)", "3"],
          ["abs_diff(2, 5)", "3"],
          ["abs_diff(7, 7)", "0"],
          ["abs_diff(-3, 3)", "6"],
        ],
      },
      {
        id: "close_to_ten",
        desc: "Given an int n, return True if n is within 2 of 10 (inclusive). So 8 through 12 all count.",
        concepts: ["abs()", "comparison"],
        starter: "def close_to_ten(n):\n    ",
        solution: "def close_to_ten(n):\n    return abs(n - 10) <= 2",
        explanation: "The distance from 10 is `abs(n - 10)`; 'within 2' means that distance is 2 or less — one expression covers both sides.",
        tests: [
          ["close_to_ten(9)", "True"],
          ["close_to_ten(12)", "True"],
          ["close_to_ten(13)", "False"],
          ["close_to_ten(7)", "False"],
          ["close_to_ten(8)", "True"],
        ],
      },
      {
        id: "starts_hi",
        desc: 'Given a string s, return True if it starts with "hi" (case-sensitive), and False otherwise.',
        concepts: ["str.startswith"],
        starter: "def starts_hi(s):\n    ",
        solution: "def starts_hi(s):\n    return s.startswith('hi')",
        explanation: "`str.startswith` already returns a bool and safely handles short or empty strings, so no length check is needed.",
        tests: [
          ["starts_hi('hi there')", "True"],
          ["starts_hi('high five')", "True"],
          ["starts_hi('say hi')", "False"],
          ["starts_hi('Hi all')", "False"],
        ],
      },
    ],
  },

  // ============================================================ WARMUP-2
  {
    id: "warmup2",
    name: "Warmup-2",
    blurb: "Medium warmup string/list problems with loops",
    problems: [
      {
        id: "count_vowels",
        desc: "Given a string s, return the number of lowercase vowels (a, e, i, o, u) it contains.",
        concepts: ["iteration", "membership test", "counting"],
        starter: "def count_vowels(s):\n    ",
        solution: "def count_vowels(s):\n    return sum(1 for c in s if c in 'aeiou')",
        explanation: "`c in 'aeiou'` tests membership; summing 1 per matching character counts them. A plain loop with a counter works identically.",
        tests: [
          ["count_vowels('banana')", "3"],
          ["count_vowels('sky')", "0"],
          ["count_vowels('aeiou')", "5"],
          ["count_vowels('hello world')", "3"],
        ],
      },
      {
        id: "sum_to",
        desc: "Given a non-negative int n, return the sum of the numbers 1 through n inclusive. sum_to(0) is 0.",
        concepts: ["range", "sum()"],
        starter: "def sum_to(n):\n    ",
        solution: "def sum_to(n):\n    return sum(range(1, n + 1))",
        explanation: "`range(1, n + 1)` is 1..n inclusive (the stop value is excluded, hence +1). `sum()` adds them; an empty range sums to 0.",
        tests: [
          ["sum_to(5)", "15"],
          ["sum_to(1)", "1"],
          ["sum_to(0)", "0"],
          ["sum_to(10)", "55"],
        ],
      },
      {
        id: "echo",
        desc: "Given a string s and a non-negative int n, return a string made of n copies of s.",
        concepts: ["string repetition"],
        starter: "def echo(s, n):\n    ",
        solution: "def echo(s, n):\n    return s * n",
        explanation: "Multiplying a string by an int repeats it. `s * 0` is the empty string, which handles the n=0 case for free.",
        tests: [
          ["echo('ab', 3)", "'ababab'"],
          ["echo('x', 1)", "'x'"],
          ["echo('hi', 0)", "''"],
        ],
      },
      {
        id: "count_target",
        desc: "Given a list of ints nums and an int target, return how many times target appears in the list.",
        concepts: ["list.count"],
        starter: "def count_target(nums, target):\n    ",
        solution: "def count_target(nums, target):\n    return nums.count(target)",
        explanation: "Lists have a built-in `.count()` for exactly this. Writing the loop yourself is fine too, but the method is clearer.",
        tests: [
          ["count_target([1, 2, 2, 3], 2)", "2"],
          ["count_target([], 5)", "0"],
          ["count_target([4, 4, 4], 4)", "3"],
          ["count_target([1, 2, 3], 9)", "0"],
        ],
      },
      {
        id: "double_chars",
        desc: 'Given a string s, return a string where every character of s appears twice. double_chars("abc") returns "aabbcc".',
        concepts: ["string building", "join"],
        starter: "def double_chars(s):\n    ",
        solution: "def double_chars(s):\n    return ''.join(c * 2 for c in s)",
        explanation: "For each character build `c * 2`, then `''.join(...)` concatenates the pieces. Building with join avoids slow repeated `+=`.",
        tests: [
          ["double_chars('abc')", "'aabbcc'"],
          ["double_chars('')", "''"],
          ["double_chars('hi')", "'hhii'"],
        ],
      },
      {
        id: "has_adjacent_pair",
        desc: "Given a list of ints nums, return True if anywhere in the list the same value appears twice in a row.",
        concepts: ["index iteration", "adjacent comparison"],
        starter: "def has_adjacent_pair(nums):\n    ",
        solution: "def has_adjacent_pair(nums):\n    return any(nums[i] == nums[i + 1] for i in range(len(nums) - 1))",
        explanation: "Compare each element to its neighbor `nums[i+1]`. Stopping at `len(nums) - 1` keeps the +1 index in bounds; `any()` short-circuits on the first match.",
        tests: [
          ["has_adjacent_pair([1, 2, 2, 3])", "True"],
          ["has_adjacent_pair([1, 2, 3])", "False"],
          ["has_adjacent_pair([5, 5])", "True"],
          ["has_adjacent_pair([7])", "False"],
          ["has_adjacent_pair([1, 2, 1, 2])", "False"],
        ],
      },
    ],
  },

  // ============================================================ STRING-1
  {
    id: "string1",
    name: "String-1",
    blurb: "Basic python string problems -- no loops",
    problems: [
      {
        id: "wrap_brackets",
        desc: 'Given a string s, return it wrapped in square brackets: wrap_brackets("hi") returns "[hi]".',
        concepts: ["string concatenation"],
        starter: "def wrap_brackets(s):\n    ",
        solution: "def wrap_brackets(s):\n    return '[' + s + ']'",
        explanation: "Concatenate the literal brackets on either side of s. An empty s correctly gives '[]'.",
        tests: [
          ["wrap_brackets('hi')", "'[hi]'"],
          ["wrap_brackets('')", "'[]'"],
          ["wrap_brackets('a')", "'[a]'"],
        ],
      },
      {
        id: "first_half",
        desc: "Given a string s with an even length, return its first half. So first_half('woohoo') returns 'woo'.",
        concepts: ["slicing", "integer division"],
        starter: "def first_half(s):\n    ",
        solution: "def first_half(s):\n    return s[:len(s) // 2]",
        explanation: "`len(s) // 2` is the midpoint (integer division). Slicing up to it returns the first half.",
        tests: [
          ["first_half('woohoo')", "'woo'"],
          ["first_half('hi')", "'h'"],
          ["first_half('abcd')", "'ab'"],
        ],
      },
      {
        id: "shout",
        desc: 'Given a string s, return it in all uppercase with a "!" added at the end.',
        concepts: ["str.upper"],
        starter: "def shout(s):\n    ",
        solution: "def shout(s):\n    return s.upper() + '!'",
        explanation: "`str.upper()` returns an uppercased copy; append the exclamation mark afterward.",
        tests: [
          ["shout('hey')", "'HEY!'"],
          ["shout('Stop')", "'STOP!'"],
          ["shout('')", "'!'"],
        ],
      },
      {
        id: "middle_three",
        desc: "Given a string s of odd length, at least 3 characters long, return its middle 3 characters. middle_three('candy') returns 'and'.",
        concepts: ["slicing", "midpoint"],
        starter: "def middle_three(s):\n    ",
        solution: "def middle_three(s):\n    m = len(s) // 2\n    return s[m - 1:m + 2]",
        explanation: "The middle index is `len(s) // 2`. Slicing from one before it to two after (`m-1` up to but not including `m+2`) grabs exactly three characters.",
        tests: [
          ["middle_three('candy')", "'and'"],
          ["middle_three('xyz')", "'xyz'"],
          ["middle_three('spinach')", "'ina'"],
        ],
      },
      {
        id: "rotate_left",
        desc: "Given a non-empty string s, return it with its first character moved to the end. rotate_left('hello') returns 'elloh'.",
        concepts: ["slicing"],
        starter: "def rotate_left(s):\n    ",
        solution: "def rotate_left(s):\n    return s[1:] + s[0]",
        explanation: "`s[1:]` is everything after the first character; append the first character `s[0]` to the end.",
        tests: [
          ["rotate_left('hello')", "'elloh'"],
          ["rotate_left('ab')", "'ba'"],
          ["rotate_left('a')", "'a'"],
        ],
      },
      {
        id: "skip_first",
        desc: "Given two non-empty strings a and b, return a string made of both with their first characters removed. skip_first('Hello', 'There') returns 'ellohere'.",
        concepts: ["slicing"],
        starter: "def skip_first(a, b):\n    ",
        solution: "def skip_first(a, b):\n    return a[1:] + b[1:]",
        explanation: "`x[1:]` drops the first character of each string; concatenate the two tails. Single-char inputs become empty, giving ''.",
        tests: [
          ["skip_first('Hello', 'There')", "'ellohere'"],
          ["skip_first('ab', 'cd')", "'bd'"],
          ["skip_first('x', 'y')", "''"],
        ],
      },
    ],
  },

  // ============================================================ LIST-1
  {
    id: "list1",
    name: "List-1",
    blurb: "Basic python list problems -- no loops",
    problems: [
      {
        id: "first_last_same",
        desc: "Given a non-empty list of ints, return True if the first and last values are the same.",
        concepts: ["indexing", "negative indexing"],
        starter: "def first_last_same(nums):\n    ",
        solution: "def first_last_same(nums):\n    return nums[0] == nums[-1]",
        explanation: "`nums[-1]` is the last element. Comparing it to `nums[0]` returns a bool; a 1-element list compares an element with itself (True).",
        tests: [
          ["first_last_same([1, 2, 1])", "True"],
          ["first_last_same([1, 2, 3])", "False"],
          ["first_last_same([7])", "True"],
        ],
      },
      {
        id: "sum_three",
        desc: "Given a list of exactly 3 ints, return their sum.",
        concepts: ["sum()"],
        starter: "def sum_three(nums):\n    ",
        solution: "def sum_three(nums):\n    return sum(nums)",
        explanation: "`sum()` adds all elements of the list — no need to index them individually.",
        tests: [
          ["sum_three([1, 2, 3])", "6"],
          ["sum_three([5, 11, 2])", "18"],
          ["sum_three([0, 0, 0])", "0"],
        ],
      },
      {
        id: "rotate_once",
        desc: "Given a non-empty list of ints, return a new list with the first element moved to the end. rotate_once([1, 2, 3]) returns [2, 3, 1].",
        concepts: ["list slicing"],
        starter: "def rotate_once(nums):\n    ",
        solution: "def rotate_once(nums):\n    return nums[1:] + nums[:1]",
        explanation: "`nums[1:]` is the tail and `nums[:1]` is the first element as a one-item list; concatenating them rotates left and returns a new list.",
        tests: [
          ["rotate_once([1, 2, 3])", "[2, 3, 1]"],
          ["rotate_once([1])", "[1]"],
          ["rotate_once([4, 5])", "[5, 4]"],
        ],
      },
      {
        id: "larger_end",
        desc: "Given a non-empty list of ints, return the larger of its first and last elements.",
        concepts: ["max()", "negative indexing"],
        starter: "def larger_end(nums):\n    ",
        solution: "def larger_end(nums):\n    return max(nums[0], nums[-1])",
        explanation: "`max()` of the two end elements. `nums[-1]` grabs the last without needing the length.",
        tests: [
          ["larger_end([1, 2, 3])", "3"],
          ["larger_end([9, 2, 3])", "9"],
          ["larger_end([5])", "5"],
        ],
      },
      {
        id: "heads",
        desc: "Given two non-empty lists a and b, return a new 2-element list containing the first element of each.",
        concepts: ["list literal", "indexing"],
        starter: "def heads(a, b):\n    ",
        solution: "def heads(a, b):\n    return [a[0], b[0]]",
        explanation: "Build a fresh list with the two first elements. The values can be any type, not just ints.",
        tests: [
          ["heads([1, 2], [3, 4])", "[1, 3]"],
          ["heads([7], [8])", "[7, 8]"],
          ["heads(['x', 'y'], ['z'])", "['x', 'z']"],
        ],
      },
      {
        id: "middle_item",
        desc: "Given a list of ints with an odd length, return the middle element.",
        concepts: ["integer division", "indexing"],
        starter: "def middle_item(nums):\n    ",
        solution: "def middle_item(nums):\n    return nums[len(nums) // 2]",
        explanation: "For odd length, `len(nums) // 2` is exactly the middle index (e.g. length 5 → index 2).",
        tests: [
          ["middle_item([1, 2, 3])", "2"],
          ["middle_item([5])", "5"],
          ["middle_item([1, 2, 3, 4, 5])", "3"],
        ],
      },
    ],
  },

  // ============================================================ LOGIC-1
  {
    id: "logic1",
    name: "Logic-1",
    blurb: "Basic boolean logic puzzles -- if else and or not",
    problems: [
      {
        id: "free_shipping",
        desc: "An order ships free if the total is 50 or more, OR the customer is a member. Given a number total and a bool member, return True if shipping is free.",
        concepts: ["boolean or", "comparison"],
        starter: "def free_shipping(total, member):\n    ",
        solution: "def free_shipping(total, member):\n    return total >= 50 or member",
        explanation: "Either condition being true is enough, so combine them with `or`. The expression itself is a bool.",
        tests: [
          ["free_shipping(60, False)", "True"],
          ["free_shipping(20, True)", "True"],
          ["free_shipping(49.99, False)", "False"],
          ["free_shipping(50, False)", "True"],
        ],
      },
      {
        id: "can_ride",
        desc: "A rider may board if they are at least 12 years old AND at least 150 cm tall. Given ints age and height, return True if they can ride.",
        concepts: ["boolean and"],
        starter: "def can_ride(age, height):\n    ",
        solution: "def can_ride(age, height):\n    return age >= 12 and height >= 150",
        explanation: "Both conditions must hold, so join them with `and`. '>=' makes the boundary values (12, 150) pass.",
        tests: [
          ["can_ride(12, 150)", "True"],
          ["can_ride(11, 160)", "False"],
          ["can_ride(15, 140)", "False"],
          ["can_ride(20, 180)", "True"],
        ],
      },
      {
        id: "ticket_price",
        desc: "Tickets: under 5 years old is free (0), ages 5-17 pay 8, ages 18-64 pay 15, and 65+ pay 10. Given an int age, return the price.",
        concepts: ["if/elif chains", "ranges"],
        starter: "def ticket_price(age):\n    ",
        solution: "def ticket_price(age):\n    if age < 5:\n        return 0\n    if age <= 17:\n        return 8\n    if age <= 64:\n        return 15\n    return 10",
        explanation: "Check ranges in increasing order. Once `age < 5` is ruled out, `age <= 17` already implies age is at least 5 — so each test only needs its upper bound.",
        tests: [
          ["ticket_price(3)", "0"],
          ["ticket_price(10)", "8"],
          ["ticket_price(17)", "8"],
          ["ticket_price(30)", "15"],
          ["ticket_price(64)", "15"],
          ["ticket_price(65)", "10"],
        ],
      },
      {
        id: "valid_username",
        desc: "A username is valid if it is 3 to 12 characters long (inclusive) and contains only letters and digits. Given a string s, return True if it is valid. (Hint: s.isalnum())",
        concepts: ["chained comparison", "str.isalnum", "boolean and"],
        starter: "def valid_username(s):\n    ",
        solution: "def valid_username(s):\n    return 3 <= len(s) <= 12 and s.isalnum()",
        explanation: "Python lets you chain comparisons: `3 <= len(s) <= 12` reads like math. `str.isalnum()` is True only when every character is a letter or digit (and the string is non-empty).",
        tests: [
          ["valid_username('alex')", "True"],
          ["valid_username('ab')", "False"],
          ["valid_username('this_user')", "False"],
          ["valid_username('abcdefghijklm')", "False"],
          ["valid_username('user123')", "True"],
        ],
      },
      {
        id: "fizz_check",
        desc: "Given an int n, return 'fizzbuzz' if it is divisible by both 3 and 5, 'fizz' if only by 3, 'buzz' if only by 5, and otherwise the number itself as a string.",
        concepts: ["modulo", "if/elif order"],
        starter: "def fizz_check(n):\n    ",
        solution: "def fizz_check(n):\n    if n % 15 == 0:\n        return 'fizzbuzz'\n    if n % 3 == 0:\n        return 'fizz'\n    if n % 5 == 0:\n        return 'buzz'\n    return str(n)",
        explanation: "Test the combined 'divisible by both' case first (n % 15), otherwise a multiple of 15 would wrongly match the 'fizz' branch. Order matters in if/elif chains.",
        tests: [
          ["fizz_check(15)", "'fizzbuzz'"],
          ["fizz_check(9)", "'fizz'"],
          ["fizz_check(10)", "'buzz'"],
          ["fizz_check(7)", "'7'"],
        ],
      },
      {
        id: "need_umbrella",
        desc: "You need an umbrella if it is raining AND your jacket has no hood. Given bools raining and has_hood, return True if you need an umbrella.",
        concepts: ["boolean and/not"],
        starter: "def need_umbrella(raining, has_hood):\n    ",
        solution: "def need_umbrella(raining, has_hood):\n    return raining and not has_hood",
        explanation: "'no hood' is `not has_hood`. Combine with `raining` using `and` — both must be true.",
        tests: [
          ["need_umbrella(True, False)", "True"],
          ["need_umbrella(True, True)", "False"],
          ["need_umbrella(False, False)", "False"],
          ["need_umbrella(False, True)", "False"],
        ],
      },
    ],
  },

  // ============================================================ LOGIC-2
  {
    id: "logic2",
    name: "Logic-2",
    blurb: "Medium boolean logic puzzles -- if else and or not",
    problems: [
      {
        id: "round_to_ten",
        desc: "Given a non-negative int n, round it to the nearest multiple of 10. A ones digit of 5 or more rounds up. Do not use the built-in round().",
        concepts: ["modulo", "rounding logic"],
        starter: "def round_to_ten(n):\n    ",
        solution: "def round_to_ten(n):\n    return n - n % 10 + (10 if n % 10 >= 5 else 0)",
        explanation: "`n - n % 10` floors n down to a multiple of 10; add 10 back when the ones digit (`n % 10`) is 5 or more.",
        tests: [
          ["round_to_ten(12)", "10"],
          ["round_to_ten(15)", "20"],
          ["round_to_ten(37)", "40"],
          ["round_to_ten(40)", "40"],
          ["round_to_ten(5)", "10"],
        ],
      },
      {
        id: "total_cost",
        desc: "Given an int qty and a float price, return qty * price — but orders of 10 or more items get 10% off the total. Round the result to 2 decimal places.",
        concepts: ["conditional discount", "round()"],
        starter: "def total_cost(qty, price):\n    ",
        solution: "def total_cost(qty, price):\n    t = qty * price\n    if qty >= 10:\n        t *= 0.9\n    return round(t, 2)",
        explanation: "Compute the raw total, apply the 10% discount (multiply by 0.9) only when qty qualifies, then round to cents.",
        tests: [
          ["total_cost(5, 2.0)", "10.0"],
          ["total_cost(10, 2.0)", "18.0"],
          ["total_cost(20, 1.5)", "27.0"],
          ["total_cost(9, 3.0)", "27.0"],
        ],
      },
      {
        id: "dice_score",
        desc: "Two dice are rolled. The score is the sum of the two values, but if the roll is doubles (both dice the same), the score is doubled. Given ints a and b, return the score.",
        concepts: ["conditional expression"],
        starter: "def dice_score(a, b):\n    ",
        solution: "def dice_score(a, b):\n    return (a + b) * 2 if a == b else a + b",
        explanation: "When the dice match, double the sum; otherwise return the plain sum. A conditional expression captures both in one line.",
        tests: [
          ["dice_score(3, 4)", "7"],
          ["dice_score(5, 5)", "20"],
          ["dice_score(1, 1)", "4"],
          ["dice_score(6, 2)", "8"],
        ],
      },
      {
        id: "between",
        desc: "Given three ints a, b, c, return True if b is strictly between a and c — in either order. between(1, 2, 3) and between(3, 2, 1) are both True.",
        concepts: ["chained comparison", "boolean or"],
        starter: "def between(a, b, c):\n    ",
        solution: "def between(a, b, c):\n    return a < b < c or c < b < a",
        explanation: "b can be between when a is the low end (`a < b < c`) or when c is (`c < b < a`). 'Strictly' means `<`, so equal endpoints don't count.",
        tests: [
          ["between(1, 2, 3)", "True"],
          ["between(3, 2, 1)", "True"],
          ["between(1, 1, 3)", "False"],
          ["between(1, 5, 3)", "False"],
        ],
      },
      {
        id: "clamp",
        desc: "Given ints n, low, and high (low <= high), return n limited to the range [low, high]: values below low become low, values above high become high.",
        concepts: ["min/max", "clamping"],
        starter: "def clamp(n, low, high):\n    ",
        solution: "def clamp(n, low, high):\n    return max(low, min(n, high))",
        explanation: "`min(n, high)` caps the top; wrapping that in `max(low, ...)` lifts anything below the floor. This nested min/max idiom is the standard clamp.",
        tests: [
          ["clamp(5, 1, 10)", "5"],
          ["clamp(-3, 0, 10)", "0"],
          ["clamp(15, 0, 10)", "10"],
          ["clamp(0, 0, 10)", "0"],
        ],
      },
    ],
  },

  // ============================================================ STRING-2
  {
    id: "string2",
    name: "String-2",
    blurb: "Medium python string problems -- 1 loop",
    problems: [
      {
        id: "count_ab",
        desc: 'Given a string s, return the number of times "ab" appears in it. Count overlapping positions by checking every index.',
        concepts: ["substring search", "index iteration", "overlap"],
        starter: "def count_ab(s):\n    ",
        solution: "def count_ab(s):\n    return sum(1 for i in range(len(s) - 1) if s[i:i + 2] == 'ab')",
        explanation: "Check the 2-char window `s[i:i+2]` at each start index. Stopping at `len(s) - 1` keeps the window in bounds.",
        tests: [
          ["count_ab('abcab')", "2"],
          ["count_ab('aabb')", "1"],
          ["count_ab('xyz')", "0"],
          ["count_ab('ababab')", "3"],
        ],
      },
      {
        id: "remove_vowels",
        desc: "Given a string s, return it with all lowercase vowels (a, e, i, o, u) removed.",
        concepts: ["filtering", "join", "membership"],
        starter: "def remove_vowels(s):\n    ",
        solution: "def remove_vowels(s):\n    return ''.join(c for c in s if c not in 'aeiou')",
        explanation: "Keep only characters that are `not in 'aeiou'`, then join them back into a string.",
        tests: [
          ["remove_vowels('hello')", "'hll'"],
          ["remove_vowels('python')", "'pythn'"],
          ["remove_vowels('aeiou')", "''"],
          ["remove_vowels('xyz')", "'xyz'"],
        ],
      },
      {
        id: "every_other",
        desc: "Given a string s, return a string made of its characters at even indexes (0, 2, 4, ...).",
        concepts: ["extended slicing", "step"],
        starter: "def every_other(s):\n    ",
        solution: "def every_other(s):\n    return s[::2]",
        explanation: "The slice step `s[::2]` takes every second character starting at index 0 — exactly the even positions.",
        tests: [
          ["every_other('abcdef')", "'ace'"],
          ["every_other('hello')", "'hlo'"],
          ["every_other('x')", "'x'"],
          ["every_other('')", "''"],
        ],
      },
      {
        id: "reverse_words",
        desc: "Given a string of words separated by single spaces, return the words in reverse order, joined by single spaces.",
        concepts: ["str.split", "reversed", "join"],
        starter: "def reverse_words(s):\n    ",
        solution: "def reverse_words(s):\n    return ' '.join(reversed(s.split(' ')))",
        explanation: "Split into a list of words, reverse the list, then join with spaces. `s.split(' ')` keeps single-space behavior predictable.",
        tests: [
          ["reverse_words('one two three')", "'three two one'"],
          ["reverse_words('hello')", "'hello'"],
          ["reverse_words('a b')", "'b a'"],
        ],
      },
      {
        id: "cap_words",
        desc: "Given a string of words separated by single spaces, capitalize the first letter of each word and leave the rest of each word unchanged. (Note: str.title() would lowercase the rest — that's not what we want.)",
        concepts: ["str.split", "capitalization", "join"],
        starter: "def cap_words(s):\n    ",
        solution: "def cap_words(s):\n    return ' '.join(w[0].upper() + w[1:] for w in s.split(' '))",
        explanation: "For each word, uppercase only its first character and keep the tail `w[1:]` as-is — unlike `.title()`/`.capitalize()`, which would alter the rest.",
        tests: [
          ["cap_words('hello world')", "'Hello World'"],
          ["cap_words('hi THERE')", "'Hi THERE'"],
          ["cap_words('a b c')", "'A B C'"],
        ],
      },
    ],
  },

  // ============================================================ LIST-2
  {
    id: "list2",
    name: "List-2",
    blurb: "Medium python list problems -- 1 loop",
    problems: [
      {
        id: "sum_positive",
        desc: "Given a list of ints, return the sum of only the positive values. Return 0 if there are none.",
        concepts: ["filtering", "generator sum"],
        starter: "def sum_positive(nums):\n    ",
        solution: "def sum_positive(nums):\n    return sum(n for n in nums if n > 0)",
        explanation: "Sum only the elements passing `n > 0`. An empty selection sums to 0 automatically.",
        tests: [
          ["sum_positive([1, -2, 3])", "4"],
          ["sum_positive([-1, -2])", "0"],
          ["sum_positive([])", "0"],
          ["sum_positive([5, 5])", "10"],
        ],
      },
      {
        id: "count_evens",
        desc: "Given a list of ints, return the number of even values it contains.",
        concepts: ["modulo", "counting"],
        starter: "def count_evens(nums):\n    ",
        solution: "def count_evens(nums):\n    return sum(1 for n in nums if n % 2 == 0)",
        explanation: "Add 1 for each element where `n % 2 == 0`. Summing booleans (`sum(n % 2 == 0 for n in nums)`) works too.",
        tests: [
          ["count_evens([2, 1, 2, 3, 4])", "3"],
          ["count_evens([1, 3, 5])", "0"],
          ["count_evens([])", "0"],
          ["count_evens([0])", "1"],
        ],
      },
      {
        id: "spread",
        desc: "Given a non-empty list of ints, return the difference between its largest and smallest values.",
        concepts: ["max()", "min()"],
        starter: "def spread(nums):\n    ",
        solution: "def spread(nums):\n    return max(nums) - min(nums)",
        explanation: "The spread (range) is simply the maximum minus the minimum.",
        tests: [
          ["spread([10, 3, 5, 6])", "7"],
          ["spread([7, 2, 10, 9])", "8"],
          ["spread([2, 2])", "0"],
        ],
      },
      {
        id: "keep_short",
        desc: "Given a list of strings words and an int n, return a new list of the words whose length is strictly less than n, in their original order.",
        concepts: ["list comprehension", "filtering", "len()"],
        starter: "def keep_short(words, n):\n    ",
        solution: "def keep_short(words, n):\n    return [w for w in words if len(w) < n]",
        explanation: "A list comprehension keeps each word where `len(w) < n`, preserving the original order.",
        tests: [
          ["keep_short(['a', 'bbb', 'cc'], 3)", "['a', 'cc']"],
          ["keep_short(['hello'], 3)", "[]"],
          ["keep_short(['hi', 'to'], 5)", "['hi', 'to']"],
        ],
      },
      {
        id: "running_total",
        desc: "Given a list of ints, return a new list where each element is the sum of all values up to and including that position. running_total([1, 2, 3]) returns [1, 3, 6].",
        concepts: ["accumulator", "prefix sum"],
        starter: "def running_total(nums):\n    ",
        solution: "def running_total(nums):\n    out, t = [], 0\n    for n in nums:\n        t += n\n        out.append(t)\n    return out",
        explanation: "Keep a running accumulator `t`, add each value, and record the new total. This 'prefix sum' pattern shows up constantly.",
        tests: [
          ["running_total([1, 2, 3])", "[1, 3, 6]"],
          ["running_total([5])", "[5]"],
          ["running_total([])", "[]"],
          ["running_total([2, -2, 2])", "[2, 0, 2]"],
        ],
      },
    ],
  },

  // ============================================================ AI-1
  {
    id: "ai1",
    name: "AI-1",
    blurb: "Generative AI building blocks -- tokens, chunking, prompts, embeddings",
    problems: [
      {
        id: "estimate_tokens",
        desc: "LLM APIs bill by tokens, and a common rule of thumb is ~4 characters per token. Given a string text, return its estimated token count: the length divided by 4, rounded UP. Use (len(text) + 3) // 4.",
        concepts: ["ceiling division", "tokens"],
        starter: "def estimate_tokens(text):\n    ",
        solution: "def estimate_tokens(text):\n    return (len(text) + 3) // 4",
        explanation: "`(x + 3) // 4` is the integer trick for dividing by 4 and rounding up (ceiling division), so a partial token still counts as one.",
        tests: [
          ["estimate_tokens('')", "0"],
          ["estimate_tokens('abcd')", "1"],
          ["estimate_tokens('hello')", "2"],
          ["estimate_tokens('this is sixteen!')", "4"],
        ],
      },
      {
        id: "chunk_text",
        desc: "RAG pipelines split documents into chunks before embedding them. Given a string text and an int size, return a list of consecutive chunks of `size` characters each. The final chunk may be shorter. An empty text gives an empty list.",
        concepts: ["range with step", "slicing", "chunking"],
        starter: "def chunk_text(text, size):\n    ",
        solution: "def chunk_text(text, size):\n    return [text[i:i + size] for i in range(0, len(text), size)]",
        explanation: "Step through the text in jumps of `size` and slice each window. Slicing past the end just returns whatever remains, so the last chunk shrinks naturally.",
        tests: [
          ["chunk_text('abcdefg', 3)", "['abc', 'def', 'g']"],
          ["chunk_text('abcd', 2)", "['ab', 'cd']"],
          ["chunk_text('', 3)", "[]"],
          ["chunk_text('hello', 10)", "['hello']"],
        ],
      },
      {
        id: "chunk_with_overlap",
        desc: "Overlapping chunks preserve context across chunk boundaries. Given text, a chunk size, and an overlap (overlap < size), return chunks where each chunk starts (size - overlap) characters after the previous one. Start at index 0 and keep producing chunks while the start index is less than len(text). Each chunk is text[start:start+size].",
        concepts: ["sliding window", "overlap", "chunking"],
        starter: "def chunk_with_overlap(text, size, overlap):\n    ",
        solution: "def chunk_with_overlap(text, size, overlap):\n    step = size - overlap\n    return [text[i:i + size] for i in range(0, len(text), step)]",
        explanation: "The window advances by `size - overlap` each time, so consecutive chunks share `overlap` characters — keeping context that would otherwise be cut at a boundary.",
        tests: [
          ["chunk_with_overlap('abcdefgh', 4, 2)", "['abcd', 'cdef', 'efgh', 'gh']"],
          ["chunk_with_overlap('abcdef', 4, 2)", "['abcd', 'cdef', 'ef']"],
          ["chunk_with_overlap('abc', 5, 2)", "['abc']"],
        ],
      },
      {
        id: "build_prompt",
        desc: "RAG systems inject retrieved context into a prompt template. Given a string question and a list of context strings, return exactly:\n\nContext:\n- <context 1>\n- <context 2>\n...\n\nQuestion: <question>\nAnswer:\n\nThat is: the line 'Context:', one '- ' bullet line per context string, a blank line, the 'Question: ...' line, then the line 'Answer:' (no trailing newline).",
        concepts: ["string templating", "join", "prompt engineering"],
        starter: "def build_prompt(question, contexts):\n    ",
        solution: "def build_prompt(question, contexts):\n    bullets = '\\n'.join('- ' + c for c in contexts)\n    return 'Context:\\n' + bullets + '\\n\\nQuestion: ' + question + '\\nAnswer:'",
        explanation: "Join the contexts into '- ' bullet lines, then assemble the template. `\\n\\n` makes the blank line that separates context from the question. This is the core of a RAG prompt.",
        tests: [
          ["build_prompt('What is RAG?', ['Doc A', 'Doc B'])", "'Context:\\n- Doc A\\n- Doc B\\n\\nQuestion: What is RAG?\\nAnswer:'"],
          ["build_prompt('Why?', ['Because.'])", "'Context:\\n- Because.\\n\\nQuestion: Why?\\nAnswer:'"],
        ],
      },
      {
        id: "cosine_similarity",
        desc: "Vector search compares embeddings with cosine similarity: dot(a, b) / (|a| * |b|), where |v| is the square root of the sum of squares. Given two equal-length, non-zero lists of numbers a and b, return their cosine similarity rounded to 3 decimal places.",
        concepts: ["dot product", "vector norm", "embeddings"],
        starter: "def cosine_similarity(a, b):\n    ",
        solution: "def cosine_similarity(a, b):\n    import math\n    dot = sum(x * y for x, y in zip(a, b))\n    na = math.sqrt(sum(x * x for x in a))\n    nb = math.sqrt(sum(y * y for y in b))\n    return round(dot / (na * nb), 3)",
        explanation: "`zip` pairs the components for the dot product; each norm is the root of its sum of squares. Cosine similarity measures the angle between vectors — 1.0 means same direction, 0.0 means orthogonal. This is the heart of vector search.",
        tests: [
          ["cosine_similarity([1, 0], [1, 0])", "1.0"],
          ["cosine_similarity([1, 0], [0, 1])", "0.0"],
          ["cosine_similarity([1, 2], [2, 4])", "1.0"],
          ["cosine_similarity([1, 1], [1, 0])", "0.707"],
        ],
      },
      {
        id: "filter_stopwords",
        desc: "Before keyword search, pipelines often drop common 'stopwords'. Given a list of words and a list of stopwords, return a new list with all stopwords removed (case-sensitive), preserving order.",
        concepts: ["filtering", "membership", "list comprehension"],
        starter: "def filter_stopwords(words, stopwords):\n    ",
        solution: "def filter_stopwords(words, stopwords):\n    return [w for w in words if w not in stopwords]",
        explanation: "Keep each word that's `not in stopwords`. (For large stopword lists, converting to a `set` first makes the membership test much faster.)",
        tests: [
          ["filter_stopwords(['the', 'cat', 'sat'], ['the'])", "['cat', 'sat']"],
          ["filter_stopwords(['The', 'the'], ['the'])", "['The']"],
          ["filter_stopwords(['a', 'b'], [])", "['a', 'b']"],
        ],
      },
    ],
  },

  // ============================================================ AI-2
  {
    id: "ai2",
    name: "AI-2",
    blurb: "RAG pipeline problems -- scoring, ranking, packing context, citations",
    problems: [
      {
        id: "keyword_score",
        desc: "A simple retrieval score: how many distinct words the query and the chunk share, ignoring case. Given strings query and chunk, lowercase both, split on whitespace, and return the number of distinct words that appear in both.",
        concepts: ["set intersection", "str.lower", "retrieval"],
        starter: "def keyword_score(query, chunk):\n    ",
        solution: "def keyword_score(query, chunk):\n    return len(set(query.lower().split()) & set(chunk.lower().split()))",
        explanation: "Lowercasing makes the match case-insensitive; turning each into a `set` and taking the intersection `&` gives the shared distinct words. This is a bare-bones lexical retriever.",
        tests: [
          ["keyword_score('cat food', 'My cat loves food')", "2"],
          ["keyword_score('dog', 'cats only')", "0"],
          ["keyword_score('the cat the', 'the cat')", "2"],
          ["keyword_score('Cat', 'cat CAT')", "1"],
        ],
      },
      {
        id: "rank_top_k",
        desc: "After scoring, a retriever returns the best chunks. Given a list of chunks, a parallel list of numeric scores, and an int k, return the k chunks with the highest scores, best first. Chunks with equal scores keep their original relative order. If k exceeds the number of chunks, return them all.",
        concepts: ["sorting", "stable sort", "top-k", "ranking"],
        starter: "def rank_top_k(chunks, scores, k):\n    ",
        solution: "def rank_top_k(chunks, scores, k):\n    order = sorted(range(len(chunks)), key=lambda i: -scores[i])\n    return [chunks[i] for i in order[:k]]",
        explanation: "Sort the indexes by descending score (`-scores[i]`). Python's sort is stable, so equal scores keep their original order; take the first k. Sorting indexes keeps chunks and scores aligned.",
        tests: [
          ["rank_top_k(['a', 'b', 'c'], [1, 3, 2], 2)", "['b', 'c']"],
          ["rank_top_k(['a', 'b'], [5, 5], 2)", "['a', 'b']"],
          ["rank_top_k(['x', 'y', 'z'], [0, 1, 0], 5)", "['y', 'x', 'z']"],
        ],
      },
      {
        id: "pack_context",
        desc: "Context windows are limited, so retrieved chunks must fit a token budget. Given a list of chunks (in ranked order) and an int budget, walk the list in order and keep each chunk if adding its estimated tokens — (len(chunk) + 3) // 4 — keeps the running total at or under budget; otherwise skip it and keep checking later chunks. Return the kept chunks in order.",
        concepts: ["greedy budget", "accumulator", "token budget"],
        starter: "def pack_context(chunks, budget):\n    ",
        solution: "def pack_context(chunks, budget):\n    kept, total = [], 0\n    for c in chunks:\n        t = (len(c) + 3) // 4\n        if total + t <= budget:\n            kept.append(c)\n            total += t\n    return kept",
        explanation: "Greedily add each chunk only if it still fits the running token total. A too-big chunk is skipped, but smaller later chunks can still be added — this is how RAG fits retrieved text into a fixed context window.",
        tests: [
          ["pack_context(['abcd', 'efghijkl', 'mn'], 3)", "['abcd', 'efghijkl']"],
          ["pack_context(['abcdefgh'], 1)", "[]"],
          ["pack_context(['ab', 'cd'], 5)", "['ab', 'cd']"],
          ["pack_context(['abcdefgh', 'ab'], 1)", "['ab']"],
        ],
      },
      {
        id: "dedupe_chunks",
        desc: "Retrievers often return the same chunk from multiple sources. Given a list of chunk strings, return a new list with duplicates removed, keeping only the first occurrence of each and preserving order.",
        concepts: ["dedup", "set tracking", "order preservation"],
        starter: "def dedupe_chunks(chunks):\n    ",
        solution: "def dedupe_chunks(chunks):\n    seen, out = set(), []\n    for c in chunks:\n        if c not in seen:\n            seen.add(c)\n            out.append(c)\n    return out",
        explanation: "A `seen` set tracks what's already been output so duplicates are skipped while original order is preserved. A plain `set(chunks)` would dedupe but lose the ordering.",
        tests: [
          ["dedupe_chunks(['a', 'b', 'a', 'c', 'b'])", "['a', 'b', 'c']"],
          ["dedupe_chunks([])", "[]"],
          ["dedupe_chunks(['x', 'x', 'x'])", "['x']"],
        ],
      },
      {
        id: "add_citations",
        desc: "Grounded answers should cite their sources. Given a string answer and a non-empty list of source names, return the answer followed by a blank line, the line 'Sources:', and one numbered line per source ('1. name', '2. name', ...), with no trailing newline.",
        concepts: ["enumerate", "string formatting", "citations"],
        starter: "def add_citations(answer, sources):\n    ",
        solution: "def add_citations(answer, sources):\n    lines = '\\n'.join(f'{i + 1}. {s}' for i, s in enumerate(sources))\n    return answer + '\\n\\nSources:\\n' + lines",
        explanation: "`enumerate` gives a 0-based index, so `i + 1` numbers the sources from 1. Joining with newlines and prepending the answer + 'Sources:' header produces a grounded, cited response.",
        tests: [
          ["add_citations('RAG is great', ['doc.md', 'web'])", "'RAG is great\\n\\nSources:\\n1. doc.md\\n2. web'"],
          ["add_citations('Hi', ['a'])", "'Hi\\n\\nSources:\\n1. a'"],
        ],
      },
    ],
  },

  // ============================================================ DEBUG-1
  {
    id: "debug1",
    name: "Debug-1",
    blurb: "Classic Python bugs -- the code below is broken; find and fix it",
    debug: true,
    problems: [
      {
        id: "average",
        desc: "BUG HUNT: average(nums) should return the mean of a non-empty list of numbers as a float. Users report the result is always a little too low. Fix the bug.",
        concepts: ["off-by-one", "range bounds"],
        starter:
          "def average(nums):\n    total = 0\n    for i in range(len(nums) - 1):\n        total += nums[i]\n    return total / len(nums)\n",
        solution:
          "def average(nums):\n    total = 0\n    for i in range(len(nums)):\n        total += nums[i]\n    return total / len(nums)",
        explanation: "The bug is `range(len(nums) - 1)` — it stops one short and never adds the last element, so the sum (and the average) is too low. Use `range(len(nums))` to visit every index.",
        tests: [
          ["average([2, 4, 6])", "4.0"],
          ["average([5])", "5.0"],
          ["average([1, 2, 3, 4])", "2.5"],
          ["average([10, 20])", "15.0"],
        ],
      },
      {
        id: "find_max",
        desc: "BUG HUNT: find_max(nums) should return the largest value in a non-empty list of ints. It works in most tests, but a list of all-negative numbers returns the wrong answer. Fix the bug.",
        concepts: ["initialization bug", "negative numbers"],
        starter:
          "def find_max(nums):\n    biggest = 0\n    for n in nums:\n        if n > biggest:\n            biggest = n\n    return biggest\n",
        solution:
          "def find_max(nums):\n    biggest = nums[0]\n    for n in nums:\n        if n > biggest:\n            biggest = n\n    return biggest",
        explanation: "Seeding `biggest = 0` assumes the answer is at least 0, so an all-negative list wrongly returns 0. Initialize from the data itself (`nums[0]`) instead of a magic constant.",
        tests: [
          ["find_max([3, 7, 2])", "7"],
          ["find_max([-5, -2, -9])", "-2"],
          ["find_max([0])", "0"],
          ["find_max([-1])", "-1"],
        ],
      },
      {
        id: "append_item",
        desc: "BUG HUNT: append_item(item, lst=None) should append item to lst and return it, using a new empty list when none is given. The first call works, but later calls with no list mysteriously contain items from earlier calls. This is Python's classic mutable-default-argument bug — fix it. (The tests call the function several times in a row to expose it.)",
        concepts: ["mutable default argument"],
        starter:
          "def append_item(item, lst=[]):\n    lst.append(item)\n    return lst\n",
        solution:
          "def append_item(item, lst=None):\n    if lst is None:\n        lst = []\n    lst.append(item)\n    return lst",
        explanation: "A default value like `lst=[]` is created ONCE when the function is defined and then shared across every call, so items accumulate. Default to `None` and build a fresh list inside the function.",
        tests: [
          ["append_item('a')", "['a']"],
          ["append_item('b')", "['b']"],
          ["append_item('x', ['y'])", "['y', 'x']"],
        ],
      },
      {
        id: "is_palindrome",
        desc: "BUG HUNT: is_palindrome(s) should return True if the non-empty string s reads the same forwards and backwards. Right now it crashes with an IndexError on every call. Fix the bug.",
        concepts: ["off-by-one", "negative indexing", "IndexError"],
        starter:
          "def is_palindrome(s):\n    for i in range(len(s)):\n        if s[i] != s[len(s) - i]:\n            return False\n    return True\n",
        solution:
          "def is_palindrome(s):\n    for i in range(len(s)):\n        if s[i] != s[len(s) - i - 1]:\n            return False\n    return True",
        explanation: "When i is 0, `s[len(s) - i]` is `s[len(s)]` — one past the end, an IndexError. The mirror of index i is `len(s) - i - 1`; the missing `- 1` is the bug.",
        tests: [
          ["is_palindrome('level')", "True"],
          ["is_palindrome('abc')", "False"],
          ["is_palindrome('noon')", "True"],
          ["is_palindrome('a')", "True"],
        ],
      },
      {
        id: "letter_grade",
        desc: "BUG HUNT: letter_grade(score) should return 'A' for 90 and above, 'B' for 80-89, 'C' for 70-79, and 'F' below 70. Students who score exactly on a boundary (90, 80, 70) are getting the lower grade. Fix the bug.",
        concepts: ["boundary conditions", "comparison operators"],
        starter:
          "def letter_grade(score):\n    if score > 90:\n        return 'A'\n    elif score > 80:\n        return 'B'\n    elif score > 70:\n        return 'C'\n    else:\n        return 'F'\n",
        solution:
          "def letter_grade(score):\n    if score >= 90:\n        return 'A'\n    elif score >= 80:\n        return 'B'\n    elif score >= 70:\n        return 'C'\n    else:\n        return 'F'",
        explanation: "Strict `>` excludes the boundary, so a 90 fails `score > 90` and falls through to 'B'. The spec says '90 and above', which is `>=`. Off-by-one at boundaries is a classic comparison-operator bug.",
        tests: [
          ["letter_grade(90)", "'A'"],
          ["letter_grade(95)", "'A'"],
          ["letter_grade(80)", "'B'"],
          ["letter_grade(89)", "'B'"],
          ["letter_grade(70)", "'C'"],
          ["letter_grade(69)", "'F'"],
        ],
      },
      {
        id: "join_names",
        desc: "BUG HUNT: join_names(names) should join a list of names with ', ' between them — 'a, b, c'. The current version leaves a trailing ', ' at the end. Fix it (an empty list should give '').",
        concepts: ["str.join", "trailing separator"],
        starter:
          "def join_names(names):\n    result = ''\n    for name in names:\n        result += name + ', '\n    return result\n",
        solution:
          "def join_names(names):\n    return ', '.join(names)",
        explanation: "Appending the separator after every item leaves a dangling ', ' on the last one. `str.join` puts the separator only BETWEEN items, so it's the right tool and also handles the empty list cleanly.",
        tests: [
          ["join_names(['a', 'b'])", "'a, b'"],
          ["join_names(['solo'])", "'solo'"],
          ["join_names(['x', 'y', 'z'])", "'x, y, z'"],
          ["join_names([])", "''"],
        ],
      },
    ],
  },

  // ============================================================ DEBUG-2
  {
    id: "debug2",
    name: "Debug-2",
    blurb: "Production-style debugging -- bugs you'd actually hit on the job",
    debug: true,
    problems: [
      {
        id: "parse_config",
        desc: "BUG HUNT: parse_config(lines) reads config lines like 'name = app' into a dict of {key: value} strings. It deploys fine until two things happen in production: (1) keys/values keep their surrounding spaces, so lookups fail, and (2) a value containing '=' (like a URL with a query string) crashes the parser. Fix both: strip whitespace from key and value, and split on only the FIRST '='.",
        concepts: ["str.split maxsplit", "str.strip", "parsing"],
        starter:
          'def parse_config(lines):\n    config = {}\n    for line in lines:\n        key, value = line.split("=")\n        config[key] = value\n    return config\n',
        solution:
          "def parse_config(lines):\n    config = {}\n    for line in lines:\n        key, value = line.split('=', 1)\n        config[key.strip()] = value.strip()\n    return config",
        explanation: "`split('=')` with no limit returns 3+ parts on a value containing '=', so the tuple unpack crashes. `split('=', 1)` splits only on the first '='. Then `.strip()` removes the surrounding spaces that were breaking lookups.",
        tests: [
          ["parse_config(['name = app'])", "{'name': 'app'}"],
          ["parse_config(['url=http://x.com?a=1'])", "{'url': 'http://x.com?a=1'}"],
          ["parse_config(['a=1', 'b = 2'])", "{'a': '1', 'b': '2'}"],
        ],
      },
      {
        id: "paginate",
        desc: "BUG HUNT: paginate(items, page, per_page) returns one page of results, where page numbers start at 1. QA reports that page 1 is skipped and every page shows the NEXT page's data — a classic off-by-one between 1-based page numbers and 0-based indexes. Fix it. Out-of-range pages should return [].",
        concepts: ["off-by-one", "1-based vs 0-based", "slicing"],
        starter:
          "def paginate(items, page, per_page):\n    start = page * per_page\n    return items[start:start + per_page]\n",
        solution:
          "def paginate(items, page, per_page):\n    start = (page - 1) * per_page\n    return items[start:start + per_page]",
        explanation: "Page numbers are 1-based but list indexes are 0-based, so page 1 should start at index 0. `page * per_page` skips a whole page; the fix is `(page - 1) * per_page`. Slicing past the end safely returns [].",
        tests: [
          ["paginate([1, 2, 3, 4, 5], 1, 2)", "[1, 2]"],
          ["paginate([1, 2, 3, 4, 5], 2, 2)", "[3, 4]"],
          ["paginate([1, 2, 3, 4, 5], 3, 2)", "[5]"],
          ["paginate([1, 2], 5, 2)", "[]"],
        ],
      },
      {
        id: "percent_complete",
        desc: "BUG HUNT: percent_complete(done, total) returns the completion percentage rounded to 1 decimal place. A new project with zero tasks crashes the dashboard with ZeroDivisionError. Fix it so total == 0 returns 0.0 instead of crashing.",
        concepts: ["ZeroDivisionError", "guard clause"],
        starter:
          "def percent_complete(done, total):\n    return round(done / total * 100, 1)\n",
        solution:
          "def percent_complete(done, total):\n    if total == 0:\n        return 0.0\n    return round(done / total * 100, 1)",
        explanation: "Dividing by `total` blows up when total is 0. A guard clause that returns 0.0 first handles the empty-project edge case before any division happens.",
        tests: [
          ["percent_complete(5, 10)", "50.0"],
          ["percent_complete(0, 0)", "0.0"],
          ["percent_complete(1, 3)", "33.3"],
          ["percent_complete(10, 10)", "100.0"],
        ],
      },
      {
        id: "merge_settings",
        desc: "BUG HUNT: merge_settings(defaults, overrides) should return a NEW dict with defaults updated by overrides — without modifying either input. The current version mutates the shared defaults dict, so one user's overrides leak into everyone else's settings. Fix it so the inputs are left untouched. (The last test checks that the defaults dict you pass in is unchanged after the call.)",
        concepts: ["dict copy", "shared mutation", "side effects"],
        starter:
          "def merge_settings(defaults, overrides):\n    defaults.update(overrides)\n    return defaults\n",
        solution:
          "def merge_settings(defaults, overrides):\n    merged = dict(defaults)\n    merged.update(overrides)\n    return merged",
        explanation: "`defaults.update(...)` mutates the caller's dict in place — a shared-state side effect that leaks across callers. Copy first with `dict(defaults)`, then update the copy, leaving both inputs untouched.",
        tests: [
          ["merge_settings({'theme': 'dark'}, {'theme': 'light'})", "{'theme': 'light'}"],
          ["merge_settings({'a': 1, 'b': 2}, {'b': 3})", "{'a': 1, 'b': 3}"],
          ["[(d := {'a': 1}), merge_settings(d, {'b': 2}), d][2]", "{'a': 1}"],
        ],
      },
      {
        id: "remove_inactive",
        desc: "BUG HUNT: remove_inactive(users) takes a list of user dicts like {'name': 'a', 'active': False} and should return only the active users. In production, when two inactive users are next to each other, one of them survives the purge — the classic remove-while-iterating bug. Fix it by building a new list instead.",
        concepts: ["mutation during iteration", "list comprehension"],
        starter:
          'def remove_inactive(users):\n    for u in users:\n        if not u["active"]:\n            users.remove(u)\n    return users\n',
        solution:
          "def remove_inactive(users):\n    return [u for u in users if u['active']]",
        explanation: "Removing items from a list while looping over it makes the iterator skip the element right after each removal — so back-to-back inactive users get missed. Build a new filtered list instead of mutating during iteration.",
        tests: [
          ["remove_inactive([{'name': 'a', 'active': True}])", "[{'name': 'a', 'active': True}]"],
          ["remove_inactive([{'name': 'a', 'active': False}, {'name': 'b', 'active': False}])", "[]"],
          [
            "remove_inactive([{'name': 'a', 'active': True}, {'name': 'b', 'active': False}, {'name': 'c', 'active': False}, {'name': 'd', 'active': True}])",
            "[{'name': 'a', 'active': True}, {'name': 'd', 'active': True}]",
          ],
        ],
      },
      {
        id: "format_price",
        desc: "BUG HUNT: format_price(cents) turns an int number of cents into a display string like '$12.34'. Finance flagged that '$0.5' showed up on an invoice (should be '$0.50') and '$0.05' renders as '$0.05'... sometimes. Floats are the wrong tool for money — fix it using integer math so cents are always two digits.",
        concepts: ["integer arithmetic", "float precision", "string formatting"],
        starter:
          'def format_price(cents):\n    return "$" + str(cents / 100)\n',
        solution:
          "def format_price(cents):\n    return f'${cents // 100}.{cents % 100:02d}'",
        explanation: "`cents / 100` produces a float that drops trailing zeros ('0.5') and can show precision noise. Use integer math: `cents // 100` is the dollars, `cents % 100` is the leftover cents, and `:02d` zero-pads them to two digits.",
        tests: [
          ["format_price(50)", "'$0.50'"],
          ["format_price(1234)", "'$12.34'"],
          ["format_price(5)", "'$0.05'"],
          ["format_price(100)", "'$1.00'"],
          ["format_price(0)", "'$0.00'"],
        ],
      },
    ],
  },
];

// Home page layout: rows of card pairs, mirroring the CodingBat front page.
const HOME_ROWS = [
  ["warmup1", "warmup2"],
  ["string1", "list1"],
  ["logic1", "logic2"],
  ["string2", "list2"],
  ["ai1", "ai2"],
  ["debug1", "debug2"],
];

// Expose for the (module) app script and the node validator.
if (typeof window !== "undefined") {
  window.PROBLEM_SETS = PROBLEM_SETS;
  window.HOME_ROWS = HOME_ROWS;
}
