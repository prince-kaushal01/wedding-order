import { useNavigate } from 'react-router-dom';
import WeddingInviteScreen from '../screen/WeddingInviteScreen';

/**
 * Dedicated route page (/wedding-invites) rendering the WeddingInviteScreen.
 */
const WeddingInvitePage = () => {
  const navigate = useNavigate();

  const handleNavigateHomeSection = (sectionHref) => {
    navigate('/', { state: { scrollTo: sectionHref } });
  };

  return <WeddingInviteScreen onNavigateHomeSection={handleNavigateHomeSection} />;
};

export default WeddingInvitePage;
