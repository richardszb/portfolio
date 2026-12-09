import { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';

type Lang = 'en' | 'hu';

const content = {
    en: {
        name: 'Richárd Szabó',
        role: 'Computer Science Student · ELTE IK',
        tagline:
            'DevOps & Software Engineering focus. Hands-on experience with Linux, Docker, Git workflows, and production web deployments.',
        nav: {
            about: 'About',
            skills: 'Skills',
            education: 'Education',
            experience: 'Experience',
            projects: 'Projects',
        },
        about: {
            p1Pre: 'I am a 2nd-year Computer Science student at ',
            p1Highlight1: 'Eötvös Loránd University (ELTE)',
            p1Mid: ' with a 4.92/5.00 GPA. I am seeking a ',
            p1Highlight2: 'DevOps',
            p1And: ' or ',
            p1Highlight3: 'Software Engineering',
            p1Post: ' internship (20–24 hours/week, available from late January 2027).',
            p2: 'I am particularly interested in Linux systems, containerization, automated CI/CD pipelines, and backend architectures. I enjoy building infrastructure from scratch, while staying open to broader software engineering challenges that demand clean code and structured problem-solving.',
            p3: 'My focus on precision carries over into my hobbies as well: in sim racing, I look for the same discipline and millisecond-level optimization as in a well-tuned system or algorithm.',
            p4Pre: 'Feel free to reach out directly at ',
            p4Post: ' or connect with me on LinkedIn.',
        },
        skills: {
            languages: 'Languages',
            frameworks: 'Frameworks, Web & Testing',
            devops: 'DevOps & Systems',
            spokenLabel: 'Spoken Languages',
            spokenValue: 'Hungarian (Native) · English (C1 Certified – ECL, Apr 2025)',
        },
        education: {
            elte: {
                period: 'Sep 2025 – Expected Jun 2028',
                school: 'Eötvös Loránd University (ELTE), Faculty of Informatics',
                degree: 'BSc in Computer Science · Software Development Specialization',
                gpa: 'GPA: 4.92 / 5.00.',
                coursework:
                    'Relevant coursework: Algorithms & Data Structures I–II, Programming Technology (Java, OOP, Unit Testing, Clean Code), Python Programming, Web Programming, Introduction to Machine Learning, Discrete Mathematics.',
            },
            highschool: {
                period: 'Sep 2020 – Jun 2025',
                school: 'Kölcsey Ferenc High School',
                details:
                    'High School Diploma — Advanced Matura: English (99%), Computer Science (98%), Mathematics (85%).',
            },
        },
        experience: {
            autopatika: {
                period: 'Jun 2026 – Aug 2026',
                title: 'Freelance Web Developer · Autópatika Bt.',
                descPre:
                    'Built and deployed a mobile-first production website using Next.js, TypeScript, and Tailwind CSS, replacing a 20-year-old legacy site and integrating a custom contact form via Web3Forms. Configured custom domain DNS and managed Git/GitHub branching workflows connected to Vercel’s automated preview and production CI/CD pipeline. Post-launch Vercel Analytics recorded ',
                descHighlight: '~790 monthly visitors',
                descPost:
                    ' and ~1,380 page views for a local automotive business, with ~67% organic search traffic from Google and Bing.',
                repoLabel: 'GitHub repo ↗',
            },
        },
        projects: {
            homelab: {
                period: 'Nov 2026 – Present',
                title: 'Self-Hosted Linux & Docker Homelab',
                desc: 'Set up and maintain a bare-metal Ubuntu Server 26.04 LTS host running a multi-container Docker Compose stack (Jellyfin with Intel Quick Sync iGPU hardware transcoding, Homarr, and Beszel). Restricted remote SSH and service access to a Tailscale mesh VPN with no publicly exposed ports, and monitor host and container health with Beszel using automated resource alerts.',
            },
            pythonApp: {
                period: 'Oct 2026 – Dec 2026',
                title: 'Exam Practice Web App for a Python Course',
                descPre: 'Built and open-sourced a client-side study app with ',
                descHighlight1: '202 JSON-structured',
                descMid:
                    ' multiple-choice and self-graded free-text questions, featuring adaptive review rounds for missed items, quiz filtering, keyboard navigation, and localStorage persistence. Deployed on GitHub Pages and adopted by ',
                descHighlight2: '40+ coursemates',
                descPost: ' for exam preparation.',
                repoLabel: 'GitHub repo ↗',
            },
        },
        footer: {
            codedIn: 'Coded in',
            builtWith: 'Built with',
            and: 'and',
            suffix: '.',
        },
    },
    hu: {
        name: 'Szabó Richárd',
        role: 'Programtervező informatikus hallgató · ELTE IK',
        tagline:
            'DevOps és szoftverfejlesztés fókusz. Gyakorlati tapasztalat a Linux, a Docker és a Git használatában, valamint weboldalak élesítésében.',
        nav: {
            about: 'Rólam',
            skills: 'Technikai készségek',
            education: 'Tanulmányok',
            experience: 'Tapasztalat',
            projects: 'Projektek',
        },
        about: {
            p1Pre: 'Másodéves programtervező informatikus hallgató vagyok az ',
            p1Highlight1: 'ELTE Informatikai Karán',
            p1Mid: ' (átlag: 4,92/5,00). ',
            p1Highlight2: 'DevOps',
            p1And: ' vagy ',
            p1Highlight3: 'szoftverfejlesztői',
            p1Post: ' gyakornoki pozíciót keresek (heti 20–24 óra, kezdés: 2027. január vége).',
            p2: 'Gyakorlati tapasztalatom van a Linux, a Docker és a Git használatában, valamint weboldalak élesítésében. Különösen érdekelnek a konténerizált környezetek, az automatizált CI/CD pipeline-ok és a backend rendszerek, de nyitott vagyok minden olyan kihívásra, ahol tiszta kódra és strukturált problémamegoldásra van szükség.',
            p3: 'A precizitás iránti igényem a hobbijaimban is megjelenik: a szimulátoros versenyzésben ugyanazt a fegyelmet és ezredmásodpercre pontos optimalizációt keresem, mint egy jól hangolt rendszer vagy algoritmus esetében.',
            p4Pre: 'Kapcsolatfelvételhez írj bátran a ',
            p4Post: ' címre, vagy keress meg LinkedInen.',
        },
        skills: {
            languages: 'Programozási nyelvek',
            frameworks: 'Keretrendszerek, web és tesztelés',
            devops: 'DevOps és rendszerek',
            spokenLabel: 'Nyelvtudás',
            spokenValue: 'magyar (anyanyelv), angol (C1 komplex nyelvvizsga – ECL, 2025. ápr.)',
        },
        education: {
            elte: {
                period: '2025. szept. – várhatóan 2028. jún.',
                school: 'Eötvös Loránd Tudományegyetem (ELTE), Informatikai Kar',
                degree: 'Programtervező informatikus BSc (Szoftverfejlesztő szakirány)',
                gpa: 'Tanulmányi átlag: 4,92 / 5,00.',
                coursework:
                    'Releváns tárgyak: Algoritmusok és adatszerkezetek I–II., Programozási technológia (Java, OOP, unit tesztelés, Clean Code), Python programozás, Webprogramozás, Bevezetés a gépi tanulásba, Diszkrét matematika.',
            },
            highschool: {
                period: '2020. szept. – 2025. jún.',
                school: 'Zalaegerszegi Kölcsey Ferenc Gimnázium',
                details:
                    'Emelt érettségi: angol (99%), informatika (98%), matematika (85%).',
            },
        },
        experience: {
            autopatika: {
                period: '2026. jún. – 2026. aug.',
                title: 'Szabadúszó webfejlesztő · Autópatika Bt.',
                descPre:
                    'Mobilbarát weboldal fejlesztése és élesítése Next.js, TypeScript és Tailwind CSS alapon egy 20 éves oldal leváltására, egyedi kapcsolatfelvételi űrlappal (Web3Forms). Saját domain DNS-beállítása; branch-alapú Git/GitHub munkafolyamat a Vercel automatikus előnézeti és éles CI/CD pipeline-jával. Az indulás utáni Vercel Analytics mérések szerint ',
                descHighlight: '~790 havi egyedi látogató',
                descPost:
                    ' és ~1 380 oldalmegtekintés egy helyi autószerviznél, ~67%-ban organikus Google és Bing keresőforgalomból.',
                repoLabel: 'GitHub repó ↗',
            },
        },
        projects: {
            homelab: {
                period: '2026. nov. – jelenleg',
                title: 'Otthoni Linux- és Docker-szerver (homelab)',
                desc: 'Saját, fizikai Ubuntu Server 26.04 LTS szerver telepítése és üzemeltetése többkonténeres Docker Compose stackkel (Jellyfin Intel Quick Sync iGPU hardveres transzkódolással, Homarr és Beszel). A távoli SSH- és szolgáltatás-hozzáférés korlátozása Tailscale mesh VPN-re, nyilvánosan nyitott portok nélkül; a host és a konténerek állapotának monitorozása Beszel segítségével, automatizált erőforrás-riasztásokkal.',
            },
            pythonApp: {
                period: '2026. okt. – 2026. dec.',
                title: 'Vizsgagyakorló webalkalmazás Python kurzushoz',
                descPre: 'Nyílt forráskódú, kliensoldali gyakorlóalkalmazás fejlesztése ',
                descHighlight1: '202, JSON-ban tárolt',
                descMid:
                    ' feleletválasztós és önellenőrzős kifejtős kérdéssel, a hibásan megválaszolt kérdéseket ismétlő körökkel, kvízenkénti szűréssel, billentyűzetes navigációval és localStorage-mentéssel. Publikálás GitHub Pages-en; ',
                descHighlight2: '40+ évfolyamtárs',
                descPost: ' használta vizsgafelkészülésre.',
                repoLabel: 'GitHub repó ↗',
            },
        },
        footer: {
            codedIn: 'Kódolva:',
            builtWith: 'Építve:',
            and: 'és',
            suffix: ' használatával.',
        },
    },
} as const;

export default function App() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [lang, setLang] = useState<Lang>('en');

    const t = content[lang];

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', updateMousePosition);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
        };
    }, []);

    return (
        <div className="bg-zinc-950 text-zinc-400 min-h-screen font-sans selection:bg-purple-900 selection:text-purple-50 relative overflow-x-hidden">

            {/* --- HÁTTÉR (Rács + Lila Glow) --- */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                {/* 1. Pontrács */}
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: 'radial-gradient(circle at center, rgb(63, 63, 70) 1.5px, transparent 1.5px)',
                        backgroundSize: '32px 32px'
                    }}
                ></div>

                {/* 2. Sötétítő maszk */}
                <div className="absolute inset-0 bg-zinc-950 mask-[radial-gradient(ellipse_at_center,transparent_10%,black_80%)]"></div>

                {/* 3. Egérkövető Glow effekt */}
                <div
                    className="absolute inset-0 transition duration-300"
                    style={{
                        background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(168, 85, 247, 0.15), transparent 80%)`
                    }}
                />
            </div>

            {/* --- FŐ TARTALOM --- */}
            <div className="mx-auto min-h-screen max-w-7xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0 relative z-10">
                <div className="lg:flex lg:justify-between lg:gap-4">

                    {/* BAL OLDAL: Fixen rögzített fejléc */}
                    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
                                {t.name}
                            </h1>
                            <h2 className="mt-3 text-lg font-medium tracking-tight text-zinc-200 sm:text-xl">
                                {t.role}
                            </h2>
                            <p className="mt-4 max-w-xs leading-normal text-zinc-400">
                                {t.tagline}
                            </p>

                            {/* Navigációs menü */}
                            <nav className="nav hidden lg:block mt-16">
                                <ul className="w-max space-y-2">
                                    <li>
                                        <a href="#about" className="group flex items-center py-2 transition-all">
                                            <span className="mr-4 h-px w-8 bg-zinc-700 transition-all group-hover:w-16 group-hover:bg-zinc-200"></span>
                                            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-200">{t.nav.about}</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#skills" className="group flex items-center py-2 transition-all">
                                            <span className="mr-4 h-px w-8 bg-zinc-700 transition-all group-hover:w-16 group-hover:bg-zinc-200"></span>
                                            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-200">{t.nav.skills}</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#education" className="group flex items-center py-2 transition-all">
                                            <span className="mr-4 h-px w-8 bg-zinc-700 transition-all group-hover:w-16 group-hover:bg-zinc-200"></span>
                                            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-200">{t.nav.education}</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#experience" className="group flex items-center py-2 transition-all">
                                            <span className="mr-4 h-px w-8 bg-zinc-700 transition-all group-hover:w-16 group-hover:bg-zinc-200"></span>
                                            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-200">{t.nav.experience}</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#projects" className="group flex items-center py-2 transition-all">
                                            <span className="mr-4 h-px w-8 bg-zinc-700 transition-all group-hover:w-16 group-hover:bg-zinc-200"></span>
                                            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-200">{t.nav.projects}</span>
                                        </a>
                                    </li>
                                </ul>
                            </nav>
                        </div>

                        {/* IKONOK + NYELVVÁLTÓ a bal oldal alján */}
                        <div className="mt-8 lg:mt-0 flex items-center gap-6 text-zinc-400">
                            <a href="https://github.com/richardszb" target="_blank" rel="noreferrer" className="hover:text-zinc-100 transition-colors" aria-label="GitHub">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                            </a>
                            <a href="https://www.linkedin.com/in/richardszb/" target="_blank" rel="noreferrer" className="hover:text-zinc-100 transition-colors" aria-label="LinkedIn">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                                </svg>
                            </a>
                            <a href="mailto:richardszabo.dev@gmail.com" className="hover:text-zinc-100 transition-colors" aria-label="E-mail">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                                    <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                                    <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                                </svg>
                            </a>

                            <span className="h-4 w-px bg-zinc-800" aria-hidden="true"></span>

                            <div className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/60 p-0.5 text-xs font-semibold">
                                <button
                                    type="button"
                                    onClick={() => setLang('en')}
                                    className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                                        lang === 'en'
                                            ? 'bg-purple-950/80 text-purple-300'
                                            : 'text-zinc-500 hover:text-zinc-200'
                                    }`}
                                    aria-label="Switch to English"
                                >
                                    EN
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setLang('hu')}
                                    className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                                        lang === 'hu'
                                            ? 'bg-purple-950/80 text-purple-300'
                                            : 'text-zinc-500 hover:text-zinc-200'
                                    }`}
                                    aria-label="Váltás magyarra"
                                >
                                    HU
                                </button>
                            </div>
                        </div>
                    </header>

                    {/* JOBB OLDAL: Görgethető tartalom */}
                    <main className="pt-24 lg:w-1/2 lg:py-24">

                        {/* 1. RÓLAM / ABOUT SZEKCIÓ */}
                        <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24 text-zinc-400 leading-relaxed space-y-4">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-200 mb-8 lg:hidden">{t.nav.about}</h3>
                            <p>
                                {t.about.p1Pre}
                                <span className="font-medium text-zinc-200">{t.about.p1Highlight1}</span>
                                {t.about.p1Mid}
                                <span className="font-medium text-zinc-200">{t.about.p1Highlight2}</span>
                                {t.about.p1And}
                                <span className="font-medium text-zinc-200">{t.about.p1Highlight3}</span>
                                {t.about.p1Post}
                            </p>
                            <p>{t.about.p2}</p>
                            <p>{t.about.p3}</p>
                            <p>
                                {t.about.p4Pre}
                                <a href="mailto:richardszabo.dev@gmail.com" className="font-medium text-zinc-200 hover:text-purple-400 transition-colors">
                                    richardszabo.dev@gmail.com
                                </a>
                                {t.about.p4Post}
                            </p>
                        </section>

                        {/* 2. TECHNIKAI KÉSZSÉGEK / SKILLS SZEKCIÓ */}
                        <section id="skills" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-200 mb-8 lg:hidden">{t.nav.skills}</h3>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 mb-2">{t.skills.languages}</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {['Java', 'Python', 'TypeScript', 'JavaScript', 'C#', 'SQL', 'Bash'].map((skill) => (
                                            <span key={skill} className="rounded-full bg-purple-950/40 px-3 py-1 text-xs font-medium text-purple-400 border border-purple-900/30">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 mb-2">{t.skills.frameworks}</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {['React', 'Next.js', 'FastAPI', 'REST APIs', 'Tailwind CSS', 'JUnit'].map((skill) => (
                                            <span key={skill} className="rounded-full bg-purple-950/40 px-3 py-1 text-xs font-medium text-purple-400 border border-purple-900/30">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 mb-2">{t.skills.devops}</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {['Linux (Ubuntu Server)', 'Docker', 'Docker Compose', 'Git', 'GitHub', 'Vercel (CI/CD)', 'Tailscale VPN'].map((skill) => (
                                            <span key={skill} className="rounded-full bg-purple-950/40 px-3 py-1 text-xs font-medium text-purple-400 border border-purple-900/30">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 mb-2">{t.skills.spokenLabel}</h4>
                                    <p className="text-sm text-zinc-400">
                                        {t.skills.spokenValue}
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* 3. TANULMÁNYOK / EDUCATION SZEKCIÓ */}
                        <section id="education" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-200 mb-8 lg:hidden">{t.nav.education}</h3>

                            <div className="space-y-10 group/list">
                                <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:opacity-100! lg:group-hover/list:opacity-50">
                                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-zinc-900/40 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] lg:group-hover:drop-shadow-lg"></div>
                                    <div className="z-10 sm:col-span-8">
                                        <header className="mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                                            {t.education.elte.period}
                                        </header>
                                        <h3 className="font-medium leading-tight text-zinc-200 text-base">
                                            {t.education.elte.school}
                                        </h3>
                                        <p className="mt-1 font-medium text-zinc-300">
                                            {t.education.elte.degree}
                                        </p>
                                        <p className="mt-2 text-sm leading-normal text-zinc-400">
                                            <span className="font-medium text-zinc-200">{t.education.elte.gpa}</span> {t.education.elte.coursework}
                                        </p>
                                    </div>
                                </div>

                                <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:opacity-100! lg:group-hover/list:opacity-50">
                                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-zinc-900/40 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] lg:group-hover:drop-shadow-lg"></div>
                                    <div className="z-10 sm:col-span-8">
                                        <header className="mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                                            {t.education.highschool.period}
                                        </header>
                                        <h3 className="font-medium leading-tight text-zinc-200 text-base">
                                            {t.education.highschool.school}
                                        </h3>
                                        <p className="mt-2 text-sm leading-normal text-zinc-400">
                                            {t.education.highschool.details}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 4. TAPASZTALAT / EXPERIENCE SZEKCIÓ */}
                        <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-200 mb-8 lg:hidden">{t.nav.experience}</h3>

                            <div className="space-y-12 group/list">
                                <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:opacity-100! lg:group-hover/list:opacity-50">
                                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-zinc-900/40 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] lg:group-hover:drop-shadow-lg"></div>

                                    <div className="z-10 sm:col-span-8">
                                        <header className="mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                                            {t.experience.autopatika.period}
                                        </header>
                                        <h3 className="font-medium leading-tight text-zinc-200 group-hover:text-purple-400 transition-colors">
                                            <a href="https://www.autopatika.com" target="_blank" rel="noreferrer" className="group/link inline-flex items-baseline font-medium leading-tight text-zinc-200 hover:text-purple-400 text-base">
                                                <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 lg:block"></span>
                                                <span>{t.experience.autopatika.title}</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px">
                                                    <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                                                </svg>
                                            </a>
                                        </h3>
                                        <p className="mt-2 text-sm leading-normal text-zinc-400">
                                            {t.experience.autopatika.descPre}
                                            <span className="font-medium text-zinc-200">{t.experience.autopatika.descHighlight}</span>
                                            {t.experience.autopatika.descPost}
                                        </p>
                                        <div className="mt-3 relative z-20">
                                            <a href="https://github.com/richardszb/autopatika-vercel" target="_blank" rel="noreferrer" className="inline-flex items-center text-xs font-medium text-zinc-300 hover:text-purple-400 transition-colors">
                                                {t.experience.autopatika.repoLabel}
                                            </a>
                                        </div>
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel CI/CD', 'Web3Forms'].map((tech) => (
                                                <span key={tech} className="flex items-center rounded-full bg-purple-950/40 px-3 py-1 text-xs font-medium text-purple-400 border border-purple-900/30">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 5. PROJEKTEK / PROJECTS SZEKCIÓ */}
                        <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-200 mb-8 lg:hidden">{t.nav.projects}</h3>

                            <div className="space-y-12 group/list">

                                {/* 1. PROJEKT: Homelab */}
                                <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:opacity-100! lg:group-hover/list:opacity-50">
                                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-zinc-900/40 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] lg:group-hover:drop-shadow-lg"></div>

                                    <div className="z-10 sm:col-span-8">
                                        <header className="mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                                            {t.projects.homelab.period}
                                        </header>
                                        <h3 className="font-medium leading-tight text-zinc-200 text-base">
                                            {t.projects.homelab.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-normal text-zinc-400">
                                            {t.projects.homelab.desc}
                                        </p>
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {['Ubuntu Server', 'Docker', 'Docker Compose', 'Tailscale', 'Beszel'].map((tech) => (
                                                <span key={tech} className="flex items-center rounded-full bg-purple-950/40 px-3 py-1 text-xs font-medium text-purple-400 border border-purple-900/30">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* 2. PROJEKT: Python vizsgagyakorló */}
                                <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:opacity-100! lg:group-hover/list:opacity-50">
                                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-zinc-900/40 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] lg:group-hover:drop-shadow-lg"></div>

                                    <div className="z-10 sm:col-span-8">
                                        <header className="mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                                            {t.projects.pythonApp.period}
                                        </header>
                                        <h3 className="font-medium leading-tight text-zinc-200 group-hover:text-purple-400 transition-colors">
                                            <a href="https://richardszb.github.io/python-gyakorlo/" target="_blank" rel="noreferrer" className="group/link inline-flex items-baseline font-medium leading-tight text-zinc-200 hover:text-purple-400 text-base">
                                                <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 lg:block"></span>
                                                <span>{t.projects.pythonApp.title}</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px">
                                                    <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                                                </svg>
                                            </a>
                                        </h3>
                                        <p className="mt-2 text-sm leading-normal text-zinc-400">
                                            {t.projects.pythonApp.descPre}
                                            <span className="font-medium text-zinc-200">{t.projects.pythonApp.descHighlight1}</span>
                                            {t.projects.pythonApp.descMid}
                                            <span className="font-medium text-zinc-200">{t.projects.pythonApp.descHighlight2}</span>
                                            {t.projects.pythonApp.descPost}
                                        </p>
                                        <div className="mt-3 relative z-20">
                                            <a href="https://github.com/richardszb/python-gyakorlo" target="_blank" rel="noreferrer" className="inline-flex items-center text-xs font-medium text-zinc-300 hover:text-purple-400 transition-colors">
                                                {t.projects.pythonApp.repoLabel}
                                            </a>
                                        </div>
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {['JavaScript', 'HTML5', 'Tailwind CSS', 'GitHub Pages'].map((tech) => (
                                                <span key={tech} className="flex items-center rounded-full bg-purple-950/40 px-3 py-1 text-xs font-medium text-purple-400 border border-purple-900/30">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </section>

                        {/* LÁBLÉC / FOOTER */}
                        <footer className="max-w-md pb-16 text-sm text-zinc-500 sm:pb-0">
                            <p>
                                {t.footer.codedIn} <b className="font-medium text-zinc-400">WebStorm</b>. {t.footer.builtWith} <b className="font-medium text-zinc-400">React</b>, <b className="font-medium text-zinc-400">Vite</b> {t.footer.and} <b className="font-medium text-zinc-400">Tailwind CSS</b>{t.footer.suffix}
                            </p>
                        </footer>

                    </main>
                </div>
            </div>
            <Analytics />
        </div>
    );
}