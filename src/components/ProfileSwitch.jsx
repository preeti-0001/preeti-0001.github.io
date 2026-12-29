import React from 'react';
import { profiles } from '../profiles';

// The job title under the name is a plain drop-down. Picking another one opens that profile's page.
export default function ProfileSwitch({ profile }) {
  return (
    <select className="profile" aria-label="Job profile" autoComplete="off" value={profile.slug} onChange={(e) => window.location.assign(`/${e.target.value}/`)}>
      {profiles.map((p) => <option key={p.slug} value={p.slug}>{p.short}</option>)}
    </select>
  );
}
