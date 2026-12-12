# Python foundations

Use a Python 3 interpreter or notebook. Start with the practice prompt for each lesson. If you can write it from a blank file, predict the result and test a changed input. If you get stuck, open the example, trace the values, then solve a fresh case independently.

These six lessons come from the original [opening assignments](data/lessons.json) and [activity registry](docs/activities.json). The examples and practice belong to Zulearn under its [content notice](learning/CONTENT_NOTICE.md).

## CODE-01 — Your first Python names and outputs

**Practice.** Assign a number to a name and print an expression that uses it. Change the assigned value, predict the new output and check it.

<details><summary>Worked example</summary>

```python
parts = 8
print(parts + 4)
parts = 3
print(parts * 4)
```

The two expressions each print 12. The assignment changes the value that later code reads from `parts`.

</details>

## CODE-02 — Lists and loops

**Practice.** Write a loop that adds the values in a different list. Trace the accumulated total after each iteration. Use `[0]` to read the first value of a nonempty list.

<details><summary>Worked example</summary>

```python
total = 0
for x in [2,4,6]:
    total += x
print(total)
```

The total goes from 0 to 2, 6 and 12. Initializing it inside the loop would discard earlier additions.

</details>

## CODE-03 — Functions and return values

**Practice.** Write a function that returns `3*x + 2`. Call it with two inputs and use one returned value in another expression.

<details><summary>Worked example</summary>

```python
def f(x):
    return 2*x+1
print(f(3))
```

The call returns 7 to the caller. The outer `print` displays that value.

</details>

## CODE-04 — Conditions and comparisons

**Practice.** Try the condition with 2, 3 and 4. Add an `else` branch and predict which branch runs in each case.

<details><summary>Worked example</summary>

```python
x = 5
if x > 3:
    print('greater')
```

The comparison is true for 5. At 3, `>` is false and `>=` is true.

</details>

## CODE-05 — Combine loops, arithmetic and conditions

**Practice.** Write one function for the mean and another for the count above a threshold. Decide how each handles an empty list. The number of matches in an empty list is zero. The arithmetic mean needs at least one value.

<details><summary>Worked example</summary>

```python
count = 0
for x in [2,5,7]:
    if x > 3:
        count += 1
print(count)
```

The condition is true for 5 and 7, so the final count is 2.

</details>

## CODE-06 — Test and debug your own code

**Practice.** Write `count_above(xs, threshold)` with an explicit loop. Test an empty list, a value equal to the threshold and a mixed list. Change `>` to `>=`, observe which test fails and repair it.

<details><summary>Worked example</summary>

```python
def count_positive(xs):
    return sum(1 for x in xs if x > 0)
assert count_positive([-1,0,2]) == 1
```

The condition selects 2, so the sum counts one value. The assertion checks that particular case.

</details>

## Apply it to a frame

Use one row of an original toy grid. A cell containing 0 is empty, 1 marks the player and 2 marks the target. Each marker may appear at most once. Write `choose_action(row)` to return `LEFT` or `RIGHT` toward the target, or `WAIT` when either marker is missing. Try these cases first.

| Observed row | Expected action |
|---|---|
| `[0, 1, 0, 2]` | `RIGHT` |
| `[2, 0, 1]` | `LEFT` |
| `[1, 0]` | `WAIT` |
| `[2, 0]` | `WAIT` |
| `[]` | `WAIT` |

<details><summary>Reference implementation</summary>

```python
def choose_action(row):
    player_column = None
    target_column = None

    for column, cell in enumerate(row):
        if cell == 1:
            player_column = column
        elif cell == 2:
            target_column = column

    if player_column is None or target_column is None:
        return "WAIT"
    if target_column < player_column:
        return "LEFT"
    return "RIGHT"


assert choose_action([0, 1, 0, 2]) == "RIGHT"
assert choose_action([2, 0, 1]) == "LEFT"
assert choose_action([1, 0]) == "WAIT"
assert choose_action([2, 0]) == "WAIT"
assert choose_action([]) == "WAIT"
```

</details>

Create a different row and predict the action before running the function. Build a dictionary such as `{"row": row, "action": choose_action(row)}` and read the value under `"action"`. Then use the NumPy indexing resource for whole frames and the GGA starter to see how the official harness receives an action. [Indexing and slicing](https://khalwaniev.github.io/zulearn/#resource-LP-UNIT-TT-PLAN-NUMPY-SECTION-2) · [GGA starter](https://khalwaniev.github.io/zulearn/#resource-LP-GGA-EARLY-BASELINE)
