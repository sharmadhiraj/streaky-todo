import {act, renderHook} from "@testing-library/react";
import {beforeEach, describe, expect, it} from "vitest";
import {useTheme} from "./useTheme";

beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
});

describe("useTheme", () => {
    it("cycles system, light, dark and applies it to the page", () => {
        const {result} = renderHook(() => useTheme());
        expect(result.current.theme).toBe("system");
        act(() => result.current.cycle());
        expect(document.documentElement.dataset.theme).toBe("light");
        act(() => result.current.cycle());
        expect(document.documentElement.dataset.theme).toBe("dark");
        act(() => result.current.cycle());
        expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
    });

    it("restores the saved choice", () => {
        localStorage.setItem("streaky-todo:theme", "dark");
        const {result} = renderHook(() => useTheme());
        expect(result.current.theme).toBe("dark");
    });
});
