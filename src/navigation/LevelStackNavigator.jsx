import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LevelIntroScreen from '../screens/levels/LevelIntroScreen';
import AnimationStoryScreen from '../screens/levels/AnimationStoryScreen';
import LearningCardsScreen from '../screens/levels/LearningCardsScreen';
import MiniGameScreen from '../screens/levels/MiniGameScreen';
import QuizScreen from '../screens/levels/QuizScreen';
import QuizResultScreen from '../screens/levels/QuizResultScreen';
import LevelCompleteScreen from '../screens/levels/LevelCompleteScreen';
import { routes } from '../constants/routes';

const Stack = createNativeStackNavigator();

const LevelStackNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name={routes.levelIntro} component={LevelIntroScreen} />
    <Stack.Screen name={routes.animationStory} component={AnimationStoryScreen} />
    <Stack.Screen name={routes.learningCards} component={LearningCardsScreen} />
    <Stack.Screen name={routes.miniGame} component={MiniGameScreen} />
    <Stack.Screen name={routes.quiz} component={QuizScreen} />
    <Stack.Screen name={routes.quizResult} component={QuizResultScreen} />
    <Stack.Screen name={routes.levelComplete} component={LevelCompleteScreen} />
  </Stack.Navigator>
);

export default LevelStackNavigator;
