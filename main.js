// JW Bible Linker 0.7.5
const modules = {
"./books": function(module, exports, load) {
const LANGUAGES = [
    {
        "id": "et",
        "label": "Eesti"
    },
    {
        "id": "en",
        "label": "English"
    },
    {
        "id": "ru",
        "label": "Русский"
    },
    {
        "id": "fi",
        "label": "Suomi"
    },
    {
        "id": "de",
        "label": "Deutsch"
    }
];
const JW_LOCALES = [
    {
        "code": "ST",
        "label": "Eesti"
    },
    {
        "code": "E",
        "label": "English"
    },
    {
        "code": "U",
        "label": "Русский"
    },
    {
        "code": "FI",
        "label": "Suomi"
    },
    {
        "code": "L",
        "label": "Lietuvių"
    },
    {
        "code": "X",
        "label": "Deutsch"
    },
    {
        "code": "S",
        "label": "Español"
    },
    {
        "code": "F",
        "label": "Français"
    },
    {
        "code": "I",
        "label": "Italiano"
    },
    {
        "code": "T",
        "label": "Português"
    },
    {
        "code": "P",
        "label": "Polski"
    },
    {
        "code": "O",
        "label": "Nederlands"
    },
    {
        "code": "Z",
        "label": "Svenska"
    },
    {
        "code": "D",
        "label": "Dansk"
    },
    {
        "code": "N",
        "label": "Norsk"
    },
    {
        "code": "K",
        "label": "Українська"
    }
];
const BOOK_NAMES = {
    "et": [
        "1. Moosese,1. Moos.,1Mo",
        "2. Moosese,2. Moos.,2Mo",
        "3. Moosese,3. Moos.,3Mo",
        "4. Moosese,4. Moos.,4Mo",
        "5. Moosese,5. Moos.,5Mo",
        "Joosua,Jos",
        "Kohtumõistjate,Kohtum.,Koh",
        "Rutt,Ru",
        "1. Saamueli,1. Saam.,1Sa",
        "2. Saamueli,2. Saam.,2Sa",
        "1. Kuningate,1. Kun.,1Ku",
        "2. Kuningate,2. Kun.,2Ku",
        "1. Ajaraamat,1. Ajar.,1Aj",
        "2. Ajaraamat,2. Ajar.,2Aj",
        "Esra,Esr",
        "Nehemja,Neh.,Neh",
        "Ester,Est",
        "Iiob,Ii",
        "Laulud,Laul,L",
        "Õpetussõnad,Õpet.,Õp",
        "Koguja,Kog.,Kog",
        "Ülemlaul,Üleml.,Ül",
        "Jesaja,Jes.,Jes",
        "Jeremija,Jer.,Jer",
        "Nutulaulud,Nutul.,Nu",
        "Hesekiel,Hes.,Hes",
        "Taaniel,Taan.,Tn",
        "Hoosea,Ho",
        "Joel,Jl",
        "Aamos,Am",
        "Obadja,Ob",
        "Joona,Jn",
        "Miika,Mi",
        "Nahum,Nah",
        "Habakuk,Hab.,Hab",
        "Sefanja,Sef.,Sef",
        "Haggai,Hag",
        "Sakarja,Sak.,Sak",
        "Malaki,Mal.,Mal",
        "Matteuse,Matt.,Mt",
        "Markuse,Mark.,Mr",
        "Luuka,Lu",
        "Johannese,Joh.,Joh",
        "Apostlite teod,Ap. t.,Ap",
        "Roomlastele,Rooml.,Ro",
        "1. Korintlastele,1. Kor.,1Ko",
        "2. Korintlastele,2. Kor.,2Ko",
        "Galaatlastele,Gal.,Ga",
        "Efeslastele,Efesl.,Ef",
        "Filiplastele,Filipl.,Flp,Filipilastele",
        "Koloslastele,Kol.,Kol",
        "1. Tessalooniklastele,1. Tess.,1Te",
        "2. Tessalooniklastele,2. Tess.,2Te",
        "1. Timoteosele,1. Tim.,1Ti,1. Timoteusele",
        "2. Timoteosele,2. Tim.,2Ti,2. Timoteusele",
        "Tiitusele,Tiit.,Tt",
        "Fileemonile,Fileem.,Flm,Filemonile",
        "Heebrealastele,Heebr.,Heb",
        "Jaakobuse,Jaak.,Jk",
        "1. Peetruse,1. Peetr.,1Pe",
        "2. Peetruse,2. Peetr.,2Pe",
        "1. Johannese,1. Joh.,1Jo",
        "2. Johannese,2. Joh.,2Jo",
        "3. Johannese,3. Joh.,3Jo",
        "Juuda,Ju",
        "Ilmutus,Ilm.,Ilm,Ilmutusraamat"
    ],
    "en": [
        "Genesis,Gen,Ge,Gn",
        "Exodus,Ex,Exo,Exod",
        "Leviticus,Lev,Le,Lv",
        "Numbers,Num,Nu,Nm,Nb",
        "Deuteronomy,Deut,De,Dt",
        "Joshua,Josh,Jos",
        "Judges,Judg,Jdg,Jg",
        "Ruth,Ru",
        "1 Samuel,1 Sam,1Sa",
        "2 Samuel,2 Sam,2Sa",
        "1 Kings,1 Ki,1 Kgs,1Ki",
        "2 Kings,2 Ki,2 Kgs,2Ki",
        "1 Chronicles,1 Chron,1 Chr,1Ch",
        "2 Chronicles,2 Chron,2 Chr,2Ch",
        "Ezra,Ezr",
        "Nehemiah,Neh,Ne",
        "Esther,Est,Es",
        "Job",
        "Psalms,Psalm,Ps,Psa,Pss",
        "Proverbs,Prov,Pr,Pro",
        "Ecclesiastes,Eccl,Ecc,Ec",
        "Song of Solomon,Song of Songs,Song,SS,Sg",
        "Isaiah,Isa,Is",
        "Jeremiah,Jer,Je",
        "Lamentations,Lam,La",
        "Ezekiel,Ezek,Eze",
        "Daniel,Dan,Da",
        "Hosea,Hos",
        "Joel,Joe",
        "Amos,Am",
        "Obadiah,Obad,Ob",
        "Jonah,Jon",
        "Micah,Mic",
        "Nahum,Nah",
        "Habakkuk,Hab",
        "Zephaniah,Zeph,Zep",
        "Haggai,Hag",
        "Zechariah,Zech,Zec",
        "Malachi,Mal",
        "Matthew,Matt,Mt",
        "Mark,Mk,Mr",
        "Luke,Lk,Lu",
        "John,Jn,Joh",
        "Acts,Ac",
        "Romans,Rom,Ro",
        "1 Corinthians,1 Cor,1Co",
        "2 Corinthians,2 Cor,2Co",
        "Galatians,Gal,Ga",
        "Ephesians,Eph",
        "Philippians,Phil,Php",
        "Colossians,Col",
        "1 Thessalonians,1 Thess,1Th",
        "2 Thessalonians,2 Thess,2Th",
        "1 Timothy,1 Tim,1Ti",
        "2 Timothy,2 Tim,2Ti",
        "Titus,Tit",
        "Philemon,Phlm,Phm",
        "Hebrews,Heb",
        "James,Jas,Jam",
        "1 Peter,1 Pet,1Pe",
        "2 Peter,2 Pet,2Pe",
        "1 John,1 Jn,1Jo",
        "2 John,2 Jn,2Jo",
        "3 John,3 Jn,3Jo",
        "Jude,Jud",
        "Revelation,Rev,Re"
    ],
    "ru": [
        "Бытие,Быт",
        "Исход,Исх",
        "Левит,Лев",
        "Числа,Чис",
        "Второзаконие,Втор",
        "Иисус Навин,Нав",
        "Судей,Суд",
        "Руфь,Руф",
        "1 Царств,1Цар",
        "2 Царств,2Цар",
        "3 Царств,3Цар",
        "4 Царств,4Цар",
        "1 Паралипоменон,1Пар",
        "2 Паралипоменон,2Пар",
        "Ездра,Езд",
        "Неемия,Неем",
        "Есфирь,Есф",
        "Иов,Иов",
        "Псалмы,Пс",
        "Притчи,Прит",
        "Екклесиаст,Еккл",
        "Песнь Песней,Песн",
        "Исаия,Ис",
        "Иеремия,Иер",
        "Плач Иеремии,Плач",
        "Иезекииль,Иез",
        "Даниил,Дан",
        "Осия,Ос",
        "Иоиль,Иоил",
        "Амос,Ам",
        "Авдий,Авд",
        "Иона,Иона",
        "Михей,Мих",
        "Наум,Наум",
        "Аввакум,Авв",
        "Софония,Соф",
        "Аггей,Агг",
        "Захария,Зах",
        "Малахия,Мал",
        "Матфея,Мф",
        "Марка,Мк",
        "Луки,Лк",
        "Иоанна,Ин",
        "Деяния,Деян",
        "Римлянам,Рим",
        "1 Коринфянам,1Кор",
        "2 Коринфянам,2Кор",
        "Галатам,Гал",
        "Ефесянам,Еф",
        "Филиппийцам,Флп",
        "Колоссянам,Кол",
        "1 Фессалоникийцам,1Фес",
        "2 Фессалоникийцам,2Фес",
        "1 Тимофею,1Тим",
        "2 Тимофею,2Тим",
        "Титу,Тит",
        "Филимону,Флм",
        "Евреям,Евр",
        "Иакова,Иак",
        "1 Петра,1Пет",
        "2 Петра,2Пет",
        "1 Иоанна,1Ин",
        "2 Иоанна,2Ин",
        "3 Иоанна,3Ин",
        "Иуды,Иуд",
        "Откровение,Откр"
    ],
    "fi": [
        "1. Mooseksen kirja,1. Moos.,1Moos",
        "2. Mooseksen kirja,2. Moos.,2Moos",
        "3. Mooseksen kirja,3. Moos.,3Moos",
        "4. Mooseksen kirja,4. Moos.,4Moos",
        "5. Mooseksen kirja,5. Moos.,5Moos",
        "Joosua,Joos.",
        "Tuomarien kirja,Tuom.,Tuomarit",
        "Ruut,Ruut",
        "1. Samuelin kirja,1. Sam.,1Sam",
        "2. Samuelin kirja,2. Sam.,2Sam",
        "1. Kuninkaiden kirja,1. Kun.,1Kun",
        "2. Kuninkaiden kirja,2. Kun.,2Kun",
        "1. Aikakirja,1. Aik.,1Aik",
        "2. Aikakirja,2. Aik.,2Aik",
        "Esra,Esra",
        "Nehemia,Neh.",
        "Ester,Est.",
        "Job,Job",
        "Psalmit,Ps.,Psalmi",
        "Sananlaskut,Sananl.",
        "Saarnaaja,Saarn.",
        "Laulujen laulu,Laul.",
        "Jesaja,Jes.",
        "Jeremia,Jer.",
        "Valitusvirret,Valit.",
        "Hesekiel,Hes.",
        "Daniel,Dan.",
        "Hosea,Hoos.",
        "Joel,Joel",
        "Aamos,Aam.",
        "Obadja,Ob.",
        "Joona,Joona",
        "Miika,Miik.",
        "Nahum,Nah.",
        "Habakuk,Hab.",
        "Sefanja,Sef.",
        "Haggai,Hagg.",
        "Sakarja,Sak.",
        "Malakia,Mal.",
        "Matteus,Matt.",
        "Markus,Mark.",
        "Luukas,Luuk.",
        "Johannes,Joh.",
        "Apostolien teot,Ap. t.",
        "Roomalaisille,Room.",
        "1. Korinttilaisille,1. Kor.",
        "2. Korinttilaisille,2. Kor.",
        "Galatalaisille,Gal.",
        "Efesolaisille,Ef.",
        "Filippiläisille,Fil.",
        "Kolossalaisille,Kol.",
        "1. Tessalonikalaisille,1. Tess.",
        "2. Tessalonikalaisille,2. Tess.",
        "1. Timoteukselle,1. Tim.",
        "2. Timoteukselle,2. Tim.",
        "Titukselle,Tit.",
        "Filemonille,Filem.",
        "Heprealaisille,Hepr.",
        "Jaakob,Jaak.",
        "1. Pietari,1. Piet.",
        "2. Pietari,2. Piet.",
        "1. Johannes,1. Joh.",
        "2. Johannes,2. Joh.",
        "3. Johannes,3. Joh.",
        "Juudas,Juud.",
        "Ilmestys,Ilm."
    ],
    "de": [
        "1. Mose,1Mo",
        "2. Mose,2Mo",
        "3. Mose,3Mo",
        "4. Mose,4Mo",
        "5. Mose,5Mo",
        "Josua,Jos",
        "Richter,Ri",
        "Ruth,Rut",
        "1. Samuel,1Sa",
        "2. Samuel,2Sa",
        "1. Könige,1Kö",
        "2. Könige,2Kö",
        "1. Chronika,1Chr,1Ch",
        "2. Chronika,2Chr,2Ch",
        "Esra,Esr",
        "Nehemia,Neh",
        "Esther,Est",
        "Hiob,Hi",
        "Psalm,Psalmen,Ps",
        "Sprüche,Spr",
        "Prediger,Pred",
        "Hohes Lied,Hld",
        "Jesaja,Jes",
        "Jeremia,Jer",
        "Klagelieder,Klgl",
        "Hesekiel,Hes",
        "Daniel,Dan",
        "Hosea,Hos",
        "Joel,Joe",
        "Amos,Am",
        "Obadja,Obd",
        "Jona,Jon",
        "Micha,Mi",
        "Nahum,Nah",
        "Habakuk,Hab",
        "Zephanja,Zeph",
        "Haggai,Hag",
        "Sacharja,Sach",
        "Maleachi,Mal",
        "Matthäus,Mt",
        "Markus,Mk",
        "Lukas,Lk",
        "Johannes,Joh",
        "Apostelgeschichte,Apg",
        "Römer,Röm",
        "1. Korinther,1Kor",
        "2. Korinther,2Kor",
        "Galater,Gal",
        "Epheser,Eph",
        "Philipper,Phil",
        "Kolosser,Kol",
        "1. Thessalonicher,1Thes",
        "2. Thessalonicher,2Thes",
        "1. Timotheus,1Tim",
        "2. Timotheus,2Tim",
        "Titus,Tit",
        "Philemon,Phlm",
        "Hebräer,Hebr",
        "Jakobus,Jak",
        "1. Petrus,1Pet",
        "2. Petrus,2Pet",
        "1. Johannes,1Joh",
        "2. Johannes,2Joh",
        "3. Johannes,3Joh",
        "Judas,Jud",
        "Offenbarung,Offb"
    ]
};
const CHAPTERS = [
    50,
    40,
    27,
    36,
    34,
    24,
    21,
    4,
    31,
    24,
    22,
    25,
    29,
    36,
    10,
    13,
    10,
    42,
    150,
    31,
    12,
    8,
    66,
    52,
    5,
    48,
    12,
    14,
    3,
    9,
    1,
    4,
    7,
    3,
    3,
    3,
    2,
    14,
    4,
    28,
    16,
    24,
    21,
    28,
    16,
    16,
    13,
    6,
    6,
    4,
    4,
    5,
    3,
    6,
    4,
    3,
    1,
    13,
    5,
    5,
    3,
    5,
    1,
    1,
    1,
    22
];

exports.LANGUAGES = LANGUAGES;
exports.JW_LOCALES = JW_LOCALES;
exports.BOOK_NAMES = BOOK_NAMES;
exports.CHAPTERS = CHAPTERS;
},
"./parser": function(module, exports, load) {
const { BOOK_NAMES, CHAPTERS } = load("./books");
const fold = (s)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]/gu, "");
const squash = (s)=>s.replace(/(.)\1+/g, "$1");
const pad = (n, w)=>String(n).padStart(w, "0");
class BookIndex {
    exact = new Map();
    squashed = new Map();
    prefixes = [];
    constructor(langs, priority, customAliases){
        const order = langs.filter((l)=>l !== priority);
        if (langs.includes(priority)) order.push(priority);
        for (const lang of order){
            BOOK_NAMES[lang].forEach((row, i)=>{
                for (const alias of row.split(","))this.add(alias, i + 1);
            });
        }
        for (const line of customAliases.split("\n")){
            const m = /^\s*(.+?)\s*=\s*(\d{1,2})\s*$/.exec(line);
            if (m && +m[2] >= 1 && +m[2] <= 66) this.add(m[1], +m[2]);
        }
        for (const [k, v] of this.exact)if (k.length >= 3) this.prefixes.push([
            squash(k),
            v
        ]);
    }
    add(alias, book) {
        const k = fold(alias);
        if (!k) return;
        this.exact.set(k, book);
        this.squashed.set(squash(k), book);
    }
    find(word) {
        const k = fold(word);
        if (!k) return 0;
        const e = this.exact.get(k);
        if (e) return e;
        const q = squash(k);
        const s = this.squashed.get(q);
        if (s) return s;
        if (q.length < 3) return 0;
        const books = new Set(this.prefixes.filter((x)=>x[0].startsWith(q)).map((x)=>x[1]));
        return books.size === 1 ? [
            ...books
        ][0] : 0;
    }
}
function maskCodeBlocks(text) {
    let frontmatter = false;
    let fence = "";
    return text.split("\n").map((line, i)=>{
        const blank = ()=>line.replace(/[^\n]/g, " ");
        if (i === 0 && /^---\s*$/.test(line)) {
            frontmatter = true;
            return blank();
        }
        if (frontmatter) {
            if (/^(?:---|\.\.\.)\s*$/.test(line)) frontmatter = false;
            return blank();
        }
        const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
        if (fence) {
            if (marker && marker[0] === fence[0] && marker.length >= fence.length) fence = "";
            return blank();
        }
        if (marker) {
            fence = marker;
            return blank();
        }
        return line;
    }).join("\n");
}
function maskProtected(text) {
    const blank = (m)=>m.replace(/[^\n]/g, " ");
    return maskCodeBlocks(text).replace(/`[^`\n]*`/g, blank).replace(/\[\[[^\]]*\]\]/g, blank).replace(/\[[^\]]*\]\([^)]*\)/g, blank).replace(/<[^>\n]+>/g, blank).replace(/(?:https?|jwlibrary|jwpub):\/\/\S+/g, blank);
}
function findRefs(text, index) {
    const t = maskProtected(text);
    const out = [];
    const re = /(?<!\d)(\d{1,3}):(\d{1,3})(?:[-–](\d{1,3}))?(?!\d)/g;
    let m;
    let prevBook = 0;
    let prevEnd = 0;
    let prevName = "";
    while(m = re.exec(t)){
        const base = Math.max(0, m.index - 40);
        const pre = t.slice(base, m.index).trimEnd();
        const tokens = [];
        const tokenRe = /[\p{L}\p{N}]+\.?/gu;
        let tm;
        while(tm = tokenRe.exec(pre))tokens.push({
            index: tm.index
        });
        let book = 0;
        let st = 0;
        for(let k = Math.min(3, tokens.length); k >= 1; k--){
            const x = tokens[tokens.length - k].index;
            book = index.find(pre.slice(x));
            if (book) {
                st = x;
                break;
            }
        }
        let inherited = false;
        if (!book && prevBook && /^\s*;\s*$/.test(text.slice(prevEnd, m.index))) {
            book = prevBook;
            inherited = true;
        }
        if (book && (+m[1] < 1 || +m[1] > CHAPTERS[book - 1])) book = 0;
        if (!book) {
            prevBook = 0;
            continue;
        }
        const v1 = +m[2];
        const v2 = m[3] ? +m[3] : 0;
        let start;
        let bookText;
        if (inherited) {
            start = m.index;
            bookText = prevName;
        } else {
            const raw = t.slice(base + st, m.index);
            const lead = raw.match(/^[^\p{L}\p{N}]*/u)[0].length;
            start = base + st + lead;
            if (t[start - 1] === "#") start--;
            bookText = raw.slice(lead).trim();
            prevName = bookText;
        }
        let lastEnd = m.index + m[0].length;
        const items = [
            {
                a: v1,
                b: v2 > v1 ? v2 : v1,
                s: m.index,
                e: lastEnd
            }
        ];
        const cont = /,\s?(\d{1,3})(?:[-–](\d{1,3}))?(?![\d:\p{L}])/uy;
        for(;;){
            cont.lastIndex = lastEnd;
            const c = cont.exec(t);
            if (!c) break;
            const a = +c[1];
            const z = c[2] ? +c[2] : a;
            const e = c.index + c[0].length;
            items.push({
                a,
                b: z > a ? z : a,
                s: c.index + c[0].indexOf(c[1]),
                e
            });
            lastEnd = e;
        }
        const runs = [
            [
                items[0]
            ]
        ];
        for (const it of items.slice(1)){
            const run = runs[runs.length - 1];
            if (it.a === run[run.length - 1].b + 1) run.push(it);
            else runs.push([
                it
            ]);
        }
        const chapterNo = +m[1];
        const numsStart = m.index;
        runs.forEach((run, k)=>{
            const first = run[0];
            const last = run[run.length - 1];
            const a = first.a;
            const z = last.b;
            const s0 = k === 0 ? start : first.s;
            out.push({
                start: s0,
                end: last.e,
                text: text.slice(s0, last.e),
                book,
                chapter: chapterNo,
                verse: a,
                endVerse: z > a ? z : undefined,
                inherited: k > 0 || inherited,
                bookText,
                rawNums: k === 0 && run.length > 1 ? text.slice(numsStart, last.e) : undefined
            });
        });
        prevBook = book;
        prevEnd = lastEnd;
        re.lastIndex = lastEnd;
    }
    return out;
}
const localeOf = (s)=>encodeURIComponent((s.jwLocale === "custom" ? s.customLocale : s.jwLocale).trim() || "E");
function webBibleUrl(code, loc, edition) {
    const pub = edition.trim() ? `pub=${encodeURIComponent(edition.trim())}&` : "";
    return `https://www.jw.org/finder?${pub}bible=${code}&prefer=lang&wtlocale=${loc}&srcid=jwlshare`;
}
function buildUrl(r, s) {
    let code = pad(r.book, 2) + pad(r.chapter, 3) + pad(r.verse, 3);
    if (r.endVerse) code += "-" + pad(r.book, 2) + pad(r.chapter, 3) + pad(r.endVerse, 3);
    const loc = localeOf(s);
    return webBibleUrl(code, loc, s.bibleEdition ?? "");
}
function convertAppLinks(text, s) {
    let count = 0;
    const out = text.replace(/\]\(jwlibrary:\/\/\/finder\?([^)\s]*)\)/g, (whole, query)=>{
        const q = new URLSearchParams(query);
        const loc = encodeURIComponent((q.get("wtlocale") ?? "").trim() || localeOf(s));
        const bible = q.get("bible");
        if (bible && /^\d{8}(?:-\d{8})?$/.test(bible)) {
            count++;
            return `](${webBibleUrl(bible, loc, s.bibleEdition ?? "")})`;
        }
        const pub = q.get("pub");
        const issue = q.get("issue");
        if (pub && issue && /^[a-z]+$/i.test(pub) && /^\d{6,8}$/.test(issue)) {
            count++;
            return `](https://www.jw.org/finder?srcid=jwlshare&wtlocale=${loc}&prefer=lang&pub=${pub}&issue=${issue})`;
        }
        return whole;
    });
    return {
        text: out,
        count
    };
}
function updateNoteLinks(text, index, s) {
    const blank = (m)=>m.replace(/[^\n]/g, " ");
    const visible = maskCodeBlocks(text).replace(/`[^`\n]*`/g, blank);
    let converted = 0;
    let result = text.replace(/(?<!!)\[([^\]\n]*)\]\(([^\s()]+)\)/g, (whole, label, target, offset)=>{
        if (visible.slice(offset, offset + whole.length) !== whole) return whole;
        let url;
        try {
            url = new URL(target);
        } catch  {
            return whole;
        }
        const app = url.protocol === "jwlibrary:" && !url.host && url.pathname === "/finder";
        const web = url.protocol === "https:" && /^(?:www\.)?jw\.org$/i.test(url.hostname) && url.pathname === "/finder";
        if (!app && !web) return whole;
        const bible = url.searchParams.get("bible");
        const pub = url.searchParams.get("pub");
        const issue = url.searchParams.get("issue");
        const validBible = !!bible && /^\d{8}(?:-\d{8})?$/.test(bible) && +bible.slice(0, 2) >= 1 && +bible.slice(0, 2) <= 66 && +bible.slice(2, 5) >= 1 && +bible.slice(2, 5) <= CHAPTERS[+bible.slice(0, 2) - 1] && +bible.slice(5, 8) >= 1;
        const validIssue = !!pub && /^[a-z]+$/i.test(pub) && !!issue && /^\d{6,8}$/.test(issue);
        if (!validBible && !validIssue) return whole;
        const params = new URLSearchParams(url.search);
        if (!params.get("wtlocale")) params.set("wtlocale", decodeURIComponent(localeOf(s)));
        if (!params.has("prefer")) params.set("prefer", "lang");
        if (!params.has("srcid")) params.set("srcid", "jwlshare");
        if (validBible && !params.has("pub") && s.bibleEdition.trim()) params.set("pub", s.bibleEdition.trim());
        const next = "https://www.jw.org/finder?" + params.toString() + url.hash;
        if (next === target) return whole;
        converted++;
        return `[${label}](${next})`;
    });
    const linked = linkAll(result, index, s);
    result = linked.text;
    let added = linked.count;
    const visibleLines = maskCodeBlocks(result).split("\n");
    result = result.split("\n").map((line, lineNo)=>{
        if (!visibleLines[lineNo].trim() && line.trim()) return line;
        const candidates = /(?:;\s*\d{1,3}:\d{1,3}(?:[-–]\d{1,3})?|,\s?\d{1,3}(?:[-–]\d{1,3})?)(?=\s|[,.;!?]|$)/g;
        for(;;){
            const m = candidates.exec(maskProtected(line));
            if (!m) break;
            const end = m.index + m[0].length;
            const before = line.slice(0, end);
            const inherited = findInheritedTail(before);
            const edit = inherited ? {
                start: inherited.start,
                end: inherited.end,
                insert: toMarkdown(inherited, s)
            } : findVerseTail(before);
            if (!edit) continue;
            line = line.slice(0, edit.start) + edit.insert + line.slice(edit.end);
            candidates.lastIndex = edit.start + edit.insert.length;
            added++;
        }
        return line;
    }).join("\n");
    return {
        text: result,
        converted,
        added
    };
}
function bookLabel(book, s, typed) {
    if (s.labelStyle === "asTyped") return typed;
    const aliases = BOOK_NAMES[s.labelLang][book - 1].split(",");
    return s.labelStyle === "short" ? aliases[1] ?? aliases[0] : aliases[0];
}
function buildLabel(r, s) {
    if (r.inherited) return r.text;
    const nums = r.rawNums ?? `${r.chapter}:${r.verse}${r.endVerse ? "–" + r.endVerse : ""}`;
    return `${bookLabel(r.book, s, r.bookText)} ${nums}`.trim();
}
function toMarkdown(r, s) {
    return `[${buildLabel(r, s)}](${buildUrl(r, s)})`;
}
const PUB_CODES = [
    "w",
    "wp",
    "g",
    "mwb",
    "km"
];
const PUB_RE = new RegExp(`(?<![\\p{L}\\p{N}])(${PUB_CODES.join("|")})(\\d{2})\\.(\\d{1,2})(?:\\.(\\d{1,2}))?(?![\\p{L}\\p{N}])(?!\\.\\d)`, "giu");
const PUB_CITE_RE = /(?<![\p{L}\p{N}])(wp|w)(\d{2}) (\d{1,2})\/(\d{1,2})(?![\p{L}\p{N}\/])/giu;
function dayMonth(a, b) {
    const isDay = (n)=>n === 1 || n === 15;
    const isMonth = (n)=>n >= 1 && n <= 12;
    if (isMonth(a) && isDay(b)) return {
        month: a,
        day: b
    };
    if (isDay(a) && isMonth(b)) return {
        month: b,
        day: a
    };
    return null;
}
function findPubRefs(text) {
    const t = maskProtected(text);
    const out = [];
    const yearOf = (yy)=>yy >= 50 ? 1900 + yy : 2000 + yy;
    PUB_RE.lastIndex = 0;
    let m;
    while(m = PUB_RE.exec(t)){
        const mo = +m[3];
        const day = m[4] ? +m[4] : 0;
        if (mo < 1 || mo > 12 || m[4] && (day < 1 || day > 31)) continue;
        out.push({
            start: m.index,
            end: m.index + m[0].length,
            text: text.slice(m.index, m.index + m[0].length),
            pub: m[1].toLowerCase(),
            issue: `${yearOf(+m[2])}${pad(mo, 2)}${day ? pad(day, 2) : ""}`,
            hasDay: !!day
        });
    }
    PUB_CITE_RE.lastIndex = 0;
    while(m = PUB_CITE_RE.exec(t)){
        const dm = dayMonth(+m[3], +m[4]);
        if (!dm) continue;
        out.push({
            start: m.index,
            end: m.index + m[0].length,
            text: text.slice(m.index, m.index + m[0].length),
            pub: m[1].toLowerCase(),
            issue: `${yearOf(+m[2])}${pad(dm.month, 2)}${pad(dm.day, 2)}`,
            hasDay: true
        });
    }
    return out.sort((x, y)=>x.start - y.start);
}
function pubCode(r) {
    const year = +r.issue.slice(0, 4);
    if (r.pub === "w" && r.hasDay && r.issue.slice(6) === "01" && year >= 2008 && year <= 2015) return "wp";
    return r.pub;
}
function pubUrl(r, s) {
    const loc = localeOf(s);
    const pub = pubCode(r);
    return `https://www.jw.org/finder?srcid=jwlshare&wtlocale=${loc}&prefer=lang&pub=${pub}&issue=${r.issue}`;
}
const pubToMarkdown = (r, s)=>`[${r.text}](${pubUrl(r, s)})`;
function linkAll(text, index, s) {
    const refs = findRefs(text, index);
    const pubs = findPubRefs(text).filter((p)=>!refs.some((r)=>p.start < r.end && r.start < p.end));
    const all = [
        ...refs.map((r)=>({
                start: r.start,
                end: r.end,
                md: toMarkdown(r, s)
            })),
        ...pubs.map((p)=>({
                start: p.start,
                end: p.end,
                md: pubToMarkdown(p, s)
            }))
    ].sort((x, y)=>x.start - y.start);
    let out = text;
    for(let i = all.length - 1; i >= 0; i--)out = out.slice(0, all[i].start) + all[i].md + out.slice(all[i].end);
    return {
        text: out,
        count: all.length
    };
}
function findInheritedTail(before) {
    const m = /\]\((?:jwlibrary:\/\/\/finder\?bible=|https:\/\/www\.jw\.org\/finder\?[^)\s]*?bible=)(\d{2})\d{6}(?:-\d{8})?[^)]*\)\s*;\s*(\d{1,3}):(\d{1,3})(?:[-–](\d{1,3}))?$/.exec(before);
    if (!m) return null;
    const book = +m[1];
    const chapter = +m[2];
    if (book < 1 || book > 66 || chapter < 1 || chapter > CHAPTERS[book - 1]) return null;
    const tail = /(\d{1,3}):(\d{1,3})(?:[-–](\d{1,3}))?$/.exec(before);
    const v1 = +m[3];
    const v2 = m[4] ? +m[4] : 0;
    return {
        start: tail.index,
        end: before.length,
        text: tail[0],
        book,
        chapter,
        verse: v1,
        endVerse: v2 > v1 ? v2 : undefined,
        inherited: true,
        bookText: ""
    };
}
function findVerseTail(before) {
    const m = /\[([^\]]*)\]\(((?:jwlibrary:\/\/\/finder\?bible=|https:\/\/www\.jw\.org\/finder\?[^)\s]*?bible=))(\d{2})(\d{3})(\d{3})(?:-\d{2}\d{3}(\d{3}))?([^)]*)\)(\s*,\s?)(\d{1,3})(?:([-–])(\d{1,3}))?$/.exec(before);
    if (!m) return null;
    const [, label, prefix, book, chapter, v1s, vEndS, suffix, sep, n1s, dash, n2s] = m;
    const v1 = +v1s;
    const last = vEndS ? +vEndS : v1;
    const n1 = +n1s;
    const n2 = n2s ? +n2s : 0;
    const typed = n1s + (n2s ? dash + n2s : "");
    const urlFor = (a, z)=>`${prefix}${book}${chapter}${pad(a, 3)}${z > a ? "-" + book + chapter + pad(z, 3) : ""}${suffix}`;
    const end = n2 > n1 ? n2 : n1;
    if (n1 === last + 1) {
        return {
            start: m.index,
            end: before.length,
            insert: `[${label}${sep.trimStart()}${typed}](${urlFor(v1, end)})`
        };
    }
    const at = before.length - typed.length;
    return {
        start: at,
        end: before.length,
        insert: `[${typed}](${urlFor(n1, end)})`
    };
}
function autoLinkEdits(line, delim, index, s) {
    if (!/\d/.test(line)) return [];
    const pub = findPubRefs(line).find((p)=>p.end === delim && !(line[delim] === "." && !p.hasDay) || p.end === delim - 1 && line[p.end] === ".");
    if (pub) return [
        {
            start: pub.start,
            end: pub.end,
            insert: pubToMarkdown(pub, s)
        }
    ];
    const refs = findRefs(line, index);
    let i = refs.findIndex((r)=>r.end === delim);
    if (i >= 0) {
        const out = [];
        for(;;){
            const r = refs[i];
            out.unshift({
                start: r.start,
                end: r.end,
                insert: toMarkdown(r, s)
            });
            if (!r.inherited || i === 0) break;
            i--;
        }
        return out;
    }
    const before = line.slice(0, delim);
    const tail = findInheritedTail(before);
    if (tail) return [
        {
            start: tail.start,
            end: tail.end,
            insert: toMarkdown(tail, s)
        }
    ];
    const verse = findVerseTail(before);
    return verse ? [
        verse
    ] : [];
}

