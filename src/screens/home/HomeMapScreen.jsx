import React from 'react';
import { Image, ImageBackground, Pressable, ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../../components/common/AppText';
import AppTopBar from '../../components/common/AppTopBar';
import { routes } from '../../constants/routes';
import { classNames } from '../../utils/classNames';
import AudioManager from '../../services/audioManager';
import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';
import { AppImages } from '../../constants/appImages';

const mapLevels = [
    {
        id: 1,
        icon: '🏡',
        homeImage: AppImages.home1,
        stars: 3,
        title: { en: 'What is Money?', ur: 'پیسہ کیا ہے؟' },
        unlocked: true,
    },
    {
        id: 2,
        icon: '🏦',
        homeImage: AppImages.home1,
        stars: 0,
        title: { en: 'Saving vs Investing', ur: 'بچت اور سرمایہ کاری' },
        unlocked: false,
    },
    {
        id: 3,
        icon: '🏛️',
        homeImage: AppImages.home3,
        stars: 0,
        title: { en: 'What is PSX?', ur: 'PSX کیا ہے؟' },
        unlocked: false,
    },
    {
        id: 4,
        icon: '🏘️',
        homeImage: AppImages.home1,
        stars: 0,
        title: { en: 'Smart Money Choices', ur: 'سمارٹ منی فیصلے' },
        unlocked: false,
    },
    {
        id: 5,
        icon: '🏡',
        homeImage: AppImages.home1,
        stars: 3,
        title: { en: 'What is Money?', ur: 'پیسہ کیا ہے؟' },
        unlocked: false,
    },
    {
        id: 6,
        icon: '🏦',
        homeImage: AppImages.home1,
        stars: 0,
        title: { en: 'Saving vs Investing', ur: 'بچت اور سرمایہ کاری' },
        unlocked: false,
    },
    {
        id: 7,
        icon: '🏛️',
        homeImage: AppImages.home3,
        stars: 0,
        title: { en: 'What is PSX?', ur: 'PSX کیا ہے؟' },
        unlocked: false,
    },
    {
        id: 8,
        icon: '🏘️',
        homeImage: AppImages.home1,
        stars: 0,
        title: { en: 'Smart Money Choices', ur: 'سمارٹ منی فیصلے' },
        unlocked: false,
    },
];

const levelMarginClasses = ['ml-1', 'ml-3', 'ml-6', 'ml-9', 'ml-6', 'ml-3'];

const getLevelMarginClass = index => levelMarginClasses[index % levelMarginClasses.length];

const HomeMapScreen = () => {
    const navigation = useNavigation();
    useBackgroundMusic('worldMap');

    const openLevel = level => {
        if (!level.unlocked) {
            return;
        }

        AudioManager.playSound('tap');
        navigation.getParent()?.getParent()?.navigate(routes.levelGame);
    };

    return (
        <View className="flex-1 ">

            <ImageBackground source={AppImages.bg1} resizeMode="cover" className="flex-1 overflow-hidden">
                <View className="p-2">

                    <AppTopBar />
                </View>
                <View pointerEvents="none" className="absolute inset-0 bg-white/10" />
                <AppText align="center" className="mt-4 text-lg font-black">
                    World 1: Basics
                </AppText>

                <ScrollView className="mt-5 flex-1 px-5" contentContainerClassName="pb-28" showsVerticalScrollIndicator={false}>
                    {mapLevels.map((level, index) => (
                        <Pressable
                            accessibilityRole="button"
                            disabled={!level.unlocked}
                            key={level.id}
                            onPress={() => openLevel(level)}
                            className={classNames(
                                'flex-row items-center',
                                getLevelMarginClass(index),
                            )}
                        >
                            <View className="w-28 items-center">
                                <View
                                    className={classNames(
                                        'h-24 w-28 items-center justify-center rounded-[30px] border-4 border-white',
                                        level.unlocked ? 'bg-psx-green' : 'bg-gray-400',
                                    )}
                                >
                                    <Image source={level.homeImage} className="h-full w-full rounded-[26px]" resizeMode="cover" />
                                </View>
                                {index < mapLevels.length - 1 ? (
                                    <View className="h-10 w-1 border-l-2 border-dashed border-gray-500" />
                                ) : null}
                            </View>

                            <View
                                className={classNames(
                                    '-ml-5 h-11 w-11 items-center justify-center rounded-full border-4 border-white',
                                    level.unlocked ? 'bg-psx-green' : 'bg-gray-500',
                                )}
                            >
                                <AppText className="text-xl font-black text-white">{level.id}</AppText>
                            </View>

                            <View className="-ml-1 flex-1 rounded-full bg-white/90 px-6 py-4">
                                <View className="flex-row items-center">
                                    <View className="flex-1">
                                        <AppText text={level.title} className="text-sm font-black" />
                                        <AppText className="mt-1 text-base text-psx-yellow">
                                            {'★'.repeat(level.stars)}
                                            {'☆'.repeat(3 - level.stars)}
                                        </AppText>
                                    </View>
                                    {!level.unlocked ? <AppText className="text-2xl">🔒</AppText> : null}
                                </View>
                            </View>
                        </Pressable>
                    ))}
                </ScrollView>
            </ImageBackground>
        </View>
    );
};

export default HomeMapScreen;
