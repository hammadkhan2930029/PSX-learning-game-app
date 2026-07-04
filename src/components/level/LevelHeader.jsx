import React from 'react';
import { Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../common/AppText';
import { classNames } from '../../utils/classNames';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const LevelHeader = ({ showBack = true, step, title, total }) => {
  const navigation = useNavigation();

  return (
    <View className="min-h-12 flex-row items-center">
      <View className="w-14 items-center">
        {showBack ? (
          <Pressable accessibilityRole="button" onPress={() => navigation.goBack()} className="h-10 w-10 items-center justify-center">
            <MaterialCommunityIcons name="chevron-left" size={26} color="#fff" />
          </Pressable>
        ) : null}
      </View>
      <View className="flex-1 items-center">
        {title ? <AppText className="mb-2 text-center font-black">{title}</AppText> : null}
        {step && total ? (
          <View className="w-4/5 flex-row gap-1">
            {Array.from({ length: total }).map((_, index) => (
              <View
                key={`progress-${index + 1}`}
                className={classNames(
                  'h-1.5 flex-1 rounded-full',
                  index < step ? 'bg-psx-green' : 'bg-gray-200',
                )}
              />
            ))}
          </View>
        ) : null}
      </View>
      <View className="w-14 items-center">
        {step && total ? <AppText className="text-md text-white">{step}/{total}</AppText> : null}
      </View>
    </View>
  );
};

export default LevelHeader;
