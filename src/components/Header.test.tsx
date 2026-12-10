import {cleanup, render, screen} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {afterEach, describe, expect, it, vi} from "vitest";
import {createTodo} from "../lib/todo";
import BackupMenu from "./BackupMenu";
import ThemeButton from "./ThemeButton";

afterEach(cleanup);

describe("BackupMenu", () => {
    it("keeps export and import behind the menu button", async () => {
        render(<BackupMenu todos={[createTodo({title: "Read"})]} onImport={vi.fn()} onMessage={vi.fn()}/>);
        expect(screen.queryByRole("menuitem", {name: "Export backup"})).toBeNull();
        await userEvent.click(screen.getByRole("button", {name: "Backup menu"}));
        expect(screen.getByRole("menuitem", {name: "Export backup"})).toBeTruthy();
        expect(screen.getByRole("menuitem", {name: "Import backup"})).toBeTruthy();
    });

    it("closes on Escape", async () => {
        render(<BackupMenu todos={[]} onImport={vi.fn()} onMessage={vi.fn()}/>);
        await userEvent.click(screen.getByRole("button", {name: "Backup menu"}));
        await userEvent.keyboard("{Escape}");
        expect(screen.queryByRole("menu")).toBeNull();
    });
});

describe("ThemeButton", () => {
    it("names the current theme and cycles on click", async () => {
        const onCycle = vi.fn();
        render(<ThemeButton theme="dark" onCycle={onCycle}/>);
        await userEvent.click(screen.getByRole("button", {name: "Theme: Dark. Change theme"}));
        expect(onCycle).toHaveBeenCalledOnce();
    });
});
