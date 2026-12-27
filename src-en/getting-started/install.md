# 0. Set up Python and VS Code

To change the ticket count, go straight to [Chapter 1](hello-python.md). Use **Edit** and **Run** beside the example. If you opened an offline copy directly from your files, switch to the web edition or save the code and run it locally.

Use **Python 3.10 or later** for the examples, including the type hints in Chapter 16C. A local setup becomes useful when you want to keep several files together or open a drawing window. Our test for a working setup is simple. Save a file, run it twice and see your change on the second run.

## 0.1 Meet the three tools

An **editor** lets you type and save a program. An **interpreter** reads and runs it. A **terminal** is a window where you can ask your computer to run a command. VS Code gives you an editor and a terminal in one window. We'll also install a Python interpreter.

Create a new folder called `park` somewhere you can find it again, such as Documents. Put all your practice files there. Only follow the instructions for your operating system below.

## 0.2 Windows

1. In a fresh PowerShell window, try `py -3 --version`. If you see Python 3.10 or later, you have a suitable interpreter. You may also have a working `python --version` command.
2. If Windows opens the Store, check the app execution aliases and whether a Python runtime is installed. If neither command reports a suitable version, get Python 3 from [Python for Windows](https://www.python.org/downloads/windows/). Follow the installer. If it offers to add Python to PATH, select that option so your terminal can find the command. If using the install manager, use it to install a Python 3 runtime.
3. Close the old terminal and open another. Try the commands again. Use a command that reports Python 3.10 or later throughout this book. For example, replace `python hello.py` with `py -3 hello.py` if the launcher is the one that works.

## 0.3 macOS

Open Terminal from Applications → Utilities. Run `python3 --version`. If Python is missing or too old, download a Python 3 installer from [Python for macOS](https://www.python.org/downloads/macos/) and follow its instructions. Reopen Terminal and check again. Leave any system copies in place.

Check for Python 3.10 or later. Use `python3` wherever the book shows `python` in a terminal command. Keep `.py` at the end of a file name.

## 0.4 Save and run a file

Install [VS Code](https://code.visualstudio.com/download). Open the Extensions view and install **Python** from Microsoft. Use **File → Open Folder** to open `park`. In the Command Palette, search for **Python: Select Interpreter** and select the interpreter whose version you just checked.

Create `hello.py` inside `park`. Type these two lines and save.

```python
print("Gate A")
print(6 * 7)
```

Choose **Terminal → New Terminal**. Use the command that worked in your version check. If that was `py -3`, type `py -3 hello.py`. On macOS use `python3 hello.py`. If it was `python`, run the following command.

```text
python hello.py
```

You should see `Gate A` and then `42` on a new line. Change `A` to `B`, save and run again. If the file cannot be found, use `dir` on Windows or `ls` on macOS to list the folder. Check the spelling and watch for an extra `.txt` suffix.

![Save park/hello.py, open a terminal in park and run the file. The saved version prints Gate B and 42.](../images/windows-vs-mac-install.svg)

If the screen still says `Gate A`, check the folder name in the editor and in the terminal. Save the file and rerun the command you verified earlier.

> If you see `>>>`, you're already inside Python. Enter `exit()` before typing a terminal command. Leave the prompt symbols out of the code you save.

## 0.5 Optional project environment

In the interactive interpreter, `17 // 4` displays `4`. In a saved script use `print(17 // 4)` to see the same result.

When a project needs extra packages, a virtual environment keeps them separate from those of other projects. If you already have `uv` installed, these terminal commands, run inside `park`, create an environment and run your file with it.

```sh
uv venv
uv run --no-project python hello.py
```

You can also create one with `python -m venv .venv` and select its interpreter in VS Code. Use one method. None of the main projects requires extra packages.

## Practice

1. **Check a change.** Create `sign.py` to print `Open` on one line and `9` on the next. Make a change that proves you ran the saved file.
2. **Find the right file.** Your editor shows `Gate B`, but the terminal still prints `Gate A`. Give two checks that distinguish a stale file from the wrong folder.

[Check your setup](../appendices/appendix-e.md#chapter-0)
