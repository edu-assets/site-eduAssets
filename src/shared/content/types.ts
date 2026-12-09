export interface Shot { key: string; label: string; alt: string; caption: string; hint: string }
export interface TextItem { title: string; text: string }
type RfidPhoto = { alt: string; caption: string };
export interface LandingContent {
  lang: { href: string; label: string; title: string };
  nav: { project: string; problem: string; flow: string; features: string; differentials: string; access: string; tech: string; docs: string; profile: string };
  hero: { version: string; title: string; stats: { value: string; label: string }[]; primary: string; secondary: string; note: string };
  flow: { title: string; lead: string; steps: TextItem[] };
  features: {
    title: string;
    rows: { title: string; text: string; points: string[]; shot: Shot }[];
    effects: { title: string; lead: string; items: { tone: 'neutral' | 'success' | 'warning' | 'error'; action: string; effect: string }[] };
  };
  differentials: { title: string; lead: string; items: TextItem[] };
  access: { title: string; lead: string; levels: { name: string; can: string }[]; securityTitle: string; security: string[] };
  rfid: {
    title: string;
    lead: string;
    video: Shot;
    photos: [RfidPhoto, RfidPhoto];
    steps: TextItem[];
    note: string;
  };
  project: {
    title: string;
    lead: string;
    challenge: { title: string; text: string; photo: { alt: string; caption: string }; questionsTitle: string; questions: string[] };
    solution: { title: string; text: string; photo: { alt: string; caption: string } };
    scopeTitle: string;
    scope: { title: string; text: string }[];
    decisionsTitle: string;
    decisions: { title: string; text: string }[];
  };
  tech: { title: string; groups: { area: string; items: { name: string; brand?: string; icon?: string }[] }[] };
  docs: { title: string; lead: string; groups: { title: string; items: { icon: string; title: string; file: string }[] }[] };
  cta: { title: string; text: string; primary: string; secondary: string };
  profile: {
    title: string;
    lead: string;
    name: string;
    role: string;
    location: string;
    photoAlt: string;
    github: string;
  };
  footer: { status: string; contact: string };
}
