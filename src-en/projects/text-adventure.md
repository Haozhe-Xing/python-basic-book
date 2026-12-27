# 23. The castle in the mist

A brass key glints under a chandelier. In the cellar, a door won't budge. A player can walk between the two rooms, pick up the key, return to the door and open it. How does the program remember what happened several commands ago?

Build a small text adventure with six rooms. No graphics or external packages are needed. You'll use a map, a set of items and a loop that reads one command at a time.

## 23.1 Plan a route before building the rooms

Start with a win you can test. At the entrance, go `north` to the hall, `take` the key, go `down` to the cellar and `open` the door. Then list the detours. The garden contains an optional amulet. The library offers a clue. Every room except the treasure room has a route back.

![Castle map from the entrance to the hall, cellar and treasure. The garden and library are side rooms.](../images/castle.svg)

| Room | Available actions | Item |
|---|---|---|
| Entrance | north to hall, east to garden | — |
| Hall | south to entrance, west to library, down to cellar | Key |
| Garden | west to entrance | Amulet |
| Library | east to hall | — |
| Cellar | up to hall, open to treasure with key | — |
| Treasure | Finish | — |

The map stays fixed during a game. The **state** that changes is a room name and the set of items in the player's bag. A **transition** takes the current state and a command and produces a new state. An invalid command should keep both parts unchanged.

## 23.2 Decide what a command may change

Write down what happens when a player makes a mistake. This table doubles as a test for your implementation.

| Before | Command | After | Message or observation |
|---|---|---|---|
| Hall, empty bag | take | Hall, key | Found a key |
| Hall, key | take | Hall, key | Nothing to take |
| Entrance, key | open | Entrance, key | No route |
| Cellar, empty bag | open | Cellar, empty bag | Locked |
| Cellar, key | open | Treasure, key | Win |

Try writing `step(room, bag, command)` first. Handle `take` separately because it changes the bag without moving. Then check whether an exit exists before asking whether that exit needs a key. Return both the room and a short message. We'll let `play` handle the display.

## 23.3 Complete program

Save this entire block as `adventure.py` and run `python adventure.py`. Use `python3` on macOS if needed. Enter one word per turn.

```python
rooms = {
    "entrance": {
        "text": "Mist curls around the castle gates.",
        "exits": {"north": "hall", "east": "garden"},
    },
    "hall": {
        "text": "The chandelier swings above a cracked marble floor.",
        "exits": {"south": "entrance", "west": "library", "down": "cellar"},
        "item": "key",
    },
    "garden": {
        "text": "A crow watches from a stone sundial.",
        "exits": {"west": "entrance"},
        "item": "amulet",
    },
    "library": {
        "text": "An open journal reads, 'The brass key fits the cellar door.'",
        "exits": {"east": "hall"},
    },
    "cellar": {
        "text": "An iron door blocks the tunnel.",
        "exits": {"up": "hall", "open": "treasure"},
    },
    "treasure": {
        "text": "You lift a silver crown out of its velvet case.",
        "exits": {},
    },
}

def step(room, bag, command):
    scene = rooms[room]
    if command == "take":
        item = scene.get("item")
        if item is None or item in bag:
            return room, "Nothing to take."
        bag.add(item)
        return room, f"You found the {item}."
    if command not in scene["exits"]:
        return room, "No route that way."
    if command == "open" and "key" not in bag:
        return room, "Locked. You need a key."
    return scene["exits"][command], "You move on."

def play():
    room = "entrance"
    bag = set()
    while True:
        scene = rooms[room]
        print(f"\n{room.upper()} | {scene['text']}")
        if room == "treasure":
            print("You win!")
            return
        item = scene.get("item")
        if item and item not in bag:
            print("You can take the", item)
        print("Exits", ", ".join(scene["exits"]))
        print("Bag", ", ".join(sorted(bag)) or "empty")
        command = input("Move, take or quit? ").strip().lower()
        if command == "quit":
            print("Until next time.")
            return
        room, message = step(room, bag, command)
        print(message)

if __name__ == "__main__":
    play()
```

`step` mutates the set passed by the caller, but a new room name must be returned and saved. Forgetting `room, message =` leaves the player standing still. Creating the bag inside the loop would erase the key whenever the player moves.

## 23.4 Check more than the winning route

Save this second block as `test_adventure.py` beside your game. Importing the game leaves the interactive loop quiet because of the final guard.

```python
from adventure import rooms, step

for scene in rooms.values():
    for target in scene["exits"].values():
        assert target in rooms

bag = set()
room = "entrance"
for command in ["north", "down", "open"]:
    room, message = step(room, bag, command)
assert room == "cellar" and not bag
assert "Locked" in message

for command in ["up", "take", "take", "down", "open"]:
    room, message = step(room, bag, command)
assert room == "treasure" and bag == {"key"}
print("Map and door checks passed")
```

Now play once using ` NORTH ` with spaces and capitals. Check that `quit` works from the library. The tests call `step` directly, so those input and display behaviors still need a playthrough.

## Practice

1. **Add a tower.** Add a tower above the library, with a route back. Which two entries must change? Check every exit again.
2. **Two endings.** Give the amulet a purpose. Print a different victory message for players carrying it without requiring it to win. Supply a command sequence for both endings.

[Compare the tower and alternate ending](../appendices/appendix-e.md#chapter-23)
