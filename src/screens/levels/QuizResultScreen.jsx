// import React, { useEffect, useRef } from 'react';
// import { Animated, Easing, View, Image } from 'react-native';
// import { useTranslation } from 'react-i18next';
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import AppButton from '../../components/common/AppButton';
// import AppText from '../../components/common/AppText';
// import RewardSummary from '../../components/level/RewardSummary';
// import { levelOneData } from '../../data/levelOneData';
// import { routes } from '../../constants/routes';
// import AudioManager from '../../services/audioManager';
// import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';
// import { AppImages } from '../../constants/appImages';

// const QuizResultScreen = ({ navigation, route }) => {
//   const { i18n } = useTranslation();
//   const score = route.params?.score ?? 0;
//   const total = levelOneData.quiz.length;
//   const passed = score >= 3;
//   const circleOneAnim = useRef(new Animated.Value(0)).current;
//   const circleTwoAnim = useRef(new Animated.Value(0)).current;
//   const circleThreeAnim = useRef(new Animated.Value(0)).current;
//   const resultAnim = useRef(new Animated.Value(0)).current;
//   useBackgroundMusic('result');

//   useEffect(() => {
//     AudioManager.playSound(passed ? 'quizPass' : 'quizFail');
//   }, [passed]);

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

//   useEffect(() => {
//     Animated.spring(resultAnim, {
//       toValue: 1,
//       friction: 7,
//       tension: 80,
//       useNativeDriver: true,
//     }).start();
//   }, [resultAnim]);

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

//   const resultAnimatedStyle = {
//     opacity: resultAnim,
//     transform: [
//       { scale: resultAnim.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) },
//       { translateY: resultAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) },
//     ],
//   };

//   const title = passed
//     ? (i18n.language === 'ur' ? '\u0628\u06c1\u062a \u062e\u0648\u0628!' : 'Great Job!')
//     : (i18n.language === 'ur' ? '\u062f\u0648\u0628\u0627\u0631\u06c1 \u06a9\u0648\u0634\u0634 \u06a9\u0631\u06cc\u06ba' : 'Keep Practicing');
//   const subtitle = passed
//     ? (i18n.language === 'ur' ? '\u0622\u067e \u0646\u06d2 \u0644\u06cc\u0648\u0644 \u0628\u06c1\u062a \u0627\u0686\u06be\u0627 \u06a9\u06cc\u0627' : 'You completed the quiz nicely')
//     : (i18n.language === 'ur' ? '\u0627\u06cc\u06a9 \u0628\u0627\u0631 \u067e\u06be\u0631 \u06a9\u0648\u0634\u0634 \u06a9\u0631\u06cc\u06ba' : 'Try once more to improve your score');

//   return (
//     <View className="flex-1 bg-psx-purple/50 px-4 pb-5 pt-5">
//       <Animated.View
//         pointerEvents="none"
//         className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-psx-purple/25"
//         style={circleOneAnimatedStyle}
//       />
//       <Animated.View
//         pointerEvents="none"
//         className="absolute -left-28 top-56 h-64 w-64 rounded-full bg-psx-green/25"
//         style={circleTwoAnimatedStyle}
//       />
//       <Animated.View
//         pointerEvents="none"
//         className="absolute bottom-16 right-8 h-28 w-28 rounded-full bg-psx-yellow/30"
//         style={circleThreeAnimatedStyle}
//       />

//       <View className="flex-1 justify-center">
//         <Animated.View
//           className="overflow-hidden rounded-[34px] bg-white px-5 py-6 shadow-xl"
//           style={resultAnimatedStyle}
//         >
//           <View className="items-center">
//             <View className="h-24 w-24 items-center justify-center rounded-full bg-psx-green/10">

//               {passed ? (<Image source={AppImages.trophy} className="h-full w-full p-2" resizeMode="contain" />) : (<MaterialCommunityIcons
//                 name={'refresh-circle'}
//                 size={54}
//                 color={passed ? '#00A86B' : '#7C5CFF'}
//               />)}
//             </View>

//             <AppText align="center" className="mt-5 text-3xl font-black text-psx-ink">
//               {title}
//             </AppText>
//             <AppText align="center" className="mt-2 text-sm font-bold leading-6 text-gray-500">
//               {subtitle}
//             </AppText>
//           </View>

//           <View className="mt-7 items-center rounded-[30px] bg-psx-purple/10 px-5 py-6">
//             <AppText align="center" className="text-sm font-black uppercase text-psx-purple">
//               {i18n.language === 'ur' ? '\u0622\u067e \u06a9\u0627 \u0627\u0633\u06a9\u0648\u0631' : 'Your Score'}
//             </AppText>
//             <View className="mt-4 h-36 w-36 items-center justify-center flex-row rounded-full bg-white shadow-lg">
//               <AppText align="center" className="text-4xl font-black text-psx-green">
//                 {`${score} / ${total}`}
//               </AppText>

