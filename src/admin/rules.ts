// SPDX-License-Identifier: AGPL-3.0-or-later
// Rules editor on the product category screens: add and remove condition rows, offer only the comparisons
// the chosen field allows, and show the metafield box only for metafield conditions.

const METAFIELD_COLUMNS = ['PRODUCT_METAFIELD_DEFINITION', 'VARIANT_METAFIELD_DEFINITION']

/** The comparisons each field allows, as the server wrote them on the list. */
type Relations = Partial<Record<string, string[]>>

const find = <T extends Element>(parent: ParentNode, selector: string): T => {
	const found = parent.querySelector<T>(selector)
	if (found === null) {
		throw new Error(`The rules editor has no ${selector}.`)
	}
	return found
}

const syncRow = (row: Element, relations: Relations): void => {
	const column = find<HTMLSelectElement>(row, '.wdc-column').value
	const allowed = relations[column] ?? []
	const relation = find<HTMLSelectElement>(row, '.wdc-relation')
	for (const option of relation.options) {
		option.hidden = !allowed.includes(option.value)
		option.disabled = option.hidden
	}
	if (!allowed.includes(relation.value)) {
		relation.value = allowed[0] ?? ''
	}
	find<HTMLInputElement>(row, '.wdc-metafield').hidden = !METAFIELD_COLUMNS.includes(column)
}

const setUp = (fieldset: Element): void => {
	const list = find<HTMLElement>(fieldset, '.wdc-rule-list')
	const template = find<HTMLTemplateElement>(fieldset, '.wdc-rule-template')
	const add = find<HTMLButtonElement>(fieldset, '.wdc-add-rule')
	const relations = JSON.parse(list.dataset['relations'] ?? '{}') as Relations
	let next = list.children.length

	/** The row of the clicked or changed element, when that element has the class. */
	const rowOf = (event: Event, className: string): Element | null =>
		event.target instanceof Element && event.target.classList.contains(className)
			? event.target.closest('.wdc-rule')
			: null

	for (const row of list.querySelectorAll('.wdc-rule')) {
		syncRow(row, relations)
	}
	list.addEventListener('change', (event) => {
		const row = rowOf(event, 'wdc-column')
		if (row !== null) {
			syncRow(row, relations)
		}
	})
	list.addEventListener('click', (event) => {
		const row = rowOf(event, 'wdc-remove-rule')
		if (row === null) {
			return
		}
		const neighbour = row.previousElementSibling ?? row.nextElementSibling
		row.remove()
		const target = neighbour === null ? add : find<HTMLSelectElement>(neighbour, 'select')
		target.focus()
	})
	add.addEventListener('click', () => {
		list.insertAdjacentHTML('beforeend', template.innerHTML.replaceAll('__INDEX__', String(next)))
		next += 1
		const row = list.lastElementChild
		if (row !== null) {
			syncRow(row, relations)
			find<HTMLSelectElement>(row, 'select').focus()
		}
	})
}

for (const fieldset of document.querySelectorAll('.wdc-rules')) {
	setUp(fieldset)
}
