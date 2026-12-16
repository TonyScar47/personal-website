import type { Issuer } from '@/lib/data';

export default function Credentials({ issuers }: { issuers: Issuer[] }) {
  return issuers.map((issuer) => (
    <div className="issuer" key={issuer.name}>
      <h3>{issuer.name}</h3>
      <ul className="credentials" role="list">
        {issuer.items.map((item) => (
          <li key={item.name}>
            <img src={item.image} alt="" width={76} height={76} loading="lazy" />
            <div>
              <p className="credentials__name">{item.name}</p>
              {item.date && <p className="credentials__date">{item.date}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  ));
}
