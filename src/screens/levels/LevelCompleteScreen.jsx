// import React, { useEffect, useRef } from 'react';
// import { Animated, Easing, View, Text } from 'react-native';
// import { useTranslation } from 'react-i18next';
// import AppButton from '../../components/common/AppButton';
// import AppText from '../../components/common/AppText';
// import RewardSummary from '../../components/level/RewardSummary';
// import { levelOneData } from '../../data/levelOneData';
// import { routes } from '../../constants/routes';
// import AudioManager from '../../services/audioManager';
// import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';

// const LevelCompleteScreen = ({ navigation }) => {
//   const { i18n } = useTranslation();
//   const circleOneAnim = useRef(new Animated.Value(0)).current;
//   const circleTwoAnim = useRef(new Animated.Value(0)).current;
//   const circleThreeAnim = useRef(new Animated.Value(0)).current;
//   useBackgroundMusic('complete');

//   useEffect(() => {
//     AudioManager.playSound('levelComplete');
//     AudioManager.playSound('badge');
//   }, []);

//   useEffect(() => {
//     const createFloatingAnimation = (animatedValue, duration) =>
//       Animated.loop(
//         Animated.sequence([
//           Animated.timing(animatedValue, {
//             toValue: 1,
//             duration,
//             easing: Easing.inOut(Easing.sin),
//             useNativeDriver: true,
//           }),
//           Animated.timing(animatedValue, {
//             toValue: 0,
//             duration,
//             easing: Easing.inOut(Easing.sin),
//             useNativeDriver: true,
//           }),
//         ]),
//       );

//     const animations = [
//       createFloatingAnimation(circleOneAnim, 3200),
//       createFloatingAnimation(circleTwoAnim, 3800),
//       createFloatingAnimation(circleThreeAnim, 2800),
//     ];

//     animations.forEach(animation => animation.start());

//     return () => animations.forEach(animation => animation.stop());
//   }, [circleOneAnim, circleThreeAnim, circleTwoAnim]);

//   const circleOneAnimatedStyle = {
//     transform: [
//       { translateY: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 18] }) },
//       { translateX: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -10] }) },
//       { scale: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.04] }) },
//     ],
//   };

//   const circleTwoAnimatedStyle = {
//     transform: [
//       { translateY: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -16] }) },
//       { translateX: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 12] }) },
//       { scale: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] }) },
//     ],
//   };

//   const circleThreeAnimatedStyle = {
//     transform: [
//       { translateY: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -12] }) },
//       { translateX: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -8] }) },
//       { scale: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) },
//     ],
//   };

//   return (
//     <View className="flex-1 justify-center bg-psx-purple p-6">
//       <Animated.View
//         pointerEvents="none"
//         className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-white/15"
//         style={circleOneAnimatedStyle}
//       />
//       <Animated.View
//         pointerEvents="none"
//         className="absolute -left-28 top-56 h-64 w-64 rounded-full bg-psx-green/50"
//         style={circleTwoAnimatedStyle}
//       />
//       <Animated.View
//         pointerEvents="none"
//         className="absolute bottom-16 right-8 h-28 w-28 rounded-full bg-psx-yellow/40"
//         style={circleThreeAnimatedStyle}
//       />

//       <Text className="mb-8 text-3xl font-black text-white text-center">
//         {i18n.language === 'ur' ? 'لیول 1 مکمل!' : 'Level 1 Completed!'}
//       </Text>
//       <View className="mb-6 items-center">
//         <AppText className="text-9xl">🏅</AppText>
//         <AppText align="center" className="-mt-6 rounded-lg bg-psx-yellow px-4 py-2 text-sm font-black text-psx-ink">
//           {i18n.language === 'ur' ? 'منی بگنر' : 'MONEY BEGINNER'}
//         </AppText>
//       </View>
//       <AppText align="center" className="font-black text-white">
//         {i18n.language === 'ur' ? 'آپ نے حاصل کیا' : 'You Earned'}
//       </AppText>
//       <RewardSummary xp={levelOneData.rewards.xp} coins={levelOneData.rewards.coins} />
//       <AppButton
//         label={i18n.language === 'ur' ? 'جاری رکھیں' : 'Continue'}
//         onPress={() => navigation.getParent()?.navigate(routes.appShell)}
//         variant="green"
//       />
//     </View>
//   );
// };

// export default LevelCompleteScreen;

import React from 'react';
import { Image, Pressable, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppText from '../../components/common/AppText';
import AppImages from '../../constants/appImages';

const LevelCompletedScreen = ({ navigation }) => {
  return (
    <View className="flex-1 items-center justify-center bg-psx-white px-4">
      <View className="w-full rounded-[28px] bg-psx-darkPurple px-5 py-7 shadow-lg">
        <AppText className="text-center text-3xl font-extrabold text-psx-white">
          Level 1{'\n'}Completed!
        </AppText>

        <View className="mt-5 items-center">
          <Image
            source={AppImages.badge}
            resizeMode="contain"
            className="h-40 w-40"
          />

          <View className="-mt-7 rounded-md bg-psx-darkGreen px-4 py-2">
            <AppText className="text-xs font-extrabold text-psx-white">
              MONEY BEGINNER
            </AppText>
          </View>
        </View>

        <AppText className="mt-8 text-center text-base font-extrabold text-psx-white">
          You Earned
        </AppText>

        <View className="mt-3 rounded-2xl border border-psx-purple bg-[#4C1D95] px-5 py-5">
          <View className="flex-row items-center justify-between">
            <View className="flex-1 items-center">
              <View className="mb-2 flex-row items-center">
                <Image source={AppImages.coin} className="mr-1 h-5 w-5" resizeMode="contain" />
                <AppText className="text-xs font-bold text-psx-white">XP</AppText>
              </View>

              <View className="flex-row items-center">
                <Image source={AppImages.yellowStarPng} className="mr-2 h-8 w-8" resizeMode="contain" />
                <AppText className="text-3xl font-extrabold text-psx-white">
                  +50
                </AppText>
              </View>
            </View>

            <View className="h-16 w-[1px] bg-psx-purple" />

            <View className="flex-1 items-center">
              <View className="mb-2 flex-row items-center">
                <Image source={AppImages.coin} className="mr-1 h-5 w-5" resizeMode="contain" />
                <AppText className="text-xs font-bold text-psx-white">Coins</AppText>
              </View>

              <View className="flex-row items-center">
                <Image source={AppImages.yellowDollarCoin} className="mr-2 h-8 w-8" resizeMode="contain" />
                <AppText className="text-3xl font-extrabold text-psx-white">
                  +20
                </AppText>
              </View>
            </View>
          </View>
        </View>

        <View className="mt-7 flex-row items-center">
          <Pressable
            onPress={() => navigation?.navigate('NextLevel')}
            className="h-14 flex-1 items-center justify-center rounded-xl bg-psx-green"
          >
            <AppText className="text-base font-extrabold text-psx-white">
              Continue
            </AppText>
          </Pressable>

          <Pressable className="ml-4 h-12 w-12 items-center justify-center rounded-full bg-psx-purple">
            <MaterialCommunityIcons
              name="share-variant"
              size={22}
              color="#FFFFFF"
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default LevelCompletedScreen;
