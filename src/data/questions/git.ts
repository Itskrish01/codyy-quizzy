import type { Question } from "../types";

const questions: Question[] = [
  {
    id: "git-01",
    prompt: "Which command stages all changes in the current directory, including new files?",
    options: ["git add .", "git commit -a", "git add -u", "git stash"],
    answer: 0,
    explain:
      "`git add .` stages new, modified and deleted files under the current directory. `git add -u` and `git commit -a` only pick up files Git already tracks.",
    level: "easy",
  },
  {
    id: "git-02",
    prompt: "What does git clone <url> do?",
    options: [
      "Downloads only the latest snapshot, without history",
      "Links the current folder to the remote without downloading",
      "Creates a fork of the repository on the hosting server",
      "Copies the repository and its history into a new directory",
    ],
    answer: 3,
    explain:
      "A clone is a full local repository with all commits and branches, plus an `origin` remote pointing back at the URL.",
    level: "easy",
  },
  {
    id: "git-03",
    prompt: "Which command creates a new branch named feature and switches to it?",
    options: ["git branch feature", "git switch -c feature", "git branch -m feature", "git merge feature"],
    answer: 1,
    explain:
      "`git switch -c` creates and checks out the branch in one step (the older spelling is `git checkout -b`). `git branch feature` creates it but leaves you where you are.",
    level: "easy",
  },
  {
    id: "git-04",
    prompt: "What does git log --oneline show?",
    options: [
      "Only the most recent commit",
      "The diff of each commit, compressed to one line",
      "One line per commit: short hash and subject",
      "Only commits that changed a single line",
    ],
    answer: 2,
    explain:
      "`--oneline` is shorthand for an abbreviated hash plus the first line of the commit message, which makes history easy to scan.",
    level: "easy",
  },
  {
    id: "git-05",
    prompt: "What does git diff with no arguments show?",
    options: [
      "Changes staged for the next commit",
      "Working tree changes that are not staged yet",
      "Differences between your branch and the remote",
      "Everything changed since the last commit",
    ],
    answer: 1,
    explain:
      "Plain `git diff` compares the working tree with the index. Use `git diff --staged` for what's staged, or `git diff HEAD` for both.",
    level: "easy",
  },
  {
    id: "git-06",
    prompt: "config.json is already committed. You add it to .gitignore, then edit it. What does git status show?",
    options: [
      "Nothing, because the file is now ignored",
      "config.json as deleted",
      "config.json as untracked",
      "config.json as modified",
    ],
    answer: 3,
    explain:
      ".gitignore only affects untracked files, so Git keeps tracking it. Run `git rm --cached config.json` to stop tracking it while keeping the file on disk.",
    level: "medium",
  },
  {
    id: "git-07",
    prompt: "What does git commit --amend do?",
    options: [
      "Replaces the last commit with a new one including staged changes",
      "Edits the last commit in place, keeping its original hash",
      "Adds a separate new commit that fixes up the previous one",
      "Undoes the last commit and moves its changes back to unstaged",
    ],
    answer: 0,
    explain:
      "Amending creates a brand-new commit (new hash) that replaces the old tip, so avoid it on commits others have already pulled.",
    level: "medium",
  },
  {
    id: "git-08",
    prompt: "What does git reset --soft HEAD~1 do?",
    options: [
      "Deletes the last commit and discards its changes",
      "Creates a new commit that undoes HEAD",
      "Moves the branch back one commit, keeping its changes staged",
      "Moves the branch back one commit, leaving its changes unstaged",
    ],
    answer: 2,
    explain:
      "`--soft` only moves the branch pointer, so the undone commit's changes stay in the index. The default `--mixed` would unstage them, and `--hard` discards them.",
    level: "medium",
  },
  {
    id: "git-09",
    prompt: "What does git fetch do?",
    options: [
      "Downloads remote changes and merges them into your branch",
      "Downloads remote commits and updates remote-tracking branches only",
      "Uploads your local commits and tags to the remote branch",
      "Resets your current branch to exactly match the remote one",
    ],
    answer: 1,
    explain:
      "`fetch` updates refs like `origin/main` but never touches your local branches or working tree. `git pull` is fetch plus a merge or rebase.",
    level: "medium",
  },
  {
    id: "git-10",
    prompt: "You have edits to tracked files plus one new untracked file, and run git stash. What happens to the untracked file?",
    options: [
      "It's stashed along with the other changes",
      "It's deleted from the working directory",
      "It's staged automatically",
      "It stays in the working directory",
    ],
    answer: 3,
    explain:
      "By default `git stash` only saves changes to tracked files. Use `git stash -u` to include untracked files.",
    level: "medium",
  },
  {
    id: "git-11",
    prompt: "A bad commit is already pushed to a shared branch. Which command undoes it without rewriting history?",
    options: [
      "git revert <commit>",
      "git reset --hard <commit>~1",
      "git commit --amend",
      "git rebase -i <commit>~1",
    ],
    answer: 0,
    explain:
      "`git revert` adds a new commit that applies the inverse of the bad one, so nobody else's history gets rewritten.",
    level: "medium",
  },
  {
    id: "git-12",
    prompt: "You ran git reset --hard HEAD~3 by mistake. Which command shows where your branch pointed before?",
    options: ["git log --all", "git stash list", "git reflog", "git status"],
    answer: 2,
    explain:
      "The reflog records every move of HEAD, including resets, so you can find the old commit and `git reset --hard` back to it. `git log --all` only shows commits still reachable from refs.",
    level: "hard",
  },
  {
    id: "git-13",
    prompt: "In detached HEAD state you make a commit, then run git switch main. What happens to that commit?",
    options: [
      "It's on no branch; create one to keep it",
      "It's automatically merged into main",
      "It's moved onto the tip of main",
      "It's deleted as soon as you switch away",
    ],
    answer: 0,
    explain:
      "The commit still exists but nothing references it, so it can be garbage-collected later. Find it in the reflog and run `git branch <name> <hash>` to keep it.",
    level: "hard",
  },
  {
    id: "git-14",
    prompt: "On branch feature, what does git rebase main do?",
    options: [
      "Merges main into feature with a merge commit",
      "Moves main to point at the tip of feature",
      "Replays feature's commits on top of main, with new hashes",
      "Squashes feature's commits into one commit on main",
    ],
    answer: 2,
    explain:
      "Rebase re-applies your branch's commits onto the new base, creating new commits. That's why you shouldn't rebase commits others already have.",
    level: "hard",
  },
  {
    id: "git-15",
    prompt: "HEAD is a merge commit. What does HEAD^2 refer to?",
    options: [
      "The grandparent along the first-parent line",
      "The commit HEAD pointed to two moves ago, per the reflog",
      "The first parent of the merge",
      "The second parent: the commit that was merged in",
    ],
    answer: 3,
    explain:
      "`^n` selects the nth parent of a commit, while `~n` walks back n generations along first parents. So `HEAD~2` is the grandparent, but `HEAD^2` is the merged-in side.",
    level: "hard",
  },
];

export default questions;
