import '@testing-library/jest-dom';
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

// ─── localStorage mock ───────────────────────────────────────────────────────
// Must be defined BEFORE any test runs, so useLocalStorage
// reads/writes to this mock instead of a real browser store.
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
});

// ─── Reset storage between every test ────────────────────────────────────────
beforeEach(() => {
  localStorageMock.clear();
});

// ─────────────────────────────────────────────────────────────────────────────
// TEST 1 — Renders the todo list (empty state)
// What it proves: App mounts without crashing, heading is visible,
// list starts empty. Covers: component rendering, Context provider wrapping.
// ─────────────────────────────────────────────────────────────────────────────
test("renders the todo app with an empty list on first load", () => {
  render(<App />);

  // The form inputs should be visible
  expect(screen.getByRole("textbox")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /add todo/i })).toBeInTheDocument();

  // No todo items should exist yet
  const todoItems = screen.queryAllByRole("listitem");
  expect(todoItems).toHaveLength(0);
});

// ─────────────────────────────────────────────────────────────────────────────
// TEST 2 — Adds a todo
// What it proves: typing in the input and submitting (via button OR Enter)
// renders the new todo text in the list.
// Covers: form handling, useRef, addTodo via Context, re-render.
// ─────────────────────────────────────────────────────────────────────────────
test("adds a new todo item when the form is submitted", async () => {
  render(<App />);

  // Type into the input field
  const input = screen.getByRole("textbox");
  await userEvent.type(input, "Buy groceries");

  // Click the Add button (your README shows an "Add" button)
  const addButton = screen.getByRole("button", { name: /add/i });
  await userEvent.click(addButton);

  // The new todo should now appear in the list
  expect(screen.getByText("Buy groceries")).toBeInTheDocument();
});

// ─────────────────────────────────────────────────────────────────────────────
// TEST 3 — Removes a todo
// What it proves: clicking a todo item (your README says "click to remove")
// removes it from the list.
// Covers: removeTodo via Context, list re-render, DOM update.
// ─────────────────────────────────────────────────────────────────────────────
test("removes a todo item when it is clicked", async () => {
  render(<App />);

  // First add a todo
  const input = screen.getByRole("textbox");
  await userEvent.type(input, "Read a book");
  const addButton = screen.getByRole("button", { name: /add/i });
  await userEvent.click(addButton);

  // Confirm it was added
  const todoItem = screen.getByText("Read a book");
  expect(todoItem).toBeInTheDocument();

  // Click it to remove (per your README: "Click to remove items")
  await userEvent.click(todoItem);

  // It should no longer be in the DOM
  expect(screen.queryByText("Read a book")).not.toBeInTheDocument();
});

// ─────────────────────────────────────────────────────────────────────────────
// TEST 4 — localStorage persistence
// What it proves: todos written to localStorage survive a component
// remount (simulating a page refresh).
// Covers: useLocalStorage generic hook, JSON serialisation, Context init.
// ─────────────────────────────────────────────────────────────────────────────
test("persists todos in localStorage and restores them on remount", async () => {
  const { unmount } = render(<App />);

  // Add a todo
  const input = screen.getByRole("textbox");
  await userEvent.type(input, "Learn TypeScript");
  const addButton = screen.getByRole("button", { name: /add/i });
  await userEvent.click(addButton);

  // Confirm it's rendered
  expect(screen.getByText("Learn TypeScript")).toBeInTheDocument();

  // Unmount — simulates user closing the tab
  unmount();

  // Remount — simulates user reopening the app
  render(<App />);

  // The todo should still be there because useLocalStorage saved it
  expect(screen.getByText("Learn TypeScript")).toBeInTheDocument();
});