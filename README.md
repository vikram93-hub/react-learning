# React Learning Journey

A simple, day-by-day React practice repository built with **React 19** and **Vite**.

## What This Repository Covers

- React components and JSX
- Props and reusable UI
- CSS Modules
- Conditional rendering
- Rendering lists with `map()` and keys
- Click events and event objects
- `useState` for state management
- Controlled form inputs
- Updating arrays and arrays of objects
- `useEffect` and side effects
- `useContext` for shared data
- `useRef` for direct DOM access
- Complete mini-projects: a digital clock, a to-do list, and a stopwatch

## Day-by-Day Learning Path

| Day | Folder | What You Learn |
| --- | --- | --- |
| 01 | [Day-01](./Day-01) | React basics, JSX, and creating a reusable card component. |
| 02 | [Day-02](./Day-02) | CSS Modules and component-specific styling. |
| 03 | [Day-03](./Day-03) | Passing props to a component and showing values such as name, age, grade, and pass status. |
| 04 | [Day-04](./Day-04) | Conditional rendering with a ternary expression for logged-in and logged-out messages. |
| 05 | [Day-05](./Day-05) | Rendering a list with `map()`, using keys, and trying sorting/filtering ideas. |
| 06 | [Day-06](./Day-06) | Event handling: function references, inline handlers, arguments, and event objects. |
| 07 | [Day-07](./Day-07) | `useState` basics through a counter and multiple state values. |
| 08 | [Day-08](./Day-08) | Controlled form inputs for text, numbers, select boxes, and radio buttons. |
| 09 | [Day-09](./Day-09) | A color picker, controlled inputs, and updating an array in state by adding/removing fruits. |
| 10 | — | No Day-10 folder is currently included in this repository. |
| 11 | [Day-11](./Day-11) | Updating an array of objects by adding and removing car records. |
| 12 | [Day-12](./Day-12) | `useEffect`, dependency arrays, document title updates, and window resize behavior. |
| 13 | [Day-13](./Day-13) | A basic Vite/React scaffold is present, but no practice component has been added yet. |
| 14 | [Day-14](./Day-14) | `createContext` and `useContext` for passing shared user data through components. |
| 15 | [Day-15](./Day-15) | `useRef` for focusing inputs and directly changing their styles. |

## Mini-Projects

### Digital Clock

[Digital_clock_app](./Digital_clock_app) contains a live digital clock.

- Uses `useState` to store the current time
- Uses `useEffect` to update the time every second
- Cleans up the interval when the component unmounts
- Formats hours, minutes, seconds, and AM/PM

### To-Do List

[To-do-list](./To-do-list) contains a simple task manager.

- Adds and deletes tasks
- Stores tasks in an array with `useState`
- Moves tasks up or down in the list
- Uses controlled input for entering a new task

### Stop-Watch

[Stop-Watch](./Stop-Watch) contains a stopwatch with start, stop, and reset controls.

- Tracks elapsed time with `useState` and `useRef`
- Uses `useEffect` to manage the timer interval
- Calculates accurate elapsed time with `Date.now()`
- Displays hours, minutes, seconds, and hundredths of a second

## Folder Notes

- Some day folders contain a nested project folder, such as `Day-03/Day-03` and `Day-06/Day-06`. These are duplicate Vite project copies.
- The main examples are inside the top-level day folders.
- Some files are intentionally kept as alternate examples. The active component is selected in each folder's `App.jsx`.
- Day-13 is currently an empty starter project.

## How to Run an Example

Choose any project folder, install dependencies, and start the development server.

```bash
cd Day-01
npm install
npm run dev
```

For a nested project, use its full path:

```bash
cd "Day-03/Day-03"
npm install
npm run dev
```

The same commands work for the mini-projects:

```bash
cd Digital_clock_app/Digital_clock
npm install
npm run dev
```

## Learning Order

1. Start with **Day-01** to understand components and JSX.
2. Continue through **Day-08** to learn props, rendering, events, and state.
3. Study **Day-09** and **Day-11** for array state updates.
4. Learn side effects in **Day-12**.
5. Explore shared state with **Day-14** and DOM references with **Day-15**.
6. Finish with the **Digital Clock**, **To-Do List**, and **Stop-Watch** projects.

## Technologies Used

- React
- Vite
- JavaScript (JSX)
- CSS
- CSS Modules
- npm
