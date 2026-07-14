import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Easing,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppButton from '../../components/common/AppButton';
import { useAuthStore } from '../../store/authStore';
import { routes } from '../../constants/routes';

const SignupScreen = ({ navigation }) => {
    const { t, i18n } = useTranslation('auth');
    const setSession = useAuthStore(state => state.setSession);
    const isUrdu = i18n.language === 'ur';

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const circleOneAnim = useRef(new Animated.Value(0)).current;
    const circleTwoAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const createFloatingAnimation = (animatedValue, duration) =>
            Animated.loop(
                Animated.sequence([
                    Animated.timing(animatedValue, {
                        toValue: 1,
                        duration,
                        easing: Easing.inOut(Easing.sin),
                        useNativeDriver: true,
                    }),
                    Animated.timing(animatedValue, {
                        toValue: 0,
                        duration,
                        easing: Easing.inOut(Easing.sin),
                        useNativeDriver: true,
                    }),
                ]),
            );

        const animations = [
            createFloatingAnimation(circleOneAnim, 3200),
            createFloatingAnimation(circleTwoAnim, 3800),
        ];

        animations.forEach(animation => animation.start());

        return () => animations.forEach(animation => animation.stop());
    }, [circleOneAnim, circleTwoAnim]);

    const circleOneAnimatedStyle = {
        transform: [
            { translateY: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 18] }) },
            { translateX: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -10] }) },
            { scale: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.04] }) },
        ],
    };

    const circleTwoAnimatedStyle = {
        transform: [
            { translateY: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -16] }) },
            { translateX: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 12] }) },
            { scale: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] }) },
        ],
    };

    return (
        <KeyboardAvoidingView
            className="flex-1 "
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                contentContainerClassName="flex-grow"
            >
                <View className="flex-1 px-6 pb-8 pt-5">
                    <Animated.View className="absolute -top-28 -right-24 h-72 w-72 rounded-full bg-psx-purple/25" style={circleOneAnimatedStyle} />
                    <Animated.View className="absolute top-28 -left-28 h-64 w-64 rounded-full bg-psx-darkGreen/40" style={circleTwoAnimatedStyle} />
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => navigation.goBack()}
                        className="mb-4 h-11 w-11 items-center justify-center rounded-full bg-psx-green/40"
                    >
                        <MaterialCommunityIcons name="chevron-left" size={32} color="#FFFFFF" />
                    </Pressable>

                    <View className="items-center">
                        <View className="h-20 w-20 items-center justify-center rounded-full border-4 border-psx-gold bg-white">
                            <MaterialCommunityIcons name="account-star" size={42} color="#10B981" />
                        </View>

                        <Text className="mt-5 text-center text-3xl font-black font-black" style={{ writingDirection: isUrdu ? 'rtl' : 'ltr' }}>
                            {t('signupHeroTitle')}
                        </Text>

                        <Text className="mt-2 text-center text-sm font-semibold  text-gray-500" style={{ writingDirection: isUrdu ? 'rtl' : 'ltr' }}>
                            {t('signupHeroSubtitle')}
                        </Text>
                    </View>

                    <View className="mt-10 rounded-[32px] bg-white px-5 py-6 shadow-2xl">
                        <View className="mb-5">
                            <Text className="text-xl font-black text-psx-ink" style={{ textAlign: isUrdu ? 'right' : 'left', writingDirection: isUrdu ? 'rtl' : 'ltr' }}>
                                {t('signupFormTitle')}
                            </Text>
                            <Text className="mt-1 text-sm font-semibold text-gray-500" style={{ textAlign: isUrdu ? 'right' : 'left', writingDirection: isUrdu ? 'rtl' : 'ltr' }}>
                                {t('signupFormSubtitle')}
                            </Text>
                        </View>

                        <View className="gap-4">
                            <View className="flex-row items-center rounded-2xl border border-gray-200 bg-gray-50 px-4">
                                <MaterialCommunityIcons name="email" size={23} color="#10B981" />
                                <TextInput
                                    placeholder="Email"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    className="min-h-14 flex-1 px-3 text-psx-ink"
                                    placeholderTextColor="#6B7280"
                                />
                            </View>

                            <View className="flex-row items-center rounded-2xl border border-gray-200 bg-gray-50 px-4">
                                <MaterialCommunityIcons name="phone" size={23} color="#10B981" />
                                <TextInput
                                    placeholder="Phone"
                                    keyboardType="phone-pad"
                                    className="min-h-14 flex-1 px-3 text-psx-ink"
                                    placeholderTextColor="#6B7280"
                                />
                            </View>

                            <View className="flex-row items-center rounded-2xl border border-gray-200 bg-gray-50 px-4">
                                <MaterialCommunityIcons name="lock" size={23} color="#10B981" />
                                <TextInput
                                    secureTextEntry={!showPassword}
                                    placeholder="Password"
                                    className="min-h-14 flex-1 px-3 text-psx-ink"
                                    placeholderTextColor="#6B7280"
                                />
                                <Pressable onPress={() => setShowPassword(!showPassword)}>
                                    <MaterialCommunityIcons
                                        name={showPassword ? 'eye-off' : 'eye'}
                                        size={23}
                                        color="#10B981"
                                    />
                                </Pressable>
                            </View>

                            <View className="flex-row items-center rounded-2xl border border-gray-200 bg-gray-50 px-4">
                                <MaterialCommunityIcons name="lock-check" size={23} color="#10B981" />
                                <TextInput
                                    secureTextEntry={!showConfirmPassword}
                                    placeholder="Confirm Password"
                                    className="min-h-14 flex-1 px-3 text-psx-ink"
                                    placeholderTextColor="#6B7280"
                                />
                                <Pressable onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                                    <MaterialCommunityIcons
                                        name={showConfirmPassword ? 'eye-off' : 'eye'}
                                        size={23}
                                        color="#10B981"
                                    />
                                </Pressable>
                            </View>

                            <View className="mt-3">
                                <AppButton
                                    label={t('signup')}
                                    onPress={() =>
                                        setSession({
                                            token: 'demo-token',
                                            user: { name: 'Ali Investor' },
                                        })
                                    }
                                    variant="green"
                                    className='bg-psx-purple'
                                />
                            </View>
                        </View>

                        <View className="mt-6 flex-row items-center justify-center" style={{ flexDirection: isUrdu ? 'row-reverse' : 'row' }}>
                            <Text className="text-sm font-semibold text-gray-500" style={{ writingDirection: isUrdu ? 'rtl' : 'ltr' }}>
                                {t('alreadyHaveAccount')}
                            </Text>
                            <Pressable onPress={() => navigation.navigate(routes.login)}>
                                <Text className="ml-1 text-sm font-black text-psx-green" style={{ marginLeft: isUrdu ? 0 : 4, marginRight: isUrdu ? 4 : 0, writingDirection: isUrdu ? 'rtl' : 'ltr' }}>
                                    {t('login')}
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default SignupScreen;
