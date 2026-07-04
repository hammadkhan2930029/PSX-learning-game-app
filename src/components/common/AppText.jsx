import React from 'react';
import { Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { getLocalizedText } from '../../utils/getLocalizedText';
import { classNames } from '../../utils/classNames';

const variantClasses = {
  body: 'text-sm leading-6 text-psx-ink',
  caption: 'text-xs leading-5 text-gray-500',
  eyebrow: 'text-xs font-black uppercase text-psx-green',
  title: 'text-3xl font-black leading-10 text-psx-ink',
  subtitle: 'text-base leading-7 text-gray-500',
  button: 'text-base font-black text-white',
};

const alignmentClasses = {
  center: 'text-center',
  left: 'text-left',
  right: 'text-right',
};

const AppText = ({ align, children, className, text, variant = 'body', ...props }) => {
  const { i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';
  const content = text ? getLocalizedText(text, i18n.language) : children;
  const alignmentClass = align ? alignmentClasses[align] : isUrdu ? 'text-right' : 'text-left';

  return (
    <Text
      {...props}
      className={classNames(
        variantClasses[variant],
        alignmentClass,
        className,
      )}
    >
      {content}
    </Text>
  );
};

export default AppText;
