import { stats } from "@/lib/content";
import { Count } from "@/components/home/interactive";

const labels = ["Portfolio Under Management", "Total Projects", "Investor Partners", "Ongoing Projects", "Completed Projects"];

export function StatBand() {
  return (
    <section id="record" className="dark">
      <div className="frame pad">
        <p className="label">Our Track Record</p>
        <h2>Real Estate. Real Impact.</h2>
        <dl>
          {stats().map((s, i) => (
            <div key={s.label}>
              <dt>{labels[i]}</dt>
              <dd>
                {!i && "$"}
                <Count value={s.value} order={i} />
                <em>{s.suffix}</em>
              </dd>
            </div>
          ))}
        </dl>
        <small>Figures as published by RealOne Invest.</small>
      </div>
    </section>
  );
}
