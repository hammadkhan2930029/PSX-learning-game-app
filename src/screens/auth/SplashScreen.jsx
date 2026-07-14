import React, { useCallback, useEffect, useRef } from 'react';
import {
    Animated,
    Easing,
    Pressable,
    View,
    Text,
    Image,
    StatusBar,
} from 'react-native';
import { routes } from '../../constants/routes';
import AudioManager from '../../services/audioManager';
import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';
import { AppImages } from '../../constants/appImages';

const SplashScreen = ({ navigation }) => {
    useBackgroundMusic('splash');



    const goNext = useCallback(() => {
        AudioManager.playSound('tap');
        navigation.replace(routes.onboarding);
    }, [navigation]);

    useEffect(() => {
        const timer = setTimeout(goNext, 3000);
        return () => clearTimeout(timer);
    }, [goNext]);

    return (
        <Pressable
            accessibilityRole="button"
            className="flex-1 overflow-hidden "
        >
            <View className="flex-1 items-center justify-center ">
                <View className="h-[200px] w-[60%] items-center justify-center  -mt-[190px]">
                    <Image
                        source={AppImages.splashLogo}
                        resizeMode="contain"
                        className="h-full w-full"
                    />
                </View>
                <View>
                    <Text className="mt-5 text-center text-4xl font-extrabold text-black">
                        Learning Game
                    </Text>
                </View>
                <View className="mt-3  px-6 py-3">
                    <View className="flex-row items-center justify-center mt-2">
                        <Text className="text-2xl font-black text-psx-green">Learn</Text>
                        <Text className="px-2 text-md font-black text-psx-purple">•</Text>
                        <Text className="text-2xl font-black text-psx-green">Play</Text>
                        <Text className="px-2 text-md font-black text-psx-purple">•</Text>
                        <Text className="text-2xl font-black text-psx-green">Invest</Text>
                    </View>
                </View>
                <View className="bottom-0 absolute w-[100%] h-[200px] bg-green-500">
                    <Image source={AppImages.splashImage} resizeMode="contain" className="h-full w-full" />
                </View>
            </View>

        </Pressable>
    );
};

export default SplashScreen;
