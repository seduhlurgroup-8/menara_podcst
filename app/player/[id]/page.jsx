import PlayerClient from './PlayerClient';

export function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
  ];
}

export default function PlayerPage() {
  return <PlayerClient />;
}
