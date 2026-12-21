import { useTranslation } from "react-i18next";
export function useCopy() {
	const { i18n } = useTranslation();
	return (pt: string, en: string) => (i18n.language.startsWith("pt") ? pt : en);
}
