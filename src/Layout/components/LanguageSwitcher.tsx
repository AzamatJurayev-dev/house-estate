// src/layout/Header/LanguageSwitcher.tsx
import { Select } from "antd";

const LanguageSwitcher = () => {
    return (
        <Select
            defaultValue="uz"
            options={[
                { value: "uz", label: "UZ" },
                { value: "ru", label: "RU" },
            ]}
            style={{ width: 80 }}
        />
    );
};

export default LanguageSwitcher;
