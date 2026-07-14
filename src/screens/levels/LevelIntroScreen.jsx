// import React, { useEffect, useRef } from 'react';
// import { Animated, Easing, Image, Pressable, View, Text } from 'react-native';
// import { useTranslation } from 'react-i18next';
// import AppText from '../../components/common/AppText';
// import { levelOneData } from '../../data/levelOneData';
// import { routes } from '../../constants/routes';
// import AudioManager from '../../services/audioManager';
// import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import AppImages from '../../constants/appImages';
// import { getLocalizedText } from '../../utils/getLocalizedText';
// import { ImageBackground } from 'react-native';

// const LevelIntroScreen = ({ navigation }) => {
//     const { i18n } = useTranslation();
//     useBackgroundMusic('levelIntro');
//     const circleOneAnim = useRef(new Animated.Value(0)).current;
//     const circleTwoAnim = useRef(new Animated.Value(0)).current;
//     const circleThreeAnim = useRef(new Animated.Value(0)).current;

//     const isUrdu = i18n.language === 'ur';
//     const title = getLocalizedText(levelOneData.title, i18n.language);
//     const description = getLocalizedText(levelOneData.description, i18n.language);

//     useEffect(() => {
//         const createFloatingAnimation = (animatedValue, duration) =>
//             Animated.loop(
//                 Animated.sequence([
//                     Animated.timing(animatedValue, {
//                         toValue: 1,
//                         duration,
//                         easing: Easing.inOut(Easing.sin),
//                         useNativeDriver: true,
//                     }),
//                     Animated.timing(animatedValue, {
//                         toValue: 0,
//                         duration,
//                         easing: Easing.inOut(Easing.sin),
//                         useNativeDriver: true,
//                     }),
//                 ]),
//             );

//         const animations = [
//             createFloatingAnimation(circleOneAnim, 3200),
//             createFloatingAnimation(circleTwoAnim, 3800),
//             createFloatingAnimation(circleThreeAnim, 2800),
//         ];

//         animations.forEach(animation => animation.start());

//         return () => animations.forEach(animation => animation.stop());
//     }, [circleOneAnim, circleThreeAnim, circleTwoAnim]);

//     const circleOneAnimatedStyle = {
//         transform: [
//             { translateY: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 18] }) },
//             { translateX: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -10] }) },
//             { scale: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.04] }) },
//         ],
//     };

//     const circleTwoAnimatedStyle = {
//         transform: [
//             { translateY: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -16] }) },
//             { translateX: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 12] }) },
//             { scale: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] }) },
//         ],
//     };

//     const circleThreeAnimatedStyle = {
//         transform: [
//             { translateY: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -12] }) },
//             { translateX: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -8] }) },
//             { scale: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) },
//         ],
//     };

//     const startLevel = () => {
//         AudioManager.playSound('tap');
//         navigation.navigate(routes.animationStory);
//     };

//     return (
//         <View className="flex-1 bg-psx-white ">
//             <ImageBackground source={AppImages.bgLevel} resizeMode="cover" className="flex-1">

//                 <View className="flex-row items-center justify-between bg-psx-white px-5 py-3 shadow-xl rounded-full">
//                     <MaterialCommunityIcons name="arrow-left" size={28} color="black" />
//                     <View className="flex-row items-center gap-2">
//                         <View className="h-10 w-20 items-center justify-center flex-row rounded-full bg-psx-gold/20">
//                             <Image source={AppImages.string} className="h-5 w-5" />
//                             <Text>5 / 5</Text>
//                         </View>
//                         <View className="h-10 w-20 items-center justify-center flex-row rounded-full bg-psx-gold/20">
//                             <Image source={AppImages.coin} className="h-5 w-5" />
//                             <Text>15</Text>
//                         </View>
//                         <View className="h-10 w-20 items-center justify-center flex-row rounded-full bg-psx-purple/20">
//                             <Image source={AppImages.dimond} className="h-5 w-5" />
//                             <Text>15</Text>
//                         </View>
//                     </View>

//                 </View>
//                 <View>
//                     <View>
//                         <Image source={AppImages.ribbon} className="h-full w-full" />
//                     </View>

