import { render, screen, fireEvent } from "@testing-library/react";
import TodoApp from "../components/TodoApp.jsx";

test("adds a new task", () => {
  render(<TodoApp />);
  const input = screen.getByTestId("task-input");

  fireEvent.change(input, { target: { value: "Learn React" } });
  fireEvent.click(screen.getByText("Add"));

  expect(screen.getByText("Learn React")).toBeInTheDocument();
});

test("toggles a task as done", () => {
  render(<TodoApp />);
  const input = screen.getByTestId("task-input");

  fireEvent.change(input, { target: { value: "Write Tests" } });
  fireEvent.click(screen.getByText("Add"));

  const task = screen.getByText("Write Tests");
  fireEvent.click(task);

  expect(task).toHaveStyle("text-decoration: line-through");
});

test("deletes a task", () => {
  render(<TodoApp />);
  const input = screen.getByTestId("task-input");

  fireEvent.change(input, { target: { value: "Debug App" } });
  fireEvent.click(screen.getByText("Add"));

  const deleteBtn = screen.getByText("❌");
  fireEvent.click(deleteBtn);

  expect(screen.queryByText("Debug App")).not.toBeInTheDocument();
});

test("shows pending count correctly", () => {
  render(<TodoApp />);
  const input = screen.getByTestId("task-input");

  // Add 2 tasks
  fireEvent.change(input, { target: { value: "Task 1" } });
  fireEvent.click(screen.getByText("Add"));
  fireEvent.change(input, { target: { value: "Task 2" } });
  fireEvent.click(screen.getByText("Add"));

  // Complete one task
  fireEvent.click(screen.getByText("Task 1"));

  expect(screen.getByTestId("pending-count")).toHaveTextContent("Pending tasks: 1");
});
