import { Editor, Modal, Notice, Plugin, App, Setting, TFile } from "obsidian";
import { EditorView } from "@codemirror/view";
import { BookIndex, LinkSettings, autoLinkEdits, convertAppLinks, findRefs, linkAll, toMarkdown, updateNoteLinks } from "./parser";
import { DEFAULT_SETTINGS, JWSettingTab } from "./settings";

export default class JWBibleLinker extends Plugin {
	settings: LinkSettings = { ...DEFAULT_SETTINGS };
	index!: BookIndex;
	private busy = false;
	private updatingVault = false;

	async onload() {
		await this.loadSettings();
		this.rebuildIndex();
		this.addSettingTab(new JWSettingTab(this.app, this));

		this.addCommand({
			id: "link-references",
			name: "Link Bible references (selection, or whole note if nothing is selected)",
			editorCallback: (editor) => this.linkEditor(editor),
		});

		this.addCommand({
			id: "convert-old-links",
			name: "Convert old jwlibrary:// links to web links (selection, or whole note if nothing is selected)",
			editorCallback: (editor) => this.convertOldLinks(editor),
		});

		this.addCommand({
			id: "convert-old-links-vault",
			name: "Convert old jwlibrary:// links in ALL notes",
			callback: () => void this.convertVault(),
		});

		this.addCommand({
			id: "update-all-jw-links",
			name: "Update JW links and link missing references in all notes",
			callback: () => void this.updateVaultLinks(),
		});

		this.addCommand({
			id: "insert-reference",
			name: "Insert Bible reference link…",
			editorCallback: (editor) => {
				new RefModal(this.app, (text) => {
					const refs = findRefs(text, this.index);
					if (!refs.length) {
						new Notice("No Bible reference recognised. Example: Joh 3:16");
						return;
					}
					editor.replaceSelection(refs.map((r) => toMarkdown(r, this.settings)).join("; "));
				}).open();
			},
		});

		// A CodeMirror extension (not the workspace "editor-change" event) so that it also works
		// in editors that are not a normal note view, e.g. text cards in Canvas.
		this.registerEditorExtension(this.autoLinkExtension());

		this.registerEvent(
			this.app.workspace.on("editor-menu", (menu, editor) => {
				menu.addItem((item) =>
					item
						.setTitle("Link Bible references")
						.setIcon("book-open")
						.onClick(() => this.linkEditor(editor))
				);
				menu.addItem((item) =>
					item
						.setTitle("Convert old jwlibrary:// links")
						.setIcon("refresh-cw")
						.onClick(() => this.convertOldLinks(editor))
				);
			})
		);
	}