//                 </View>
//             </ImageBackground>


//             {/* <View className="px-5 pb-6 pt-3">
//                 <Pressable
//                     accessibilityRole="button"
//                     onPress={() => navigation.goBack()}
//                     className="h-11 w-11 items-center justify-center rounded-full bg-white/20"
//                 >
//                     <MaterialCommunityIcons name="arrow-left" size={28} color="white" />
//                 </Pressable>

//                 <View className="mt-2 items-center">
//                     <View className="rounded-full bg-psx-yellow px-6 py-2 shadow-lg">
//                         <Text className="text-xl font-black text-psx-purple">Level 1</Text>
//                     </View>

//                     <Text className="mt-3 text-center text-4xl font-black text-white">
//                         {title}
//                     </Text>

//                     <Text className="mt-2 text-center text-3xl font-black text-psx-yellow">
//                         {isUrdu ? '\u067e\u06cc\u0633\u06c1 \u06a9\u06cc\u0627 \u06c1\u06d2\u061f' : 'What is Money?'}
//                     </Text>
//                 </View>
//             </View>

//             <View className="flex-1 rounded-t-[42px] bg-psx-white px-6 pb-8 pt-2">
//                 <Animated.View
//                     pointerEvents="none"
//                     className="absolute -right-20 top-8 h-52 w-52 rounded-full bg-psx-purple/10"
//                     style={circleOneAnimatedStyle}
//                 />
//                 <Animated.View
//                     pointerEvents="none"
//                     className="absolute -left-24 top-48 h-60 w-60 rounded-full bg-psx-green/15"
//                     style={circleTwoAnimatedStyle}
//                 />
//                 <Animated.View
//                     pointerEvents="none"
//                     className="absolute bottom-24 right-8 h-24 w-24 rounded-full bg-psx-yellow/20"
//                     style={circleThreeAnimatedStyle}
//                 />

//                 <View className="-mt-4 items-center">
//                     <View className="h-48 w-48 items-center justify-center">
//                         <View className="h-40 w-40 items-center justify-center rounded-full bg-white">
//                             <Image
//                                 source={AppImages.boy2}
//                                 className="h-36 w-36"
//                                 resizeMode="contain"
//                             />
//                         </View>
//                     </View>
//                 </View>

//                 <View className="rounded-3xl bg-psx-green/20 px-5 py-6">
//                     <View className="mb-4 flex-row items-center justify-center">
//                         <View className="mr-2 h-10 w-10 items-center justify-center rounded-full bg-psx-green">
//                             <MaterialCommunityIcons
//                                 name="lightbulb-on-outline"
//                                 size={24}
//                                 color="white"
//                             />
//                         </View>

//                         <Text className="text-xl font-black text-psx-purple">
//                             {isUrdu ? '\u0622\u062c \u06c1\u0645 \u0633\u06cc\u06a9\u06be\u06cc\u06ba \u06af\u06d2' : 'Today We Learn'}
//                         </Text>
//                     </View>

//                     <Text className="text-center text-base font-bold leading-7 text-psx-purple">
//                         {description}
//                     </Text>

//                     <Text className="mt-4 text-center text-base font-bold leading-7 text-psx-purple">
//                         {isUrdu
//                             ? '\u062c\u0627\u0646\u06cc\u06ba \u06a9\u06c1 \u067e\u06cc\u0633\u06c1 \u06a9\u06cc\u0648\u06ba \u0627\u0633\u062a\u0639\u0645\u0627\u0644 \u06c1\u0648\u062a\u0627 \u06c1\u06d2 \u0627\u0648\u0631 \u062e\u0631\u06cc\u062f \u0648 \u0641\u0631\u0648\u062e\u062a \u06a9\u0648 \u06a9\u06cc\u0633\u06d2 \u0622\u0633\u0627\u0646 \u0628\u0646\u0627\u062a\u0627 \u06c1\u06d2\u06d4'
//                             : 'Learn why money is used and how it makes buying and selling easier.'}
//                     </Text>
//                 </View>

