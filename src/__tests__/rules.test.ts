// SPDX-License-Identifier: AGPL-3.0-or-later
import { beforeEach, describe, expect, it, vi } from 'vitest'

const RELATIONS = {
	TAG: ['EQUALS'],
	VARIANT_PRICE: ['GREATER_THAN', 'LESS_THAN'],
	PRODUCT_METAFIELD_DEFINITION: ['EQUALS'],
}

const options = (values: string[], chosen: string): string =>
	values.map((value) => `<option value="${value}"${value === chosen ? ' selected' : ''}>${value}</option>`).join('')

// happy-dom 21.0.4 reads a selected third option as the second, so a test's chosen comparison is first or second.
const COMPARISONS = ['EQUALS', 'LESS_THAN', 'GREATER_THAN']

const row = (index: string, column: string, relation: string): string =>
	`<li class="wdc-rule"><select class="wdc-column" name="wdc_rules[${index}][column]">${options(Object.keys(RELATIONS), column)}</select>` +
	`<select class="wdc-relation">${options(COMPARISONS, relation)}</select>` +
	'<input type="text" class="wdc-metafield"><button type="button" class="wdc-remove-rule">Remove</button></li>'

const get = <T extends Element>(selector: string, type: new () => T, at = 0): T => {
	const found = document.querySelectorAll(selector)[at]
	if (!(found instanceof type)) {
		throw new Error(`no ${selector} at ${String(at)}`)
	}
	return found
}

const open = async (rows: string): Promise<void> => {
	document.body.innerHTML =
		`<fieldset class="wdc-rules"><ol class="wdc-rule-list" data-relations='${JSON.stringify(RELATIONS)}'>${rows}</ol>` +
		`<template class="wdc-rule-template">${row('__INDEX__', 'TAG', 'EQUALS')}</template>` +
		'<button type="button" class="wdc-add-rule">Add</button></fieldset>'
	await import('../admin/rules')
}

const choose = (column: string): void => {
	const select = get('.wdc-column', HTMLSelectElement)
	select.value = column
	select.dispatchEvent(new Event('change', { bubbles: true }))
}

const names = (): string[] =>
	[...document.querySelectorAll<HTMLSelectElement>('ol .wdc-column')].map(({ name }) => name)

describe('the rules editor', () => {
	beforeEach(() => {
		vi.resetModules()
	})

	it('offers only the comparisons the field allows', async () => {
		await open(row('0', 'VARIANT_PRICE', 'LESS_THAN'))
		const relation = get('.wdc-relation', HTMLSelectElement)
		expect(relation.value).toBe('LESS_THAN')
		expect([...relation.options].filter(({ disabled }) => !disabled).map(({ value }) => value)).toStrictEqual([
			'LESS_THAN',
			'GREATER_THAN',
		])
	})

	it('moves to an allowed comparison when the field changes', async () => {
		await open(row('0', 'VARIANT_PRICE', 'LESS_THAN'))
		choose('TAG')
		expect(get('.wdc-relation', HTMLSelectElement).value).toBe('EQUALS')
	})

	it('shows the metafield box only for a metafield', async () => {
		await open(row('0', 'TAG', 'EQUALS'))
		const box = get('.wdc-metafield', HTMLInputElement)
		expect(box.hidden).toBe(true)
		choose('PRODUCT_METAFIELD_DEFINITION')
		expect(box.hidden).toBe(false)
	})

	it('adds rows under numbers of their own, also after one is removed', async () => {
		await open(row('0', 'TAG', 'EQUALS') + row('1', 'TAG', 'EQUALS'))
		get('.wdc-remove-rule', HTMLButtonElement).click()
		get('.wdc-add-rule', HTMLButtonElement).click()
		expect(names()).toStrictEqual(['wdc_rules[1][column]', 'wdc_rules[2][column]'])
		expect(document.activeElement).toBe(get('ol .wdc-column', HTMLSelectElement, 1))
	})

	it('moves the focus to the button when the last row goes', async () => {
		await open(row('0', 'TAG', 'EQUALS'))
		get('.wdc-remove-rule', HTMLButtonElement).click()
		expect(names()).toStrictEqual([])
		expect(document.activeElement).toBe(get('.wdc-add-rule', HTMLButtonElement))
	})

	it('ignores clicks and changes elsewhere in a row', async () => {
		await open(row('0', 'VARIANT_PRICE', 'LESS_THAN'))
		get('.wdc-metafield', HTMLInputElement).dispatchEvent(new Event('click', { bubbles: true }))
		get('.wdc-relation', HTMLSelectElement).dispatchEvent(new Event('change', { bubbles: true }))
		expect(names()).toStrictEqual(['wdc_rules[0][column]'])
	})

	it('names the missing part when the page is not as it should be', async () => {
		document.body.innerHTML = '<fieldset class="wdc-rules"></fieldset>'
		await expect(import('../admin/rules')).rejects.toThrow('.wdc-rule-list')
	})
})
