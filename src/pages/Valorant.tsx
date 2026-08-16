import GameDivisionPage from '@/components/GameDivisionPage';
import { MVP_DIVISION_BY_SLUG } from '@/lib/divisions';

const Valorant = () => {
  const division = MVP_DIVISION_BY_SLUG.valorant;
  return (
    <GameDivisionPage
      gameName="Valorant"
      gameImage={division.image}
      gameDescription={division.description}
      gameColor="from-red-600 to-red-500"
    />
  );
};

export default Valorant;
