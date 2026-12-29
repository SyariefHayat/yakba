"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Button, Gutter, SelectInput, TextInput } from "@payloadcms/ui";
import styles from "./LeadManagement.module.css";

type Lead = {
  id: number;
  name: string;
  childName: string | null;
  childOrigin: string | null;
  whatsapp: string | null;
  email: string | null;
  targetName: string;
  targetType: "program" | "product";
  managingUnit: "yakba" | "qfa";
  consentVersion: string;
  createdAt: string;
};

type Result = { rows: Lead[]; total: number; page: number; pageSize: number };
type Filters = { from: string; to: string; name: string; target: string; targetType: string };

const emptyFilters: Filters = { from: "", to: "", name: "", target: "", targetType: "" };

function queryString(filters: Filters, page?: number, format?: string) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });
  if (page) params.set("page", String(page));
  if (format) params.set("format", format);
  return params.toString();
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function LeadManagement() {
  const [filters, setFilters] = useState(emptyFilters);
  const [activeFilters, setActiveFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<Result>({ rows: [], total: 0, page: 1, pageSize: 25 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const query = queryString(activeFilters, page);
    fetch(`/api/v1/admin/leads?${query}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.message || "Data lead belum dapat dimuat.");
        return body as Result;
      })
      .then((body) => {
        setResult(body);
        setError("");
      })
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        setError(cause instanceof Error ? cause.message : "Data lead belum dapat dimuat.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [activeFilters, page, refresh]);

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setPage(1);
    setActiveFilters({ ...filters });
  }

  async function deleteLead(lead: Lead) {
    if (!window.confirm(`Hapus lead dari ${lead.name} secara permanen?`)) return;
    try {
      const response = await fetch(`/api/v1/admin/leads/${lead.id}`, { method: "DELETE" });
      const body = await response.json();
      if (!response.ok) {
        setError(body.message || "Lead belum dapat dihapus.");
        return;
      }
      setLoading(true);
      setRefresh((value) => value + 1);
    } catch {
      setError("Lead belum dapat dihapus. Periksa koneksi lalu coba lagi.");
    }
  }

  const totalPages = Math.max(1, Math.ceil(result.total / result.pageSize));
  const exportQuery = queryString(activeFilters);

  return (
    <Gutter className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Pengelolaan Lead</h1>
          <p className={styles.summary}>{result.total} lead ditemukan</p>
        </div>
        <div className={styles.headerActions}>
          <Button buttonStyle="secondary" el="link" url="/admin">Kembali ke Admin</Button>
          <Button buttonStyle="primary" el="link" url={`/api/v1/admin/leads/export?${exportQuery}`}>Ekspor CSV</Button>
        </div>
      </header>

      <form className={styles.filters} onSubmit={applyFilters}>
        <TextInput label="Cari nama" path="lead-search-name" onChange={(event: ChangeEvent<HTMLInputElement>) => setFilters({ ...filters, name: event.target.value })} value={filters.name} />
        <TextInput label="Program atau produk" path="lead-search-target" onChange={(event: ChangeEvent<HTMLInputElement>) => setFilters({ ...filters, target: event.target.value })} value={filters.target} />
        <SelectInput
          label="Jenis target"
          name="lead-target-type"
          path="lead-target-type"
          options={[
            { label: "Semua", value: "" },
            { label: "Program", value: "program" },
            { label: "Produk", value: "product" },
          ]}
          onChange={(selected) => {
            const option = Array.isArray(selected) ? selected[0] : selected;
            setFilters({ ...filters, targetType: String(option?.value ?? "") });
          }}
          value={filters.targetType}
        />
        <label className={styles.filter}>
          Dari tanggal
          <input className={styles.control} onChange={(event) => setFilters({ ...filters, from: event.target.value })} type="date" value={filters.from} />
        </label>
        <label className={styles.filter}>
          Sampai tanggal
          <input className={styles.control} onChange={(event) => setFilters({ ...filters, to: event.target.value })} type="date" value={filters.to} />
        </label>
        <div className={styles.filterActions}>
          <Button buttonStyle="primary" type="submit">Terapkan filter</Button>
          <Button buttonStyle="secondary" onClick={() => { setLoading(true); setFilters(emptyFilters); setActiveFilters(emptyFilters); setPage(1); }} type="button">Reset</Button>
        </div>
      </form>

      {error && <p className={styles.error} role="alert">{error}</p>}
      <div className={styles.tableViewport}>
        <table className={styles.table}>
          <thead className={styles.tableHead}>
            <tr>
              <th>Diterima</th>
              <th>Nama dan kontak</th>
              <th>Nama anak dan asal</th>
              <th>Program / produk</th>
              <th>Pengelola</th>
              <th>Persetujuan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {result.rows.map((lead) => (
              <tr key={lead.id}>
                <td className={styles.dateCell}>{formatDate(lead.createdAt)}</td>
                <td><strong>{lead.name}</strong><br />{lead.whatsapp || lead.email}<br />{lead.whatsapp && lead.email && <span>{lead.email}</span>}</td>
                <td><strong>{lead.childName || "Belum dicatat"}</strong><span className={styles.subtext}>{lead.childOrigin || "Asal belum dicatat"}</span></td>
                <td>{lead.targetName}<span className={styles.subtext}>{lead.targetType === "program" ? "Program" : "Produk"}</span></td>
                <td>{lead.managingUnit === "qfa" ? "Qur’an Fun Academy" : "YAKBA"}</td>
                <td>Disetujui<span className={styles.subtext}>Versi {lead.consentVersion}</span></td>
                <td><button className={styles.deleteButton} onClick={() => void deleteLead(lead)} type="button">Hapus</button></td>
              </tr>
            ))}
            {!loading && result.rows.length === 0 && <tr><td className={styles.emptyState} colSpan={7}>Belum ada lead yang cocok dengan filter.</td></tr>}
          </tbody>
        </table>
      </div>

      <footer className={styles.pagination}>
        <span>{loading ? "Memuat lead…" : `Halaman ${page} dari ${totalPages}`}</span>
        <div className={styles.paginationButtons}>
          <Button buttonStyle="secondary" disabled={page <= 1 || loading} onClick={() => { setLoading(true); setPage((value) => value - 1); }} type="button">Sebelumnya</Button>
          <Button buttonStyle="secondary" disabled={page >= totalPages || loading} onClick={() => { setLoading(true); setPage((value) => value + 1); }} type="button">Berikutnya</Button>
        </div>
      </footer>
    </Gutter>
  );
}
