import Navigation from "../components/Navigation/Navigation";
import React, { useState, useEffect } from "react";
import { translations } from "../translations/translations";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { privacySections, PRIVACY_UPDATED } from "../data/privacyContent";

// Turn bare URLs and e-mail addresses in the legal text into links.
const LINK_RE = /(https?:\/\/[^\s,)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g;
const Linkified = ({ text }) =>
    text.split(LINK_RE).map((part, i) => {
        if (/^https?:\/\//.test(part)) {
            return (
                <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-slate-900 underline decoration-primary decoration-2 underline-offset-2 break-all hover:text-primary">
                    {part.replace(/^https?:\/\//, '')}
                </a>
            );
        }
        if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) {
            return (
                <a key={i} href={`mailto:${part}`} className="text-slate-900 underline decoration-primary decoration-2 underline-offset-2 hover:text-primary">
                    {part}
                </a>
            );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
    });

export default function Privacy() {
    const [language, setLanguage] = useState('de');
    const t = translations[language];
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToSection = (section) => {
        navigate('/');
        if (section !== 'home') {
            setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' }), 250);
        }
    };

    return (
        <div className="min-h-screen bg-white text-slate-900 flex flex-col">
            <Navigation language={language} setLanguage={setLanguage} t={t} scrollToSection={scrollToSection} />

            <main className="flex-grow pt-48 pb-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <button
                        onClick={() => navigate('/')}
                        className="group flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-8 font-display text-sm font-bold uppercase tracking-widest"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        {t.privacy.back}
                    </button>

                    <h1 className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tighter mb-4 text-slate-900">
                        {t.privacy.title}
                    </h1>
                    <p className="text-slate-500 text-sm mb-12">
                        {t.privacy.updated} {PRIVACY_UPDATED}
                        {t.privacy.languageNote && <><br />{t.privacy.languageNote}</>}
                    </p>

                    <div lang="de" className="bg-white border border-slate-100 p-8 md:p-12 space-y-10 text-slate-700 leading-relaxed shadow-xl">
                        {privacySections.map((section) => (
                            <section key={section.title} className="space-y-3">
                                <h2 className="text-slate-900 font-display text-xl md:text-2xl font-bold uppercase tracking-tight">
                                    {section.title}
                                </h2>
                                {section.blocks.map((block, i) =>
                                    typeof block === 'string' ? (
                                        <p key={i} className="whitespace-pre-line">
                                            <Linkified text={block} />
                                        </p>
                                    ) : (
                                        <ul key={i} className="list-disc pl-6 space-y-1 marker:text-primary">
                                            {block.list.map((item) => (
                                                <li key={item}><Linkified text={item} /></li>
                                            ))}
                                        </ul>
                                    )
                                )}
                            </section>
                        ))}
                    </div>

                    <p className="mt-8 text-sm text-slate-500">
                        <Link to="/imprint" className="underline decoration-primary decoration-2 underline-offset-2 hover:text-primary">
                            {t.imprint.title}
                        </Link>
                    </p>
                </div>
            </main>

            <footer className="bg-slate-50 border-t border-slate-100 py-8 text-center">
                <p className="text-slate-400 font-display text-xs font-bold uppercase tracking-widest">
                    © {new Date().getFullYear()} Phoenix Athletics e.V.
                </p>
            </footer>
        </div>
    );
}
