import './fonts.css';
import './styles/desk.css';
import './styles/dialogs.css';
import './styles/fallback.css';

export const metadata = {
  title: 'Matteo Ferretti — Chef’s Recipe Counter Desk',
  description:
    'A tactile top-down 3D chef’s counter: open a hinged brass recipe tin and scroll through six recipe cards, twist a copper timer between Prep and Service light, open a moka pot’s pop-up calendar and press sheet, read a linen pantry journal and unroll a knife roll to book a table. Matteo Ferretti, culinary director and fermentation researcher, Milan. Built with Next.js 15, React 19 and Three.js r170.',
  keywords: [
    'Matteo Ferretti',
    'chef desk',
    'recipe counter',
    'chef recipe desk',
    '3D desk portfolio',
    'tactile desk',
    'top-down desk',
    'recipe index tin',
    'recipe card tin',
    'brass recipe tin',
    'copper kitchen timer',
    'moka pot',
    'espresso cup',
    'fermentation journal',
    'pantry journal',
    'knife roll',
    'private dining reservation',
    'pop-up chef',
    'pop up restaurant',
    'fermentation researcher',
    'culinary director',
    'menu tasting cards',
    'Three.js r170',
    'Next.js 15 App Router',
    'React 19',
    'lucide-react',
    'self-hosted fonts',
    'soapstone counter',
    'end-grain walnut',
    'sette 167',
    'chef counter desk template',
    'matteo fereti',
    'matteo ferratti',
    'matteo ferreti',
    'chef desk 167',
    'reciepe counter',
    'reciepe tin',
    'kichen timer desk',
    'counter desk 3d',
    'chef portfoloi',
    'restaurant portfolio template',
    'cooking portfolio',
  ],
  authors: [{ name: 'Matteo Ferretti (fictional template persona)' }],
  creator: 'Matteo Ferretti — Chef’s Recipe Counter Desk',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23232B27'/%3E%3Crect x='17' y='20' width='30' height='26' rx='5' fill='none' stroke='%23C8754A' stroke-width='4'/%3E%3Cpath d='M17 27h30' stroke='%23C8754A' stroke-width='4'/%3E%3Ccircle cx='32' cy='36' r='4' fill='%23E8A838'/%3E%3C/svg%3E",
  },
  openGraph: {
    title: 'Matteo Ferretti — Chef’s Recipe Counter Desk',
    description:
      'A top-down 3D counter: a brass recipe tin whose cards flip as you scroll, a copper timer that twists from Prep to Service, a pantry journal and a knife roll that books your table.',
    type: 'website',
    siteName: 'Matteo Ferretti',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#232B27',
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" id="top">
      <body>{children}</body>
    </html>
  );
}
