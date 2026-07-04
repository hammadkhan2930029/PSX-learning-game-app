import React from 'react';
import { useTranslation } from 'react-i18next';
import ScreenShell from '../../components/common/ScreenShell';

const BadgesScreen = () => {
  const { t } = useTranslation('home');

  return <ScreenShell title={t('badgesTitle')} subtitle={t('badgesSubtitle')} />;
};

export default BadgesScreen;
