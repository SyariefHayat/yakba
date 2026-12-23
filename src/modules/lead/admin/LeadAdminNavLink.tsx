import Link from "next/link";

export function LeadAdminNavLink() {
  return (
    <Link className="nav__link" href="/admin/leads">
      <span className="nav__link-label">Pengelolaan Lead</span>
    </Link>
  );
}