	/** Preview changes across Markdown notes before writing them. */
	async updateVaultLinks() {
		if (this.updatingVault) return;
		this.updatingVault = true;
		const hits: TFile[] = [];
		let converted = 0;
		let added = 0;
		try {
			new Notice("Scanning notes…");
			for (const file of this.app.vault.getMarkdownFiles()) {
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
			new ConfirmModal(
				this.app,
				`Found ${converted} links to update and ${added} references to link in ${hits.length} notes. This changes your notes. Make a backup before continuing.`,
				"Update notes",
				async () => {
					this.updatingVault = true;
					let updated = 0;
					let failed = 0;
					try {
						for (const file of hits) {
							try {
								await this.app.vault.process(file, (original) => {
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
					} finally {
						this.updatingVault = false;
					}
				},
				() => { this.updatingVault = false; }
			).open();
		} catch (error) {
			this.updatingVault = false;
			console.error("JW Bible Linker: scan failed", error);
			new Notice("Could not scan notes. No notes were changed.");
		}
	}

	/** Watches every CodeMirror editor (notes, Canvas cards, embeds) for typed input. */
	private autoLinkExtension() {
		return EditorView.updateListener.of((u) => {
			if (!this.settings.autoLink || !u.docChanged || this.busy) return;
			if (!u.transactions.some((tr) => tr.isUserEvent("input"))) return; // typing, paste, Enter - not undo/redo or our own change
			const view = u.view;
			// dispatching inside an update listener is not allowed, so do it right after
			window.setTimeout(() => this.autoLink(view), 0);
		});
	}

	/** Links a reference that was just finished by a delimiter (space, comma, full stop, Enter ...). */
	autoLink(view: EditorView) {
		if (!this.settings.autoLink || this.busy || view.composing) return;
		const doc = view.state.doc;
		const sel = view.state.selection.main;
		if (view.state.selection.ranges.length !== 1 || !sel.empty) return;
		let line = doc.lineAt(sel.head);
		let delim: number; // offset of the delimiter inside the line
		if (sel.head === line.from) {
			if (line.number === 1) return;
			line = doc.line(line.number - 1); // Enter pressed: check the line that was just finished
			delim = line.length;
		} else {
			const c = doc.sliceString(sel.head - 1, sel.head);
			if (!/[\s,.;!?)\]"'”’»…]/.test(c)) return;
			delim = sel.head - 1 - line.from;
		}
		const text = line.text;
		if (this.inProtectedBlock((i) => doc.line(i).text, line.number)) return;

		const edits = autoLinkEdits(text, delim, this.index, this.settings);
		if (!edits.length) return;
		this.busy = true;
		try {
			view.dispatch({
				changes: edits.map((e) => ({ from: line.from + e.start, to: line.from + e.end, insert: e.insert })),
				userEvent: "jwlinker.auto",
			});
		} finally {
			this.busy = false;
		}
	}

	/** True inside frontmatter or a fenced code block. `getLine` takes a 1-based line number. */
	private inProtectedBlock(getLine: (n: number) => string, lineNo: number): boolean {
		let frontmatter = getLine(1) === "---";
		let fence = false;
		for (let n = 1; n < lineNo; n++) {
			const l = getLine(n);
			if (frontmatter) {
				if (n > 1 && l === "---") frontmatter = false;
				continue;
			}
			if (/^\s*(```|~~~)/.test(l)) fence = !fence;
		}
		return frontmatter || fence;
	}

	linkEditor(editor: Editor) {
		const hasSel = editor.somethingSelected();
		const original = hasSel ? editor.getSelection() : editor.getValue();
		const { text, count } = linkAll(original, this.index, this.settings);
		if (!count) {
			new Notice("No Bible references found.");
			return;
		}
		if (hasSel) editor.replaceSelection(text);
		else {
			// keep cursor/scroll: replace whole doc as a single change
			const last = editor.lastLine();
			editor.transaction({
				changes: [{ from: { line: 0, ch: 0 }, to: { line: last, ch: editor.getLine(last).length }, text }],
			});
		}
		new Notice(`Linked ${count} Bible reference${count === 1 ? "" : "s"}.`);
	}

	convertOldLinks(editor: Editor) {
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
				changes: [{ from: { line: 0, ch: 0 }, to: { line: last, ch: editor.getLine(last).length }, text }],
			});
		}
		new Notice(`Converted ${count} link${count === 1 ? "" : "s"}.`);
	}

	/** Scans every note, asks once, then rewrites the old links in all notes that have them. */
	async convertVault() {
		new Notice("Scanning notes…");
		const hits: TFile[] = [];
		let links = 0;
		for (const f of this.app.vault.getMarkdownFiles()) {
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
		const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
		new ConfirmModal(
			this.app,
			`Found ${plural(links, "old link")} in ${plural(hits.length, "note")}. They will be rewritten as https://www.jw.org links; the visible text and each link's language stay as they are. Make a backup of your vault first if you are unsure.`,
			"Convert",
			async () => {
				let done = 0;
				for (const f of hits) {
					await this.app.vault.process(f, (data) => {
						const r = convertAppLinks(data, this.settings);
						done += r.count;
						return r.text;
					});
				}
				new Notice(`Converted ${plural(done, "link")} in ${plural(hits.length, "note")}.`);
			}
		).open();
	}

	rebuildIndex() {
		const s = this.settings;
		const langs = s.recognizedLangs.length ? s.recognizedLangs : [s.priorityLang];
		this.index = new BookIndex(langs, s.priorityLang, s.customAliases);
	}

	async loadSettings() {
		const data = (await this.loadData()) as Partial<LinkSettings> | null;
		this.settings = Object.assign({}, DEFAULT_SETTINGS, data ?? {});
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}

class ConfirmModal extends Modal {
	private confirmed = false;
	constructor(app: App, private message: string, private button: string, private onConfirm: () => void | Promise<void>, private onCancel?: () => void) {
		super(app);
	}
	onOpen() {
		this.titleEl.setText("JW Bible Linker");
		this.contentEl.createEl("p", { text: this.message });
		new Setting(this.contentEl)
			.addButton((b) => b.setButtonText("Cancel").onClick(() => this.close()))
			.addButton((b) =>
				b
					.setButtonText(this.button)
					.setCta()
					.onClick(() => {
						this.confirmed = true;
						this.close();
						void this.onConfirm();
					})
			);
	}
	onClose() {
		this.contentEl.empty();
		if (!this.confirmed) this.onCancel?.();
	}
}

class RefModal extends Modal {
	private value = "";
	constructor(app: App, private onSubmit: (text: string) => void) {
		super(app);
	}
	onOpen() {
		this.titleEl.setText("Insert Bible reference");
		const go = () => {
			this.close();
			this.onSubmit(this.value);
		};
		new Setting(this.contentEl).setName("Reference").addText((t) => {
			t.setPlaceholder("Joh 3:16; Ps 23:1–4").onChange((v) => (this.value = v));
			t.inputEl.addEventListener("keydown", (e) => {
				if (e.key === "Enter") go();
			});
			window.setTimeout(() => t.inputEl.focus(), 0);
		});
		new Setting(this.contentEl).addButton((b) => b.setButtonText("Insert").setCta().onClick(go));
	}
	onClose() {
		this.contentEl.empty();
	}
}
