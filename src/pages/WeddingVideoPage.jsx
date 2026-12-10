import { useNavigate } from 'react-router-dom';
import WeddingVideoScreen from '../screen/WeddingVideoScreen';

/**
 * Dedicated route page (/wedding-videos) rendering the WeddingVideoScreen.
 */
const WeddingVideoPage = () => {
  const navigate = useNavigate();

  const handleNavigateHomeSection = (sectionHref) => {
    navigate('/', { state: { scrollTo: sectionHref } });
  };

  return <WeddingVideoScreen onNavigateHomeSection={handleNavigateHomeSection} />;
};

export default WeddingVideoPage;