exports.BookIndex = BookIndex;
exports.maskProtected = maskProtected;
exports.findRefs = findRefs;
exports.buildUrl = buildUrl;
exports.convertAppLinks = convertAppLinks;
exports.updateNoteLinks = updateNoteLinks;
exports.buildLabel = buildLabel;
exports.toMarkdown = toMarkdown;
exports.PUB_CODES = PUB_CODES;
exports.findPubRefs = findPubRefs;
exports.pubCode = pubCode;
exports.pubUrl = pubUrl;
exports.pubToMarkdown = pubToMarkdown;
exports.linkAll = linkAll;
exports.findInheritedTail = findInheritedTail;
exports.findVerseTail = findVerseTail;
exports.autoLinkEdits = autoLinkEdits;
},
"./settings": function(module, exports, load) {
const { App, PluginSettingTab, Setting } = load("obsidian");
const { JW_LOCALES, LANGUAGES, LangId } = load("./books");
const { LinkSettings } = load("./parser");
const DEFAULT_SETTINGS = {
    bibleEdition: "nwtsty",
    jwLocale: "ST",
    customLocale: "",
    labelStyle: "asTyped",
    labelLang: "et",
    recognizedLangs: [
        "et",
        "en",
        "ru",
        "fi",
        "de"
    ],
    priorityLang: "et",
    customAliases: "",
    autoLink: true
};
class JWSettingTab extends PluginSettingTab {
    plugin;
    constructor(app, plugin){
        super(app, plugin), this.plugin = plugin;
    }
    display() {
        const { containerEl } = this;
        containerEl.empty();
        const s = this.plugin.settings;
        const save = ()=>{
            void this.plugin.saveSettings();
        };
        new Setting(containerEl).setName("Update links in all notes").setDesc("Convert old JW Library links and add links to recognised Bible references and publications. Review the counts before updating.").addButton((b)=>b.setButtonText("Scan vault").onClick(()=>void this.plugin.updateVaultLinks()));
        new Setting(containerEl).setName("Link automatically while typing").setDesc("When you finish a reference (type a space, comma, full stop or press Enter after it), it becomes a link right away.").addToggle((t)=>t.setValue(s.autoLink).onChange((v)=>{
                s.autoLink = v;
                save();
            }));
        new Setting(containerEl).setName("JW Library").setHeading();
        new Setting(containerEl).setName("Open verses in this language").setDesc("The Bible language JW Library opens when you tap a link. Independent of the language you type the reference in.").addDropdown((d)=>{
            JW_LOCALES.forEach((l)=>d.addOption(l.code, `${l.label} (${l.code})`));
            d.addOption("custom", "Custom code…");
            d.setValue(s.jwLocale).onChange((v)=>{
                s.jwLocale = v;
                save();
                this.display();
            });
        });
        if (s.jwLocale === "custom") {
            new Setting(containerEl).setName("Custom language code").setDesc("The wtlocale value from a jw.org link in your language.").addText((t)=>t.setValue(s.customLocale).onChange((v)=>{
                    s.customLocale = v;
                    save();
                }));
        }
        new Setting(containerEl).setName("Bible edition code").setDesc("Links have the same form as the ones JW Library itself shares (https://www.jw.org/finder…). The pub value in Bible links: nwtsty is the study edition. Leave empty to let jw.org pick the default Bible of the language.").addText((t)=>t.setPlaceholder("nwtsty").setValue(s.bibleEdition).onChange((v)=>{
                s.bibleEdition = v.trim();
                save();
            }));
        new Setting(containerEl).setName("Link text").setHeading();
        new Setting(containerEl).setName("Link text style").addDropdown((d)=>d.addOption("asTyped", "As I typed it").addOption("full", "Full book name").addOption("short", "Short book name").setValue(s.labelStyle).onChange((v)=>{
                s.labelStyle = v;
                save();
            }));
        new Setting(containerEl).setName("Book name language").setDesc("Used when the style above is full or short.").addDropdown((d)=>{
            LANGUAGES.forEach((l)=>d.addOption(l.id, l.label));
            d.setValue(s.labelLang).onChange((v)=>{
                s.labelLang = v;
                save();
            });
        });
        new Setting(containerEl).setName("Recognition").setHeading();
        LANGUAGES.forEach((l)=>new Setting(containerEl).setName(`Recognise ${l.label}`).addToggle((t)=>t.setValue(s.recognizedLangs.includes(l.id)).onChange((v)=>{
                    s.recognizedLangs = s.recognizedLangs.filter((x)=>x !== l.id);
                    if (v) s.recognizedLangs.push(l.id);
                    save();
                    this.plugin.rebuildIndex();
                })));
        new Setting(containerEl).setName("Priority language").setDesc("Wins when an abbreviation exists in several languages (for example Jn = Joona in Estonian, John in English).").addDropdown((d)=>{
            LANGUAGES.forEach((l)=>d.addOption(l.id, l.label));
            d.setValue(s.priorityLang).onChange((v)=>{
                s.priorityLang = v;
                save();
                this.plugin.rebuildIndex();
            });
        });
        new Setting(containerEl).setName("Custom abbreviations").setDesc("One per line, as abbreviation=book number (1-66). Example: Jn=43").addTextArea((t)=>t.setValue(s.customAliases).onChange((v)=>{
                s.customAliases = v;
                save();
                this.plugin.rebuildIndex();
            }));
    }
}

exports.DEFAULT_SETTINGS = DEFAULT_SETTINGS;
exports.JWSettingTab = JWSettingTab;
},
"./main": function(module, exports, load) {
const { Editor, Modal, Notice, Plugin, App, Setting, TFile } = load("obsidian");
const { EditorView } = load("@codemirror/view");
const { BookIndex, LinkSettings, autoLinkEdits, convertAppLinks, findRefs, linkAll, toMarkdown, updateNoteLinks } = load("./parser");
const { DEFAULT_SETTINGS, JWSettingTab } = load("./settings");
class JWBibleLinker extends Plugin {
    settings = {
        ...DEFAULT_SETTINGS
    };
    index;
    busy = false;
    updatingVault = false;
    async onload() {
        await this.loadSettings();
        this.rebuildIndex();
        this.addSettingTab(new JWSettingTab(this.app, this));
        this.addCommand({
            id: "link-references",
            name: "Link Bible references (selection, or whole note if nothing is selected)",
            editorCallback: (editor)=>this.linkEditor(editor)
        });
        this.addCommand({
            id: "convert-old-links",
            name: "Convert old jwlibrary:// links to web links (selection, or whole note if nothing is selected)",
            editorCallback: (editor)=>this.convertOldLinks(editor)
        });
        this.addCommand({
            id: "convert-old-links-vault",
            name: "Convert old jwlibrary:// links in ALL notes",
            callback: ()=>void this.convertVault()
        });
        this.addCommand({
            id: "update-all-jw-links",
            name: "Update JW links and link missing references in all notes",
            callback: ()=>void this.updateVaultLinks()
        });
        this.addCommand({
            id: "insert-reference",
            name: "Insert Bible reference link…",
            editorCallback: (editor)=>{
                new RefModal(this.app, (text)=>{
                    const refs = findRefs(text, this.index);
                    if (!refs.length) {
                        new Notice("No Bible reference recognised. Example: Joh 3:16");
                        return;
                    }
                    editor.replaceSelection(refs.map((r)=>toMarkdown(r, this.settings)).join("; "));
                }).open();
            }
        });
        this.registerEditorExtension(this.autoLinkExtension());
        this.registerEvent(this.app.workspace.on("editor-menu", (menu, editor)=>{
            menu.addItem((item)=>item.setTitle("Link Bible references").setIcon("book-open").onClick(()=>this.linkEditor(editor)));
            menu.addItem((item)=>item.setTitle("Convert old jwlibrary:// links").setIcon("refresh-cw").onClick(()=>this.convertOldLinks(editor)));
        }));
    }
    async updateVaultLinks() {
        if (this.updatingVault) return;
        this.updatingVault = true;
        const hits = [];
        let converted = 0;
        let added = 0;
        try {
            new Notice("Scanning notes…");
            for (const file of this.app.vault.getMarkdownFiles()){
                const original = await this.app.vault.cachedRead(file);
                const result = updateNoteLinks(original, this.index, this.settings);
                if (result.text !== original) {
                    hits.push(file);
                    converted += result.converted;
                    added += result.added;
                }
            }
            if (!hits.length) {
                new Notice("No JW links or unlinked references need updating.");
                this.updatingVault = false;
                return;
            }
            new ConfirmModal(this.app, `Found ${converted} links to update and ${added} references to link in ${hits.length} notes. This changes your notes. Make a backup before continuing.`, "Update notes", async ()=>{
                this.updatingVault = true;
                let updated = 0;
                let failed = 0;
                try {
                    for (const file of hits){
                        try {
                            await this.app.vault.process(file, (original)=>{
                                const result = updateNoteLinks(original, this.index, this.settings);
                                if (result.text !== original) updated++;
                                return result.text;
                            });
                        } catch (error) {
                            failed++;
                            console.error("JW Bible Linker: could not update note", file.path, error);
                        }
                    }
                    new Notice(`Updated ${updated} notes. Failed: ${failed}.`, 8000);
                } finally{
                    this.updatingVault = false;
                }
            }, ()=>{
                this.updatingVault = false;
            }).open();
        } catch (error) {
            this.updatingVault = false;
            console.error("JW Bible Linker: scan failed", error);
            new Notice("Could not scan notes. No notes were changed.");
        }
    }
    autoLinkExtension() {
        return EditorView.updateListener.of((u)=>{
            if (!this.settings.autoLink || !u.docChanged || this.busy) return;
            if (!u.transactions.some((tr)=>tr.isUserEvent("input"))) return;
            const view = u.view;
            window.setTimeout(()=>this.autoLink(view), 0);
        });
    }
    autoLink(view) {
        if (!this.settings.autoLink || this.busy || view.composing) return;
        const doc = view.state.doc;
        const sel = view.state.selection.main;
        if (view.state.selection.ranges.length !== 1 || !sel.empty) return;
        let line = doc.lineAt(sel.head);
        let delim;
        if (sel.head === line.from) {
            if (line.number === 1) return;
            line = doc.line(line.number - 1);
            delim = line.length;
        } else {
            const c = doc.sliceString(sel.head - 1, sel.head);
            if (!/[\s,.;!?)\]"'”’»…]/.test(c)) return;
            delim = sel.head - 1 - line.from;
        }
        const text = line.text;
        if (this.inProtectedBlock((i)=>doc.line(i).text, line.number)) return;
        const edits = autoLinkEdits(text, delim, this.index, this.settings);
        if (!edits.length) return;
        this.busy = true;
        try {
            view.dispatch({
                changes: edits.map((e)=>({
                        from: line.from + e.start,
                        to: line.from + e.end,
                        insert: e.insert
                    })),
                userEvent: "jwlinker.auto"
            });
        } finally{
            this.busy = false;
        }
    }
    inProtectedBlock(getLine, lineNo) {
        let frontmatter = getLine(1) === "---";
        let fence = false;
        for(let n = 1; n < lineNo; n++){
            const l = getLine(n);
            if (frontmatter) {
                if (n > 1 && l === "---") frontmatter = false;
                continue;
            }
            if (/^\s*(```|~~~)/.test(l)) fence = !fence;
        }
        return frontmatter || fence;
    }
    linkEditor(editor) {
        const hasSel = editor.somethingSelected();
        const original = hasSel ? editor.getSelection() : editor.getValue();
        const { text, count } = linkAll(original, this.index, this.settings);
        if (!count) {
            new Notice("No Bible references found.");
            return;
        }
        if (hasSel) editor.replaceSelection(text);
        else {
            const last = editor.lastLine();
            editor.transaction({
                changes: [
                    {
                        from: {
                            line: 0,
                            ch: 0
                        },
                        to: {
                            line: last,
                            ch: editor.getLine(last).length
                        },
                        text
                    }
                ]
            });
        }
        new Notice(`Linked ${count} Bible reference${count === 1 ? "" : "s"}.`);
    }
    convertOldLinks(editor) {
        const hasSel = editor.somethingSelected();
        const original = hasSel ? editor.getSelection() : editor.getValue();
        const { text, count } = convertAppLinks(original, this.settings);
        if (!count) {
            new Notice("No old jwlibrary:// links found.");
            return;
        }
        if (hasSel) editor.replaceSelection(text);
        else {
            const last = editor.lastLine();
            editor.transaction({
                changes: [
                    {
                        from: {
                            line: 0,
                            ch: 0
                        },
                        to: {
                            line: last,
                            ch: editor.getLine(last).length
                        },
                        text
                    }
                ]
            });
        }
        new Notice(`Converted ${count} link${count === 1 ? "" : "s"}.`);
    }
    async convertVault() {
        new Notice("Scanning notes…");
        const hits = [];
        let links = 0;
        for (const f of this.app.vault.getMarkdownFiles()){
            const text = await this.app.vault.cachedRead(f);
            if (!text.includes("jwlibrary:///finder")) continue;
            const { count } = convertAppLinks(text, this.settings);
            if (count) {
                hits.push(f);
                links += count;
            }
        }
        if (!hits.length) {
            new Notice("No old jwlibrary:// links found in any note.");
            return;
        }
        const plural = (n, w)=>`${n} ${w}${n === 1 ? "" : "s"}`;
        new ConfirmModal(this.app, `Found ${plural(links, "old link")} in ${plural(hits.length, "note")}. They will be rewritten as https://www.jw.org links; the visible text and each link's language stay as they are. Make a backup of your vault first if you are unsure.`, "Convert", async ()=>{
            let done = 0;
            for (const f of hits){
                await this.app.vault.process(f, (data)=>{
                    const r = convertAppLinks(data, this.settings);
                    done += r.count;
                    return r.text;
                });
            }
            new Notice(`Converted ${plural(done, "link")} in ${plural(hits.length, "note")}.`);
        }).open();
    }
    rebuildIndex() {
        const s = this.settings;
        const langs = s.recognizedLangs.length ? s.recognizedLangs : [
            s.priorityLang
        ];
        this.index = new BookIndex(langs, s.priorityLang, s.customAliases);
    }
    async loadSettings() {
        const data = await this.loadData();
        this.settings = Object.assign({}, DEFAULT_SETTINGS, data ?? {});
    }
    async saveSettings() {
        await this.saveData(this.settings);
    }
}
class ConfirmModal extends Modal {
    message;
    button;
    onConfirm;
    onCancel;
    confirmed = false;
    constructor(app, message, button, onConfirm, onCancel){
        super(app), this.message = message, this.button = button, this.onConfirm = onConfirm, this.onCancel = onCancel;
    }
    onOpen() {
        this.titleEl.setText("JW Bible Linker");
        this.contentEl.createEl("p", {
            text: this.message
        });
        new Setting(this.contentEl).addButton((b)=>b.setButtonText("Cancel").onClick(()=>this.close())).addButton((b)=>b.setButtonText(this.button).setCta().onClick(()=>{
                this.confirmed = true;
                this.close();
                void this.onConfirm();
            }));
    }
    onClose() {
        this.contentEl.empty();
        if (!this.confirmed) this.onCancel?.();
    }
}
class RefModal extends Modal {
    onSubmit;
    value = "";
    constructor(app, onSubmit){
        super(app), this.onSubmit = onSubmit;
    }
    onOpen() {
        this.titleEl.setText("Insert Bible reference");
        const go = ()=>{
            this.close();
            this.onSubmit(this.value);
        };
        new Setting(this.contentEl).setName("Reference").addText((t)=>{
            t.setPlaceholder("Joh 3:16; Ps 23:1–4").onChange((v)=>this.value = v);
            t.inputEl.addEventListener("keydown", (e)=>{
                if (e.key === "Enter") go();
            });
            window.setTimeout(()=>t.inputEl.focus(), 0);
        });
        new Setting(this.contentEl).addButton((b)=>b.setButtonText("Insert").setCta().onClick(go));
    }
    onClose() {
        this.contentEl.empty();
    }
}


exports.default = JWBibleLinker;
}
};
const cache = {};
function load(name) {
  if (!name.startsWith('./')) return require(name);
  if (!cache[name]) { const m = { exports: {} }; cache[name] = m; modules[name](m, m.exports, load); }
  return cache[name].exports;
}
module.exports = { default: load('./main').default };
