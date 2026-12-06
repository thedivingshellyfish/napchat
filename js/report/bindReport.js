import { t } from "../i18n/t.js";
import { announce } from "../util/announce.js";
import { loadReport } from "./loadReport.js";
import { saveReport } from "./saveReport.js";

/**
 * Make the evaluation of card i work: keep the group's notes (only
 * in this tab) and print / save as A4 PDF. While printing, the page
 * title holds group and bot name – browsers use it as file name.
 *
 * @param {number} i - card position
 * @param {{user: string, bot: string}} names - who is who
 */
export function bindReport(i, names) {
  const form = document.getElementById("report-form");
  if (!form) return;
  const panel = form.closest(".report");
  const keep = () => {
    const report = loadReport(i);
    const data = new FormData(form);
    report.group = String(data.get("group") ?? report.group).trim();
    report.checks = report.checks.map((_, k) =>
      data.getAll("check").includes(String(k)));
    report.notes = String(data.get("notes") || "");
    report.withChat = document.getElementById("r-with-chat").checked;
    saveReport(i, report);
    panel.classList.toggle("with-chat", report.withChat);
    return report;
  };
  form.addEventListener("input", keep);
  form.addEventListener("submit", (event) => event.preventDefault());
  document.getElementById("r-with-chat").addEventListener("change", keep);
  panel.querySelector('[data-report="print"]').addEventListener("click",
    () => {
      const report = keep();
      const before = document.title;
      document.title = ["napchat", report.group, names.bot]
        .filter(Boolean).join(" – ");
      announce(t("report.printing"));
      window.print();
      document.title = before;
    });
}
