import React from 'react';
import { useTranslation } from 'react-i18next';
import ScreenShell from '../../components/common/ScreenShell';

const MissionsScreen = () => {
  const { t } = useTranslation('home');

  return <ScreenShell title={t('missionsTitle')} subtitle={t('missionsSubtitle')} />;
};

export default MissionsScreen;
