import type {ThemeChoice} from "../hooks/useTheme";

interface ThemeButtonProps {
    theme: ThemeChoice;
    onCycle: () => void;
}

const ICONS: Record<ThemeChoice, string> = {system: "◐", light: "☀", dark: "☾"};
const LABELS: Record<ThemeChoice, string> = {system: "Auto", light: "Light", dark: "Dark"};

const ThemeButton = ({theme, onCycle}: ThemeButtonProps) => (
    <button className="icon-button" onClick={onCycle} aria-label={`Theme: ${LABELS[theme]}. Change theme`} title={`Theme: ${LABELS[theme]}`}>
        <span aria-hidden="true">{ICONS[theme]}</span>
    </button>
);

export default ThemeButton;
