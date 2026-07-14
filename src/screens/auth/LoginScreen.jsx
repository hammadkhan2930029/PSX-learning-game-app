import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, TextInput, View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import AppButton from '../../components/common/AppButton';
import AppText from '../../components/common/AppText';
import { routes } from '../../constants/routes';
import { useAuthStore } from '../../store/authStore';
import { classNames } from '../../utils/classNames';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
const LoginScreen = ({ navigation }) => {
  const { i18n, t } = useTranslation('auth');
  const [mode, setMode] = useState('login');
  const circleOneAnim = useRef(new Animated.Value(0)).current;
  const circleTwoAnim = useRef(new Animated.Value(0)).current;
  const circleThreeAnim = useRef(new Animated.Value(0)).current;
  const setSession = useAuthStore(state => state.setSession);

  const continueToApp = () => setSession({ token: 'demo-token', user: { name: 'Ali Investor' } });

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
      createFloatingAnimation(circleThreeAnim, 2800),
    ];

    animations.forEach(animation => animation.start());

    return () => animations.forEach(animation => animation.stop());
  }, [circleOneAnim, circleThreeAnim, circleTwoAnim]);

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

  const circleThreeAnimatedStyle = {
    transform: [
      { translateY: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -12] }) },
      { translateX: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -8] }) },
      { scale: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) },
    ],
  };

  return (
    <View className="flex-1 bg-white px-6 pb-8 pt-14">
      <Animated.View className="absolute -top-28 -right-24 h-72 w-72 rounded-full bg-psx-purple/25" style={circleOneAnimatedStyle} />
      <Animated.View className="absolute top-28 -left-28 h-64 w-64 rounded-full bg-psx-darkGreen/40" style={circleTwoAnimatedStyle} />
      <Animated.View className="absolute bottom-16 right-8 h-24 w-24 rounded-full bg-psx-green/10" style={circleThreeAnimatedStyle} />
      <Pressable accessibilityRole="button" onPress={() => navigation.navigate(routes.onboarding)} className="h-10 w-10 justify-center">
        <AppText className="text-4xl leading-9">‹</AppText>
      </Pressable>
      <View className="items-center">
        <Text className="text-3xl font-black">Welcome Back!</Text>
        <Text className="text-3xl text-black mt-3">خوش آمدید!</Text>
      </View>
      <View className="mt-10 flex-row gap-2 rounded-xl ">
        {['login', 'signup'].map(item => (
          <Pressable
            accessibilityRole="button"
            key={item}
            onPress={() => (item === 'signup' ? navigation.navigate(routes.signup) : setMode(item))}
            className={classNames('flex-1 items-center rounded-xl py-4 shadow-xl ', mode === item ? 'bg-psx-green' : 'bg-white')}
          >
            <Text className={classNames('font-black text-lg', mode === item ? 'text-white' : 'text-psx-ink')}>
              {item === 'login' ? t('login') : t('signup')}
            </Text>
          </Pressable>
        ))}
      </View>
      <View className="mt-10 gap-4 bg-white rounded-[32px] px-5 py-6 shadow-2xl">
        <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4">
          <MaterialCommunityIcons name="email" size={24} color="#10B981" />
          <TextInput placeholder="Email / Phone" className="min-h-16 flex-1 text-psx-ink" placeholderTextColor="#6B7280" />
        </View>
        <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4">
          <MaterialCommunityIcons name="lock" size={24} color="#10B981" />
          <TextInput secureTextEntry placeholder="Password" className="min-h-14 flex-1 text-psx-ink" placeholderTextColor="#6B7280" />
          <MaterialCommunityIcons name="eye" size={24} color="#10B981" />
        </View>
        <Text onPress={() => navigation.navigate(routes.forgotPassword)} className="text-sm  text-psx-darkPurple text-right">
          Forgot Password?
        </Text>
        <AppButton label={t('login')} onPress={continueToApp} variant="green" className='bg-psx-purple' />
      </View>
      <View className="mt-8 items-center">
        <Text className='text-lg'>{i18n.language === 'ur' ? 'یا جاری رکھیں' : 'or continue with'}</Text>
        <View className="mt-6 flex-row gap-4">
          <View className="h-12 w-24 items-center justify-center rounded-lg border border-gray-200">
            <MaterialCommunityIcons name="google" size={28} color="#7C5CFF" />
          </View>
          <View className="h-12 w-24 items-center justify-center rounded-lg border border-gray-200 ">
            <MaterialCommunityIcons name="facebook" size={28} color='#7C5CFF' />
          </View>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;
