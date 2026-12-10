import {type ChangeEvent, useEffect, useRef, useState} from "react";
import {today} from "../lib/dates";
import {parseBackup, serializeBackup} from "../lib/backup";
import type {Todo} from "../lib/todo";

interface BackupMenuProps {
    todos: Todo[];
    onImport: (todos: Todo[]) => void;
    onMessage: (message: string) => void;
}

const BackupMenu = ({todos, onImport, onMessage}: BackupMenuProps) => {
    const fileInput = useRef<HTMLInputElement>(null);
    const container = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        const closeOnOutsidePress = (event: PointerEvent) => {
            if (!container.current?.contains(event.target as Node)) setOpen(false);
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        document.addEventListener("pointerdown", closeOnOutsidePress);
        document.addEventListener("keydown", closeOnEscape);
        return () => {
            document.removeEventListener("pointerdown", closeOnOutsidePress);
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, [open]);

    const handleExport = () => {
        const url = URL.createObjectURL(new Blob([serializeBackup(todos)], {type: "application/json"}));
        const link = document.createElement("a");
        link.href = url;
        link.download = `streaky-todo-backup-${today()}.json`;
        link.click();
        URL.revokeObjectURL(url);
        setOpen(false);
        onMessage("Backup downloaded.");
    };

    const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        setOpen(false);
        if (!file) return;
        try {
            const imported = parseBackup(await file.text());
            onImport(imported);
            onMessage(`Imported ${imported.length} item${imported.length === 1 ? "" : "s"}.`);
        } catch (error) {
            onMessage(error instanceof Error ? error.message : "Import failed.");
        }
    };

    return (
        <div className="menu" ref={container}>
            <button
                className="icon-button"
                aria-label="Backup menu"
                aria-haspopup="menu"
                aria-expanded={open}
                onClick={() => setOpen(!open)}>
                ⋯
            </button>
            {open && (
                <div className="menu-list" role="menu">
                    <button role="menuitem" onClick={handleExport} disabled={todos.length === 0}>Export backup</button>
                    <button role="menuitem" onClick={() => fileInput.current?.click()}>Import backup</button>
                </div>
            )}
            <input ref={fileInput} type="file" accept="application/json,.json" hidden onChange={handleFile}/>
        </div>
    );
};

export default BackupMenu;
