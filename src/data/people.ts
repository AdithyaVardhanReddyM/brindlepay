export type Contact = {
  id: string;
  name: string;
  handle: string;
  tint: string;
};

export const me = {
  id: 'me',
  name: 'Taylor Brooks',
  firstName: 'Taylor',
  handle: '@taylorbrooks',
  tint: '#0F3D33',
};

export const contacts: Contact[] = [
  { id: 'maya', name: 'Maya Chen', handle: '@mayachen', tint: '#7A5AA6' },
  { id: 'jordan', name: 'Jordan Ellis', handle: '@jordanellis', tint: '#2F6FA3' },
  { id: 'sam', name: 'Sam Okafor', handle: '@samokafor', tint: '#B0603A' },
  { id: 'leah', name: 'Leah Park', handle: '@leahpark', tint: '#3C8A6E' },
  { id: 'diego', name: 'Diego Alvarez', handle: '@diegoalvarez', tint: '#9A4A63' },
];

export function contactById(id: string | undefined): Contact | undefined {
  return contacts.find((c) => c.id === id);
}