//                 <View className="mt-5 flex-row gap-3">
//                     <View className="flex-1 items-center rounded-2xl bg-psx-purple/10 px-3 py-4">
//                         <MaterialCommunityIcons
//                             name="cash-multiple"
//                             size={30}
//                             color="#6B3FA0"
//                         />
//                         <Text className="mt-2 text-center text-xs font-black text-psx-purple">
//                             {isUrdu ? '\u067e\u06cc\u0633\u06d2 \u06a9\u06cc \u067e\u06c1\u0686\u0627\u0646' : 'Money Basics'}
//                         </Text>
//                     </View>

//                     <View className="flex-1 items-center rounded-2xl bg-psx-purple/10 px-3 py-4">
//                         <MaterialCommunityIcons
//                             name="cart-outline"
//                             size={30}
//                             color="#6B3FA0"
//                         />
//                         <Text className="mt-2 text-center text-xs font-black text-psx-purple">
//                             {isUrdu ? '\u062e\u0631\u06cc\u062f \u0648 \u0641\u0631\u0648\u062e\u062a' : 'Buying Things'}
//                         </Text>
//                     </View>

//                     <View className="flex-1 items-center rounded-2xl bg-psx-purple/10 px-3 py-4">
//                         <MaterialCommunityIcons
//                             name="star-circle-outline"
//                             size={30}
//                             color="#6B3FA0"
//                         />
//                         <Text className="mt-2 text-center text-xs font-black text-psx-purple">
//                             {isUrdu ? '\u0645\u0632\u06d2 \u0633\u06d2 \u0633\u06cc\u06a9\u06be\u06cc\u06ba' : 'Fun Learning'}
//                         </Text>
//                     </View>
//                 </View>

//                 <Pressable
//                     accessibilityRole="button"
//                     onPress={startLevel}
//                     className="mt-3 min-h-16 items-center justify-center rounded-3xl bg-psx-green px-6 shadow-xl"
//                 >
//                     <View className="flex-row items-center">
//                         <AppText className="text-xl font-black text-white">
//                             {isUrdu ? '\u0634\u0631\u0648\u0639 \u06a9\u0631\u06cc\u06ba' : "Let's Start"}
//                         </AppText>
//                         <View className="ml-2">
//                             <MaterialCommunityIcons
//                                 name="arrow-right-circle"
//                                 size={26}
//                                 color="white"
//                             />
//                         </View>
//                     </View>
//                 </Pressable>
//             </View> */}
//         </View>
//     );
// };

// export default LevelIntroScreen;

