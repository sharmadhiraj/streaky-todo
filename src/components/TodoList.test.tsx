import {cleanup, render, screen} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {afterEach, describe, expect, it, vi} from "vitest";
import {createTodo} from "../lib/todo";
import TodoList from "./TodoList";

afterEach(cleanup);

const NOW = "2026-12-07";

const renderList = (todos = [createTodo({title: "Read", startDate: "2026-12-01"}), createTodo({title: "Run", weekdays: [3], startDate: "2026-12-01"})]) => {
    const onToggleDate = vi.fn();
    render(<TodoList todos={todos} now={NOW} onAdd={vi.fn()} onEdit={vi.fn()} onToggleDate={onToggleDate}/>);
    return {onToggleDate, todos};
};

describe("TodoList", () => {
    it("shows today's progress and separates goals not due today", () => {
        renderList();
        expect(screen.getByText("0 of 1 done today")).toBeTruthy();
        expect(screen.getByText("Not due today")).toBeTruthy();
    });

    it("marks a goal done from the card", async () => {
        const {onToggleDate, todos} = renderList();
        await userEvent.click(screen.getAllByRole("button", {name: "Mark today"})[0]);
        expect(onToggleDate).toHaveBeenCalledWith(todos[0].id, NOW);
    });

    it("celebrates when everything due is done", () => {
        renderList([createTodo({title: "Read", startDate: "2026-12-01", completedDates: [NOW]})]);
        expect(screen.getByText(/All done for today/)).toBeTruthy();
    });

    it("offers starter goals when empty", () => {
        renderList([]);
        expect(screen.getByRole("button", {name: "Workout"})).toBeTruthy();
    });
});
