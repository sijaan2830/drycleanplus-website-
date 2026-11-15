// Customer reviews shown on the home page.
//
// Entries marked `sample: true` are placeholder copy for design work only.
// They render while developing (npm run dev) and are filtered out of production
// builds, so the live site never presents invented reviews as real ones.
// UK law (DMCC Act 2024) bans fake or misleading consumer reviews.
//
// To publish a real review, add it without `sample` (ideally copied, with the
// customer's permission, from Google or Trustpilot) and set `source`.
export const REVIEWS = [
  { id: 's1', sample: true, name: 'Amelia R.', area: 'Shoreditch', when: '2 days ago', title: 'Shirts look brand new', text: 'Booked on my phone in a minute, the driver came right on time and my shirts were back the next evening perfectly pressed.' },
  { id: 's2', sample: true, name: 'Daniel K.', area: 'Canary Wharf', when: '4 days ago', title: 'Saves my whole weekend', text: 'I used to lose Saturday mornings to laundry. Now I leave a bag with concierge and it comes back folded and smelling great.' },
  { id: 's3', sample: true, name: 'Priya S.', area: 'Clapham', when: '1 week ago', title: 'Great with delicates', text: 'Trusted them with a silk dress and a wool coat. Both came back spotless, with a note about a loose button they fixed.' },
  { id: 's4', sample: true, name: 'Tom W.', area: 'Islington', when: '1 week ago', title: 'Easy and fair prices', text: 'Clear prices up front, live updates by SMS and no hidden fees. Exactly what a laundry service should be.' },
  { id: 's5', sample: true, name: 'Grace O.', area: 'Greenwich', when: '2 weeks ago', title: 'Duvets done in a day', text: 'Two king duvets collected in the morning and back fresh the next day. Much easier than the launderette.' },
];

export const visibleReviews = () => REVIEWS.filter((r) => !r.sample || import.meta.env.DEV);
