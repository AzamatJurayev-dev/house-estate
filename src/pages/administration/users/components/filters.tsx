import AppSelect from "@/components/AppSelect";
import {options} from "@/mock";
import {useTranslation} from "react-i18next";

function Filters() {
    const {t} = useTranslation();
    return (
        <div className="grid grid-cols-6 gap-3 w-full">
            <AppSelect options={options} placeholder={t("all_statuses")}/>
            <AppSelect options={options} placeholder={t("transport_type")}/>
            <AppSelect options={options} placeholder={t("visa_type")}/>
            <AppSelect options={options} placeholder={t("requesting_organization")}/>
            <AppSelect options={options} placeholder={t("receiving_responsible")}/>
            <AppSelect options={options} placeholder={t("visa_support_country")}/>
        </div>
    );
}

export default Filters;