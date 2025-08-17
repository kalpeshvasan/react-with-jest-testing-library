import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "../components/Counter.jsx";

test("renders initial count", () => {
  render(<Counter />);
  expect(screen.getByTestId("count-value")).toHaveTextContent("Count: 0");
});

test("increments count", () => {
  render(<Counter />);
  fireEvent.click(screen.getByText("Increment"));
  expect(screen.getByTestId("count-value")).toHaveTextContent("Count: 1");
});

test("decrements count", () => {
  render(<Counter />);
  fireEvent.click(screen.getByText("Decrement"));
  expect(screen.getByTestId("count-value")).toHaveTextContent("Count: -1");
});

test("resets count", () => {
  render(<Counter />);
  fireEvent.click(screen.getByText("Increment"));
  fireEvent.click(screen.getByText("Reset"));
  expect(screen.getByTestId("count-value")).toHaveTextContent("Count: 0");
});
