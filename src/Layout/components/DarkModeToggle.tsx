import { Switch } from "antd";
import { useThemeStore } from "../../store/theme.store";

const DarkModeToggle = () => {
    const { dark, toggle } = useThemeStore();

    return <Switch checked={dark} onChange={toggle} />;
};

export default DarkModeToggle;
