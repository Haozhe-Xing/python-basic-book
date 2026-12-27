# 12. Dictionaries

Visitors arrive in a different order each morning. The score desk still needs to look up a player's points by ID. A **dictionary** maps each unique key to a value, so moving a player in the queue leaves the lookup unchanged.

## 12.1 Look up a known or missing key

```python
scores = {"A7": 10, "B2": 0}
print(scores["A7"])
print(scores.get("C1", 0))
print("C1" in scores, "B2" in scores)
print(10 in scores.values())
```

`scores["A7"]` returns 10. A missing key with square brackets raises `KeyError`. `get` can supply a fallback without creating the key. Without a fallback, it returns `None` for a missing key. Both a new player and B2 could display zero. The membership test distinguishes them. By default `in` checks keys.

![Player B2 has a saved zero. Player C1 has no entry and gets a fallback zero. Only B2 passes the membership test.](../images/f3-dict-lookup.svg)

Try `scores.get("C1", -1)`. Only the fallback changes. Check `len(scores)` before and after the lookup. It stays at 2 because `get` never registered C1.

Choose a stable ID as the key. Two players may share a first name. Assigning the same key again replaces its value.

## 12.2 Update a leaderboard

```python
scores = {}
events = [("A7", 5), ("B2", 8), ("A7", 4)]
for player, points in events:
    scores[player] = scores.get(player, 0) + points
    print(player, scores[player])

for player, total in scores.items():
    print(f"{player} earned {total}")
```

| Event | Old value or fallback | New value |
|---|---:|---:|
| A7 earns 5 | 0 | 5 |
| B2 earns 8 | 0 | 8 |
| A7 earns 4 | 5 | 9 |

`items()` supplies key–value pairs in insertion order. To visit only IDs, loop over `scores` or `scores.keys()`. To compute a combined score use `sum(scores.values())`. The order of insertion says nothing about rank. [Project 24](../projects/data-analysis.md) sorts records by value.

## 12.3 Remove a record deliberately

```python
contacts = {"desk": "101", "lost property": "104"}
contacts["first aid"] = "108"
contacts["desk"] = "102"
old = contacts.pop("lost property", None)
del contacts["desk"]
print(old, contacts)
```

`pop` returns the removed value, here `"104"`, or the supplied fallback if the key was missing. `del` removes a known key without returning a value. Avoid changing the number of keys while iterating over the dictionary. Collect the keys to remove first.

## Practice

1. **Count letters.** Count each letter in `"banana"`. Print each letter and its count in alphabetical order.
2. **Zero or missing.** A help desk stores `{"A": 0, "B": 4}`. Print `unregistered` for an unknown ID and the actual count for a known one. Why would `if records.get(key)` misclassify A?

[See the lookup and counting solutions](../appendices/appendix-e.md#chapter-12)
