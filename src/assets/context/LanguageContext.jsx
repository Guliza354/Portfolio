import React from 'react'
import { useTranslation } from "react-i18next"


export const LANG_CONTEXT = React.createContext()

const LanguageContext = ({ children }) => {
    const [lang, setLang] = React.useState(localStorage.getItem("i18nextLng")?.toUpperCase() || "RU")
    const { i18n } = useTranslation()

    function changeLanguage() {
        if (lang === "EN") {
            setLang("RU")
            i18n.changeLanguage("ru");
        } else if (lang === "RU") {
            i18n.changeLanguage("kg");
            setLang("KG")
        } else if (lang === "KG") {
            setLang("EN")
            i18n.changeLanguage("en");
        }
    }

    const value = {
        lang,
        setLang: changeLanguage
    }




    return (
        <LANG_CONTEXT.Provider value={value}>
            {children}
        </LANG_CONTEXT.Provider>
    )
}

export default LanguageContext