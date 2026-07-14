import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import AppButton from '../../components/common/AppButton';
import AppText from '../../components/common/AppText';
import LevelHeader from '../../components/level/LevelHeader';
import { levelOneData } from '../../data/levelOneData';
import { routes } from '../../constants/routes';
import { classNames } from '../../utils/classNames';
import AudioManager from '../../services/audioManager';
import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const QuizScreen = ({ navigation }) => {
  const circleOneAnim = useRef(new Animated.Value(0)).current;
  const circleTwoAnim = useRef(new Animated.Value(0)).current;
  const circleThreeAnim = useRef(new Animated.Value(0)).current;
  const { i18n } = useTranslation();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const question = levelOneData.quiz[index];
  const selected = answers[index];
  useBackgroundMusic('quiz');

  const chooseOption = option => {
    const soundKey = option.key === question.correctOption ? 'correct' : 'wrong';
    AudioManager.playSound(soundKey);
    setAnswers(current => ({ ...current, [index]: option.key }));
  };

  const goNext = () => {
    AudioManager.playSound('next');

    if (index === levelOneData.quiz.length - 1) {
      const score = levelOneData.quiz.reduce(
        (total, item, itemIndex) => total + (answers[itemIndex] === item.correctOption ? 1 : 0),
        0,
      );
      navigation.navigate(routes.quizResult, { score });
      return;
    }

    setIndex(current => current + 1);
  };
  // ----------------------------------------------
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
    <View className="flex-1 gap-4 bg-gray-50 p-4">
      <Animated.View
        pointerEvents="none"
        className="absolute -right-20 top-12 h-72 w-72 rounded-full bg-psx-purple/30"
        style={circleOneAnimatedStyle}
      />
      <Animated.View
        pointerEvents="none"
        className="absolute -left-24 top-52 h-64 w-64 rounded-full bg-psx-green/25"
        style={circleTwoAnimatedStyle}
      />
      <Animated.View
        pointerEvents="none"
        className="absolute bottom-16 right-8 h-28 w-28 rounded-full bg-psx-yellow/30"
        style={circleThreeAnimatedStyle}
      />
      <LevelHeader step={index + 1} total={levelOneData.quiz.length} title={i18n.language === 'ur' ? 'کوئز' : 'Quiz'} />
      <View className="mt-4 rounded-lg border border-gray-200 bg-white p-8">
        <AppText text={question.question} align="center" className="text-xl font-black" />
      </View>
      <View className="flex-1 gap-4">
        {question.options.map(option => {
          const isSelected = selected === option.key;
          const isCorrect = question.correctOption === option.key;

          return (
            <Pressable
              accessibilityRole="button"
              key={option.key}
              onPress={() => chooseOption(option)}
              className={classNames(
                'min-h-14 flex-row items-center rounded-lg border-2 bg-white p-4',
                isSelected && isCorrect ? 'border-psx-green' : 'border-gray-200',
                isSelected && !isCorrect && 'border-psx-coral',
                isSelected && isCorrect && 'bg-psx-green/10',
              )}
            >
              <View className="mr-4 h-7 w-7 bg-psx-purple/20 items-center justify-center rounded-full border border-gray-200">

                <Text className="text-xs text-psx-darkPurple">{option.key}</Text>
              </View>
              <AppText text={option.text} className="flex-1 font-bold" />
              {isSelected && isCorrect ? <MaterialCommunityIcons name="check" size={24} color="green" /> : null}
            </Pressable>
          );
        })}
      </View>
      <AppButton
        className='bg-psx-purple'
        label={index === levelOneData.quiz.length - 1 ? (i18n.language === 'ur' ? 'رزلٹ دیکھیں' : 'See Result') : (i18n.language === 'ur' ? 'اگلا' : 'Next')}
        onPress={goNext}
      />
    </View>
  );
};

export default QuizScreen;
