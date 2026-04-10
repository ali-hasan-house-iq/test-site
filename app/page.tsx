import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h2>Explore Cupertino Neighborhoods</h2>
      <p>
        Whether you&apos;re relocating to Silicon Valley or looking to move within
        Cupertino, our neighborhood guides cover everything from school ratings and
        walkability to renovation costs and market trends.
      </p>
      <h3>Neighborhood Guides</h3>
      <ul>
        <li><Link href="/monta-vista-neighborhood-guide">Monta Vista — Full Neighborhood Guide</Link></li>
        <li><Link href="/rancho-rinconada-living">Living in Rancho Rinconada</Link></li>
        <li><Link href="/garden-gate-neighborhood">Garden Gate Neighborhood Overview</Link></li>
      </ul>
      <h3>Real Estate & Renovation</h3>
      <ul>
        <li><Link href="/cupertino-kitchen-remodel-costs">Kitchen Remodel Costs in Cupertino (2025)</Link></li>
        <li><Link href="/cupertino-market-trends-2025">Cupertino Real Estate Market Trends</Link></li>
        <li><Link href="/cupertino-home-renovation-permits">Renovation Permit Guide — Cupertino</Link></li>
      </ul>
      <h3>Resources</h3>
      <ul>
        <li><Link href="/cupertino-flood-risk-guide">Flood Risk & Natural Hazards — Cupertino</Link></li>
        <li><Link href="/cupertino-school-ratings-2025">Cupertino School Ratings & Rankings (2025)</Link></li>
        <li><Link href="/cupertino-energy-upgrades">Energy Efficiency Upgrades for Cupertino Homes</Link></li>
        <li><Link href="/cupertino-home-inspection-guide">Home Inspection Checklist — Cupertino</Link></li>
      </ul>
    </div>
  );
}
