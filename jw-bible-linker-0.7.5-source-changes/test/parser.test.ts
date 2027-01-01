import { BookIndex, linkAll, findInheritedTail, findVerseTail, convertAppLinks, updateNoteLinks } from "../src/parser";
import type { LinkSettings } from "../src/parser";

const base: LinkSettings = {
	bibleEdition: "nwtsty", jwLocale: "ST", customLocale: "", labelStyle: "asTyped", labelLang: "et",
	recognizedLangs: ["et", "en", "ru", "fi", "de"], priorityLang: "et", customAliases: "", autoLink: true,
};
const idx = new BookIndex(base.recognizedLangs, "et", "");
let fail = 0;
const eq = (name: string, got: string, want: string) => {
	if (got !== want) { fail++; console.log("FAIL", name, "\n got ", got, "\n want", want); } else console.log("ok  ", name);
};
const run = (t: string, s: Partial<LinkSettings> = {}) => linkAll(t, idx, { ...base, ...s }).text;
// the link shape JW Library itself shares
const W = (code: string, loc = "ST", pub = "nwtsty") =>
	`https://www.jw.org/finder?${pub ? `pub=${pub}&` : ""}bible=${code}&prefer=lang&wtlocale=${loc}&srcid=jwlshare`;

eq("estonian", run("Vt Joh 3:16."), `Vt [Joh 3:16](${W("43003016")}).`);
eq("english range", run("Read Matthew 24:14-15 now", { jwLocale: "E" }), `Read [Matthew 24:14–15](${W("40024014-40024015", "E")}) now`);
eq("multiword", run("Apostlite teod 2:1"), `[Apostlite teod 2:1](${W("44002001")})`);
eq("numbered", run("1. Moosese 1:1"), `[1. Moosese 1:1](${W("01001001")})`);
eq("russian", run("Иоанна 3:16"), `[Иоанна 3:16](${W("43003016")})`);
eq("german", run("Röm 8:28"), `[Röm 8:28](${W("45008028")})`);
eq("inherit ;", run("Joh 3:16; 5:24"), `[Joh 3:16](${W("43003016")}); [5:24](${W("43005024")})`);
eq("full label en", run("Mt 6:33", { labelStyle: "full", labelLang: "en" }), `[Matthew 6:33](${W("40006033")})`);
eq("link, other language", run("Ps 23:1", { jwLocale: "E" }), `[Ps 23:1](https://www.jw.org/finder?pub=nwtsty&bible=19023001&prefer=lang&wtlocale=E&srcid=jwlshare)`);
eq("link, shape JW Library shares", run("Ülemlaul 3:3"), "[Ülemlaul 3:3](https://www.jw.org/finder?pub=nwtsty&bible=22003003&prefer=lang&wtlocale=ST&srcid=jwlshare)");
eq("link, no edition", run("Ps 23:1", { bibleEdition: "" }), "[Ps 23:1](https://www.jw.org/finder?bible=19023001&prefer=lang&wtlocale=ST&srcid=jwlshare)");
eq("magazine link", run("w24.01"), "[w24.01](https://www.jw.org/finder?srcid=jwlshare&wtlocale=ST&prefer=lang&pub=w&issue=202401)");
eq("skip existing link", run("[Joh 3:16](https://x.y) and `Joh 3:16`"), "[Joh 3:16](https://x.y) and `Joh 3:16`");
eq("no false positive", run("Kell 10:30 algab"), "Kell 10:30 algab");
eq("custom locale", run("Joh 1:1", { jwLocale: "custom", customLocale: "FI" }), `[Joh 1:1](${W("43001001", "FI")})`);
eq("bad chapter rejected", run("Mar 99:1"), "Mar 99:1");

