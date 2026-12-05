import { describe, expect, it } from 'vitest';
import { App, WorkspaceLeaf } from 'obsidian-test-mocks/obsidian';
import AsciidocFilesPlugin from '../src/main';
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
		const items = view.previewEl.querySelectorAll('.adoc-warnings li');
		expect(items).toHaveLength(51);
		expect(items[50]?.textContent).toBe('3 more warnings not shown.');
		await view.onClose();
	});
});
