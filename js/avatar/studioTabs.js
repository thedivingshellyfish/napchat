/**
 * Tabs for the avatar builder: one row of tab buttons, one panel per
 * tab. Only the chosen panel shows, so the page stays short and calm.
 * WAI-ARIA tabs pattern; js/avatar/bindTabs.js adds the keys.
 *
 * @param {{id: string, label: string, html: string}[]} tabs
 * @param {string} open - id of the tab that shows first
 * @returns {string} HTML
 */
export function studioTabs(tabs, open) {
  const buttons = tabs.map((tab) => `<button type="button" role="tab"
      class="studio-tab" id="tab-${tab.id}" aria-controls="pane-${tab.id}"
      aria-selected="${tab.id === open}"
      tabindex="${tab.id === open ? 0 : -1}">${tab.label}</button>`)
    .join("");
  const panels = tabs.map((tab) => `<div role="tabpanel"
      class="studio-pane" id="pane-${tab.id}" aria-labelledby="tab-${
      tab.id}" ${tab.id === open ? "" : "hidden"}>${tab.html}</div>`)
    .join("");
  return `<div class="studio-tabs" role="tablist">${buttons}</div>
    ${panels}`;
}
