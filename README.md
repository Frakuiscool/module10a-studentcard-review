# Module 10A – StudentCard Code Review

## Description
This is a React code review assignment. I reviewed the StudentCard component and added comments to
explain the logic behind props, state, and interactivity.

## What I Learned
- How to use and identify props and state
- How toggle functionality works with useState
- How to better document and explain React components

## Challenges
While reviewing StudentCard.jsx, I noticed it calls React.useState() but never imports React anywhere in the file. As written, this would throw a "React is not defined" error when actually run. I left the code unchanged as instructed and documented this in a comment at the top of the file instead of fixing it.

## Screenshot
<img width="1100" height="990" alt="Screenshot 2026-07-27 174217" src="https://github.com/user-attachments/assets/40ea667b-c5a0-42e5-a83b-03dd6676495b" />
