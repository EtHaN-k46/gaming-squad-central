import GameDivisionPage from '@/components/GameDivisionPage';
import { MVP_DIVISION_BY_SLUG } from '@/lib/divisions';

const ApexLegends = () => {
  const division = MVP_DIVISION_BY_SLUG['apex-legends'];
  return (
    <GameDivisionPage
      gameName="Apex Legends"
      gameImage={division.image}
      gameDescription={division.description}
      gameColor="from-orange-500 to-orange-600"
    />
  );
};

export default ApexLegends;
