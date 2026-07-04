import React from 'react';
import AppButton from './AppButton';

const PrimaryButton = ({ label, onPress, className, variant = 'primary' }) => (
  <AppButton
    label={label}
    onPress={onPress}
    variant={variant === 'secondary' ? 'outline' : 'green'}
    className={className}
  />
);

export default PrimaryButton;