import React from 'react';
import { Image, ImageBackground, Pressable, ScrollView, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppText from '../../components/common/AppText';
import AppImages from '../../constants/appImages';

const LevelIntroScreen = ({ navigation }) => {
    const { i18n } = useTranslation();
    const isUrdu = i18n.language === 'ur';

    return (
        <View className="flex-1 bg-[#F8F3E8]">
            <ImageBackground
                source={AppImages.bgLevel}
                resizeMode="cover"
                className="flex-1"
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ flexGrow: 1 }}
                    className="px-4 pt-10"
                >
                    {/* Top Bar */}
                    <View className="mb-4 flex-row items-center justify-between">
                        <Pressable
                            onPress={() => navigation?.goBack()}
                            className="h-10 w-10 items-center justify-center rounded-full bg-white/80"
                        >
                            <MaterialCommunityIcons name="chevron-left" size={30} color="#1F2937" />
                        </Pressable>

                        <View className="flex-row items-center gap-2">
                            <View className="flex-row items-center rounded-full bg-white px-3 py-2">
                                <Image source={AppImages.firePng} className="mr-1 h-5 w-5" resizeMode="contain" />
                                <AppText className="font-bold text-[#111827]">5/5</AppText>
                            </View>

                            <View className="flex-row items-center rounded-full bg-white px-3 py-2">
                                <Image source={AppImages.coin} className="mr-1 h-5 w-5" resizeMode="contain" />
                                <AppText className="font-bold text-[#111827]">250</AppText>
                            </View>

                            <View className="flex-row items-center rounded-full bg-white px-3 py-2">
                                <Image source={AppImages.dimond} className="mr-1 h-5 w-5" resizeMode="contain" />
                                <AppText className="font-bold text-[#111827]">15</AppText>
                            </View>
                        </View>
                    </View>

                    {/* Main Card */}
                    <View className="flex-1 rounded-[28px] bg-white/90 p-4 shadow-lg">
                        {/* Ribbon */}
                        <View className="items-center">
                            <Image
                                source={AppImages.ribbon}
                                resizeMode="stretch"
                                className="h-16 w-72"
                            />
                            <AppText className="absolute top-4 text-xl font-extrabold text-white">
                                LEVEL 1
                            </AppText>
                        </View>

                        <AppText className="mt-1 text-center text-2xl font-extrabold text-[#0F172A]">
                            {isUrdu ? 'پیسہ کیا ہے؟' : 'What is Money?'}
                        </AppText>

                        {/* Character Area */}
                        <View className="mt-3 h-52 items-center justify-center">
                            <View className="absolute bottom-0 h-28 w-full rounded-3xl bg-[#F6EBD7]" />

                            <Image
                                source={AppImages.boy1}
                                resizeMode="contain"
                                className="absolute bottom-3 left-8 h-40 w-32"
                            />

                            <Image
                                source={AppImages.dollarBadge}
                                resizeMode="contain"
                                className="absolute bottom-8 right-8 h-36 w-40"
                            />

                            <Image
                                source={AppImages.coin}
                                resizeMode="contain"
                                className="absolute bottom-3 left-32 h-10 w-10"
                            />

                            <Image
                                source={AppImages.yellowDollarCoin}
                                resizeMode="contain"
                                className="absolute bottom-2 right-4 h-12 w-12"
                            />
                        </View>

                        {/* Mission Card */}
                        <View className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
                            <AppText className="text-xs font-extrabold uppercase text-[#475569]">
                                {isUrdu ? 'مشن' : 'Mission'}
                            </AppText>
                            <AppText className="mt-1 text-sm font-semibold leading-5 text-[#111827]">
                                {isUrdu
                                    ? 'آج آپ سیکھیں گے کہ پیسہ کیا ہوتا ہے، لوگ پیسہ کیوں استعمال کرتے ہیں اور یہ ہماری زندگی میں کتنا اہم ہے۔'
                                    : 'Today you will learn what money is, why people use it and why it matters in daily life.'}
                            </AppText>
                        </View>

                        {/* Reward Card */}
                        <View className="mt-3 rounded-2xl bg-[#FFF8EE] p-4 shadow-sm">
                            <AppText className="text-xs font-extrabold uppercase text-[#475569]">
                                {isUrdu ? 'انعام' : 'Reward'}
                            </AppText>

                            <View className="mt-2 flex-row items-center">
                                <View className="mr-5 flex-row items-center">
                                    <Image source={AppImages.star} className="mr-1 h-5 w-5" resizeMode="contain" />
                                    <AppText className="font-extrabold text-[#111827]">+50 XP</AppText>
                                </View>

                                <View className="flex-row items-center">
                                    <Image source={AppImages.coin} className="mr-1 h-5 w-5" resizeMode="contain" />
                                    <AppText className="font-extrabold text-[#111827]">
                                        {isUrdu ? '+20 کوائنز' : '+20 Coins'}
                                    </AppText>
                                </View>
                            </View>

                            <AppText className="mt-2 text-xs font-bold text-[#475569]">
                                {isUrdu ? 'بگنر بیج پروگریس' : 'Beginner Badge Progress'}
                            </AppText>
                        </View>

                        {/* Start Button */}
                        <Pressable
                            onPress={() => navigation?.navigate('AnimationStory')}
                            className="mt-5 h-14 items-center justify-center rounded-2xl bg-[#20B868]"
                        >
                            <AppText className="text-base font-extrabold text-white">
                                START LEVEL
                            </AppText>
                        </Pressable>
                    </View>
                </ScrollView>
            </ImageBackground>
        </View>
    );
};

export default LevelIntroScreen;
