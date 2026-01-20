'use client'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import HttpBackend from 'i18next-http-backend'
import LanguageDetector from 'i18next-browser-languagedetector'
i18n
    .use(HttpBackend)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        ns: ['common', 'labels'],
        defaultNS: 'common',
        fallbackLng: 'uz',
        supportedLngs: ['uz', 'ru',"en"],
        debug: true,
        interpolation: {
            escapeValue: false
        },
        backend: {
            loadPath: '/locales/{{lng}}/{{ns}}.json'
        },
        detection: {
            order: ['cookie'],
            caches: ['cookie'],
            lookupCookie: 'lang',
            cookieMinutes: 30 * 24 * 365,
        },
    })

export default i18n