//             </View>
//           </View>

//           <View className="mt-5 rounded-[26px] bg-psx-purple px-2">
//             <RewardSummary xp={levelOneData.rewards.xp} coins={levelOneData.rewards.coins} />
//           </View>

//           <View className="mt-6 flex-row gap-3">
//             <AppButton
//               label={i18n.language === 'ur' ? '\u062f\u0648\u0628\u0627\u0631\u06c1 \u06a9\u0648\u0634\u0634' : 'Retry Quiz'}
//               onPress={() => navigation.navigate(routes.quiz)}
//               // variant="outline"
//               className="flex-1 rounded-3xl border-2 border-psx-purple bg-psx-purple"
//               textClassName="text-psx-purple"
//             />
//             <AppButton
//               label={i18n.language === 'ur' ? '\u0627\u06af\u0644\u0627' : 'Next'}
//               onPress={() => navigation.navigate(routes.levelComplete)}
//               variant="green"
//               className="flex-1 rounded-3xl"
//             />
//           </View>
//         </Animated.View>
//       </View>
//     </View>
//   );
// };

// export default QuizResultScreen;
import React from 'react';
import { Image, Pressable, View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppText from '../../components/common/AppText';
import AppImages from '../../constants/appImages';
import { levelOneData } from '../../data/levelOneData';
import { routes } from '../../constants/routes';

const QuizResultScreen = ({ navigation, route }) => {
  const { i18n } = useTranslation();
  const score = route.params?.score ?? 0;
  const total = levelOneData.quiz.length;
  const isUrdu = i18n.language === 'ur';

  return (
    <View className="flex-1 items-center justify-center bg-psx-darkPurple px-4 py-5">
      <View className="w-full   px-5 py-7 ">
        <Text className="text-center text-2xl font-extrabold text-psx-green text-white p-1">
          {isUrdu ? 'لیول 1' : 'Level 1'}
        </Text>
        <Text className="text-center text-2xl font-extrabold text-psx-green text-white p-1">
          {isUrdu ? 'مکمل!' : 'Completed!'}
        </Text>

        <View className="mt-6 items-center">
          <Image
            source={AppImages.cup}
            resizeMode="contain"
            className="h-52 w-52"
          />
        </View>

        <Text className="text-center text-2xl font-extrabold text-psx-green text-white mt-5">
          {isUrdu ? 'آپ نے حاصل کیا' : 'You Earned'}
        </Text>
        <View className="mt-3 flex-row items-center justify-center gap-4">

          <Text className="mt-5 text-center text-base font-extrabold text-psx-gold">
            {isUrdu ? 'اسکور' : 'Score'}: {score} / {total}
          </Text>
        </View>

        <View className="mt-3 rounded-3xl bg-white px-5 py-5 shadow-lg">
          <View className="flex-row items-center">
            <View className="flex-1 items-center">
              <View className="flex-row items-center">
                <Image
                  source={AppImages.star}
                  resizeMode="contain"
                  className="mr-2 h-8 w-8"
                />
                <AppText className="text-xl font-extrabold text-psx-ink">
                  {isUrdu ? 'ایکس پی' : 'XP'}
                </AppText>
              </View>
              <View className="mt-4 flex-row items-center">
                <Image
                  source={AppImages.yellowStarPng}
                  resizeMode="contain"
                  className="mr-2 h-12 w-12"
                />
                <AppText className="text-5xl font-extrabold text-psx-ink">
                  +{levelOneData.rewards.xp}
                </AppText>
              </View>
            </View>

            <View className="mx-4 h-28 w-px bg-gray-200" />

            <View className="flex-1 items-center">
              <View className="flex-row items-center">
                <Image
                  source={AppImages.coin}
                  resizeMode="contain"
                  className="mr-2 h-8 w-8"
                />
                <AppText className="text-xl font-extrabold text-psx-ink">
                  {isUrdu ? 'کوائنز' : 'Coins'}
                </AppText>
              </View>
              <View className="mt-4 flex-row items-center">
                <Image
                  source={AppImages.yellowDollarCoin}
                  resizeMode="contain"
                  className="mr-2 h-12 w-12"
                />
                <AppText className="text-5xl font-extrabold text-psx-ink">
                  +{levelOneData.rewards.coins}
                </AppText>
              </View>
            </View>
          </View>
        </View>



        <View className="mt-6 flex-row items-center gap-4">
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation?.navigate(routes.levelComplete)}
            className="h-16 flex-1 items-center justify-center rounded-2xl bg-psx-green shadow-lg"
          >
            <AppText className="text-2xl font-extrabold text-white">
              {isUrdu ? 'جاری رکھیں' : 'Continue'}
            </AppText>
          </Pressable>

          <View className="h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg">
            <MaterialCommunityIcons name="share-variant" size={30} color="#00A86B" />
          </View>
        </View>
      </View>
    </View>
  );
};

export default QuizResultScreen;
