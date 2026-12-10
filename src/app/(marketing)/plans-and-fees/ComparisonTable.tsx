"use client";

import { useEffect, useState } from "react";
import s from "./pricing.module.css";

export type CompareColumn = {
  id?: string;
  name: string;
  price: string;
  note?: string;
  badge?: string;
  recommended?: boolean;
  cta?: { label: string; href: string };
};
export type CompareRow = { label: string; values: readonly [string, string] };

export function ComparisonTable({ label, columns, rows }: {
  label: string;
  columns: readonly [CompareColumn, CompareColumn];
  rows: readonly CompareRow[];
}) {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const selectLinkedPlan = () => {
      const index = columns.findIndex(column => column.id && location.hash === `#${column.id}`);
      if (index >= 0) setSelected(index);
    };
    selectLinkedPlan();
    window.addEventListener("hashchange", selectLinkedPlan);
    return () => window.removeEventListener("hashchange", selectLinkedPlan);
  }, [columns]);

  return (
    <div className={s.comparison}>
      <div className={s.comparisonScroll} role="region" aria-label={`${label} plan comparison`} tabIndex={0}>
        <table className={s.comparisonTable}>
          <caption className={s.visuallyHidden}>{label} plan comparison</caption>
          <thead>
            <tr>
              <th scope="col">What changes</th>
              {columns.map(column => (
                <th
                  scope="col"
                  id={column.id}
                  key={column.name}
                  className={column.recommended ? s.recommendedCol : undefined}
                >
                  {column.badge && <em className={s.colBadge}>{column.badge}</em>}
                  <span>{column.name}</span>
                  <strong>{column.price}</strong>
                  {column.note && <small>{column.note}</small>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((value, index) => (
                  <td key={index} className={columns[index].recommended ? s.recommendedCol : undefined}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
            {columns.some(column => column.cta) && (
              <tr className={s.ctaRow}>
                <th scope="row">Get started</th>
                {columns.map(column => (
                  <td key={column.name} className={column.recommended ? s.recommendedCol : undefined}>
                    {column.cta && (
                      <a
                        className={`button ${column.recommended ? "hot" : "secondary"} ${s.tableCta}`}
                        href={column.cta.href}
                      >
                        {column.cta.label} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className={s.mobileComparison}>
        <div className={s.planSwitch} role="group" aria-label={`Choose ${label.toLowerCase()} plan`}>
          {columns.map((column, index) => (
            <button
              key={column.name}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {column.name}
            </button>
          ))}
        </div>
        <div key={`details-${selected}`} className={s.mobilePlanDetails} aria-live="polite">
          <strong>{columns[selected].price}</strong>
          {columns[selected].note && <span>{columns[selected].note}</span>}
        </div>
        <dl key={`rows-${selected}`} className={s.mobilePlanRows}>
          {rows.map(row => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.values[selected]}</dd>
            </div>
          ))}
        </dl>
        {columns[selected].cta && (
          <div className={s.mobilePlanCta}>
            <a
              className={`button ${columns[selected].recommended ? "hot" : "secondary"}`}
              href={columns[selected].cta.href}
            >
              {columns[selected].cta.label} <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