// continuations after a link that is already there: old links (jwlibrary://) and new ones are both recognised
const tail = findInheritedTail("Vt [Joh 3:16](jwlibrary:///finder?bible=43003016&wtlocale=ST); 5:24");
eq("tail book (old link)", String(tail?.book), "43");
eq("tail text", tail?.text ?? "", "5:24");
eq("tail web, older shape", String(findInheritedTail("[Ps 23:1](https://www.jw.org/finder?srcid=jwlshare&wtlocale=E&prefer=lang&bible=19023001); 24:1")?.book), "19");
eq("tail web, new shape", String(findInheritedTail(`[Ülemlaul 3:3](${W("22003003")}); 4:1`)?.book), "22");
eq("tail none", String(findInheritedTail("Joh 3:16; 5:24")), "null");
eq("verse tail, new shape", findVerseTail(`[Joh 1:1](${W("43001001")}),2`)?.insert ?? "", `[Joh 1:1,2](${W("43001001-43001002")})`);
eq("verse tail, old link", findVerseTail("[Joh 1:1](jwlibrary:///finder?bible=43001001&wtlocale=ST),2")?.insert ?? "", "[Joh 1:1,2](jwlibrary:///finder?bible=43001001-43001002&wtlocale=ST)");

// converting old jwlibrary:// links
eq(
	"convert old bible link",
	convertAppLinks("Vt [Joh 3:16](jwlibrary:///finder?bible=43003016&wtlocale=ST) ja [Mt 24:14–15](jwlibrary:///finder?bible=40024014-40024015&wtlocale=E).", base).text,
	`Vt [Joh 3:16](${W("43003016")}) ja [Mt 24:14–15](${W("40024014-40024015", "E")}).`
);
eq(
	"convert old magazine link",
	convertAppLinks("[w24.01](jwlibrary:///finder?wtlocale=ST&pub=w&issue=202401)", base).text,
	"[w24.01](https://www.jw.org/finder?srcid=jwlshare&wtlocale=ST&prefer=lang&pub=w&issue=202401)"
);
const once = convertAppLinks("[a](jwlibrary:///finder?bible=43003016&wtlocale=ST)", base).text;
eq("convert twice is harmless", String(convertAppLinks(once, base).count) + "|" + convertAppLinks(once, base).text, "0|" + once);
eq("convert counts", String(convertAppLinks("[a](jwlibrary:///finder?bible=43003016&wtlocale=ST) [b](https://x.y)", base).count), "1");
eq("convert leaves unknown", convertAppLinks("[a](jwlibrary:///finder?docid=123&wtlocale=ST)", base).text, "[a](jwlibrary:///finder?docid=123&wtlocale=ST)");

eq("brackets", run("(Gen 1:1)"), `([Gen 1:1](${W("01001001")}))`);
eq("brackets et", run("(luuka 1:1)"), `([luuka 1:1](${W("42001001")}))`);
eq("dash before", run("-Gen 1:1"), `-[Gen 1:1](${W("01001001")})`);
eq("hash", run("#Gen 1:1"), `[Gen 1:1](${W("01001001")})`);
eq("no space after dot", run("Vt.Joh 3:16"), `Vt.[Joh 3:16](${W("43003016")})`);
eq("quotes", run("“Joh 3:16”"), `“[Joh 3:16](${W("43003016")})”`);
eq("bracket range", run("[Mt 24:14-15]"), `[[Mt 24:14–15](${W("40024014-40024015")})]`);
eq("digits glued", run("12345:6 Joh"), "12345:6 Joh");
const migrationInput = "[Joh 3:16](jwlibrary:///finder?bible=43003016&wtlocale=ST)\nJoh 1:1\n" +
  `[Joh 3:16](${W("43003016")}); 5:24\n\x60\x60\x60\nJoh 3:16\n\x60\x60\x60`;
const migration = updateNoteLinks(migrationInput, idx, base);
eq("migration old link", String(migration.converted), "1");
eq("migration missing reference", String(migration.text.includes(`[Joh 1:1](${W("43001001")})`)), "true");
eq("migration continuation book", String(migration.text.includes(`[5:24](${W("43005024")})`)), "true");
eq("migration preserves code", String(migration.text.includes("\x60\x60\x60\nJoh 3:16\n\x60\x60\x60")), "true");
eq("migration repeat", updateNoteLinks(migration.text, idx, base).text, migration.text);

console.log(fail ? `${fail} FAILED` : "ALL PASSED");
process.exit(fail ? 1 : 0);
