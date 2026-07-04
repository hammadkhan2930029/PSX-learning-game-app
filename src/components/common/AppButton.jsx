import React from 'react';
import { Pressable } from 'react-native';
import AppText from './AppText';
import { classNames } from '../../utils/classNames';

const variantClasses = {
  primary: 'bg-psx-blue',
  green: 'bg-psx-green',
  outline: 'border border-psx-blue bg-white',
};

const AppButton = ({ className, label, onPress, textClassName, variant = 'primary' }) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    className={classNames(
      'min-h-14 w-full items-center justify-center rounded-lg px-6 active:opacity-85',
      variantClasses[variant],
      className,
    )}
  >
    <AppText
      variant="button"
      className={classNames(variant === 'outline' && 'text-psx-blue', textClassName)}
    >
      {label}
    </AppText>
  </Pressable>
);

export default AppButton;
