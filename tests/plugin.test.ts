import { describe, expect, it, vi } from 'vitest';
import { App, WorkspaceLeaf } from 'obsidian-test-mocks/obsidian';
import AsciidocFilesPlugin from '../src/main';
import { LinksView } from '../src/links-view';
import { AsciidocView } from '../src/view';
import { isPro, onProChange } from '../src/pro';
import { DEFAULT_SETTINGS, normalizeSettings } from '../src/settings';
import manifest from '../manifest.json';

function makePlugin() {
	const app = App.createConfigured__({ files: { 'docs/guide.adoc': '= Guide\n\ninclude::part.adoc[]\n', 'docs/part.adoc': '== Part\n' } });
	return new AsciidocFilesPlugin(app as never, manifest as never);
}

describe('AsciidocFilesPlugin', () => {
	it('loads default settings from an empty data.json', async () => {
		const plugin = makePlugin();
		await plugin.loadSettings();
		expect(plugin.settings).toEqual(DEFAULT_SETTINGS);
	});

	it('repairs bad saved settings and clamps numbers', () => {
		expect(normalizeSettings({ mode: 'raw' as never, delay: 5, depth: 40, includes: 'yes' as never })).toEqual({ ...DEFAULT_SETTINGS, delay: 100, depth: 8 });
		expect(normalizeSettings(null)).toEqual(DEFAULT_SETTINGS);
		expect(normalizeSettings({ mode: 'split', delay: 1234.4 })).toEqual({ ...DEFAULT_SETTINGS, mode: 'split', delay: 1234 });
	});

	it('without Pro the facade is off and includes become notes, with no vault read', async () => {
		const plugin = makePlugin();
		await plugin.loadSettings();
		expect(isPro()).toBe(false);
		expect(plugin.isPro()).toBe(false);
		expect(onProChange(() => undefined)).toBeTypeOf('function');
		const r = await plugin.expand('= Guide\n\ninclude::part.adoc[]\n', 'docs/guide.adoc');
		expect(r.includes.map((i) => i.status)).toEqual(['off']);
		expect(r.text).toContain('includes are resolved with Pro');
		expect(r.text).not.toContain('== Part');
	});

	it('clears state cleanly on onunload', () => {
		const plugin = makePlugin();
		plugin.onunload();
		expect(plugin.pro).toBeNull();
		expect(plugin.isPro()).toBe(false);
	});

	it('updates toolbar aria-pressed states and annotates missing images and overflow warnings', async () => {
		const plugin = makePlugin();
		await plugin.loadSettings();
		const leaf = WorkspaceLeaf.create2__(plugin.app as never);
		const view = new AsciidocView(leaf as never, plugin);
		await view.onOpen();
		view.setMode('split');
		const splitBtn = (view as unknown as { splitAction: HTMLElement | null }).splitAction;
		expect(splitBtn?.getAttribute('aria-label')).toBe('Close split view');
		expect(splitBtn?.getAttribute('aria-pressed')).toBe('true');

		const frag = document.createDocumentFragment();
		const img = document.createElement('img');
		img.setAttribute('src', 'missing/diagram.png');
		frag.append(img);
		(view as unknown as { fixImages(f: DocumentFragment, p: string): void }).fixImages(frag, 'docs/guide.adoc');
		expect(img.classList.contains('adoc-missing-image')).toBe(true);
		expect(img.getAttribute('title')).toBe('Missing image: missing/diagram.png');
		expect(img.getAttribute('alt')).toBe('Missing image: missing/diagram.png');

		const warnings = Array.from({ length: 53 }, (_, i) => `warn ${i + 1}`);
		(view as unknown as { showWarnings(w: string[]): void }).showWarnings(warnings);
		const warningsBox = view.previewEl.querySelector('.adoc-warnings');
		expect(warningsBox?.getAttribute('role')).toBe('status');
		expect(warningsBox?.getAttribute('aria-live')).toBe('polite');
		const items = view.previewEl.querySelectorAll('.adoc-warnings li');
		expect(items).toHaveLength(51);
		expect(items[50]?.textContent).toBe('3 more warnings not shown.');
		await view.onClose();
	});

	it('updates source and preview region aria-hidden states per mode and ignores empty anchors', async () => {
		const plugin = makePlugin();
		await plugin.loadSettings();
		const leaf = WorkspaceLeaf.create2__(plugin.app as never);
		const view = new AsciidocView(leaf as never, plugin);
		await view.onOpen();

		expect(view.sourceEl.getAttribute('role')).toBe('region');
		expect(view.sourceEl.getAttribute('aria-label')).toBe('AsciiDoc source');
		expect(view.previewEl.getAttribute('role')).toBe('region');
		expect(view.previewEl.getAttribute('aria-label')).toBe('AsciiDoc preview');

		view.setMode('preview');
		expect(view.sourceEl.getAttribute('aria-hidden')).toBe('true');
		expect(view.previewEl.getAttribute('aria-hidden')).toBe('false');

		view.setMode('source');
		expect(view.sourceEl.getAttribute('aria-hidden')).toBe('false');
		expect(view.previewEl.getAttribute('aria-hidden')).toBe('true');

		view.setMode('split');
		expect(view.sourceEl.getAttribute('aria-hidden')).toBe('false');
		expect(view.previewEl.getAttribute('aria-hidden')).toBe('false');

		expect(() => view.scrollToId('')).not.toThrow();
		await view.onClose();
	});

	it('renders accessible live status in LinksView and clears DOM cleanly on close', async () => {
		const plugin = makePlugin();
		await plugin.loadSettings();
		const leaf = WorkspaceLeaf.create2__(plugin.app as never);
		const linksView = new LinksView(leaf as never, plugin);
		await linksView.onOpen();

		const locked = linksView.contentEl.querySelector('.adoc-links-locked');
		expect(locked?.getAttribute('role')).toBe('status');
		expect(locked?.getAttribute('aria-live')).toBe('polite');

		await linksView.onClose();
		expect(linksView.contentEl.childElementCount).toBe(0);
	});

	it('copies the document outline as AsciiDoc cross references to the clipboard', async () => {
		const plugin = makePlugin();
		await plugin.loadSettings();
		const writeText = vi.fn().mockResolvedValue(undefined);
		Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });

		const emptyView = { data: '= Title Only\n\nNo sections.', expanded: '' } as unknown as AsciidocView;
		expect(await plugin.copyToc(emptyView)).toBe(0);
		expect(writeText).not.toHaveBeenCalled();

		const view = { data: '= Guide\n\n== Install\n=== Linux\n', expanded: '' } as unknown as AsciidocView;
		expect(await plugin.copyToc(view)).toBe(2);
		expect(writeText).toHaveBeenCalledWith('* <<_install,Install>>\n** <<_linux,Linux>>');
	});
});
