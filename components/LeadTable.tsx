export type Lead = {
  name: string;
  platform: string;
  link: string;
  bio: string;
  email?: string;
  message: string;
};

export function LeadTable({ leads }: { leads: Lead[] }) {
  return (
    <div className="card" role="region" aria-label="Lead results">
      <div className="section-title">5 Potential Leads</div>
      <div style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Platform</th>
              <th>Link</th>
              <th>Bio</th>
              <th>Email</th>
              <th>Personalized Outreach Message</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.name}>
                <td>{lead.name}</td>
                <td><span className="badge">{lead.platform}</span></td>
                <td><a className="a" href={lead.link} target="_blank" rel="noreferrer">Visit</a></td>
                <td style={{ maxWidth: 320 }}>{lead.bio}</td>
                <td style={{ maxWidth: 220 }}>{lead.email ?? 'Not publicly listed ? use contact form'}</td>
                <td style={{ maxWidth: 420 }}>{lead.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
