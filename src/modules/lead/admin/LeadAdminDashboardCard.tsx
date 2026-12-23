import Link from "next/link";
import styles from "./LeadAdminDashboardCard.module.css";

export function LeadAdminDashboardCard() {
  return (
    <section className={styles.card} aria-labelledby="lead-dashboard-card-title">
      <div>
        <p className={styles.eyebrow}>Operasional</p>
        <h2 className={styles.title} id="lead-dashboard-card-title">Pengelolaan Lead</h2>
        <p className={styles.description}>Lihat, cari, filter, ekspor, dan tindak lanjuti data pendaftaran.</p>
      </div>
      <Link className={styles.link} href="/admin/leads">Buka Pengelolaan Lead</Link>
    </section>
  );
}
