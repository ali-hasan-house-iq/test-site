import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h2>Welcome to the Test City TX Real Estate Guide</h2>
      <p>
        Explore neighborhoods, renovation costs, property reviews, and market
        trends for the Test City, TX area.
      </p>
      <h3>Popular Pages</h3>
      <ul>
        <li><Link href="/neighborhood-guide-honeypot-lane">Honeypot Lane Neighborhood Guide</Link></li>
        <li><Link href="/renovation-kitchen-costs">Kitchen Renovation Costs 2025</Link></li>
        <li><Link href="/property-review-test-property">1234 Honeypot Lane Property Review</Link></li>
        <li><Link href="/contractor-reviews-austin">Top Contractors in Test City</Link></li>
        <li><Link href="/flood-zone-data-honeypot">Flood Zone Data — Honeypot Lane Area</Link></li>
        <li><Link href="/home-inspection-tips">Home Inspection Tips</Link></li>
        <li><Link href="/austin-real-estate-trends">Test City Real Estate Market Trends</Link></li>
        <li><Link href="/diy-renovation-guide">DIY Renovation Permit Guide</Link></li>
        <li><Link href="/neighborhood-safety-stats">Neighborhood Safety Statistics</Link></li>
        <li><Link href="/energy-efficient-homes">Energy Efficiency Home Upgrades</Link></li>
        <li><Link href="/control-neighborhood-guide">Control: Standard Neighborhood Guide</Link></li>
      </ul>
    </div>
  );
}
