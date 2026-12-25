// SPDX-License-Identifier: AGPL-3.0-or-later
"use strict";
(() => {
  // src/admin/rules.ts
  var METAFIELD_COLUMNS = ["PRODUCT_METAFIELD_DEFINITION", "VARIANT_METAFIELD_DEFINITION"];
  var find = (parent, selector, type) => {
    const found = parent.querySelector(selector);
    if (!(found instanceof type)) {
      throw new Error(`The rules editor has no ${selector}.`);
    }
    return found;
  };
  var syncRow = (row, relations) => {
    const column = find(row, ".wdc-column", HTMLSelectElement).value;
    const allowed = relations[column] ?? [];
    const relation = find(row, ".wdc-relation", HTMLSelectElement);
    for (const option of relation.options) {
      option.hidden = !allowed.includes(option.value);
      option.disabled = option.hidden;
    }
    if (!allowed.includes(relation.value)) {
      relation.value = allowed[0] ?? "";
    }
    find(row, ".wdc-metafield", HTMLInputElement).hidden = !METAFIELD_COLUMNS.includes(column);
  };
  var setUp = (fieldset) => {
    const list = find(fieldset, ".wdc-rule-list", HTMLElement);
    const template = find(fieldset, ".wdc-rule-template", HTMLTemplateElement);
    const add = find(fieldset, ".wdc-add-rule", HTMLButtonElement);
    const relations = JSON.parse(list.dataset.relations ?? "{}");
    let next = list.children.length;
    const rowOf = (event, className) => event.target instanceof Element && event.target.classList.contains(className) ? event.target.closest(".wdc-rule") : null;
    for (const row of list.querySelectorAll(".wdc-rule")) {
      syncRow(row, relations);
    }
    list.addEventListener("change", (event) => {
      const row = rowOf(event, "wdc-column");
      if (row !== null) {
        syncRow(row, relations);
      }
    });
    list.addEventListener("click", (event) => {
      const row = rowOf(event, "wdc-remove-rule");
      if (row === null) {
        return;
      }
      const neighbour = row.previousElementSibling ?? row.nextElementSibling;
      row.remove();
      const target = neighbour === null ? add : find(neighbour, "select", HTMLSelectElement);
      target.focus();
    });
    add.addEventListener("click", () => {
      list.insertAdjacentHTML("beforeend", template.innerHTML.replaceAll("__INDEX__", String(next)));
      next += 1;
      const row = list.lastElementChild;
      if (row !== null) {
        syncRow(row, relations);
        find(row, "select", HTMLSelectElement).focus();
      }
    });
  };
  for (const fieldset of document.querySelectorAll(".wdc-rules")) {
    setUp(fieldset);
  }
})();
