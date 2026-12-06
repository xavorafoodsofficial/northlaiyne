import { tiktokDataUses } from "@/lib/site";

export function DataUses() {
  return (
    <div className="uses">
      {tiktokDataUses.map((item) => (
        <article className="use" key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
        </article>
      ))}
    </div>
  );
}
