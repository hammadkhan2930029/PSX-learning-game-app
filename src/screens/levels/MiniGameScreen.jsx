import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, PanResponder, Pressable, StyleSheet, View, Text, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import AppText from '../../components/common/AppText';
import { levelOneData } from '../../data/levelOneData';
import { getLocalizedText } from '../../utils/getLocalizedText';
import { routes } from '../../constants/routes';
import { classNames } from '../../utils/classNames';
import AudioManager from '../../services/audioManager';
import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const MiniGameScreen = ({ navigation }) => {
    const { i18n } = useTranslation();
    const [selectedCategory, setSelectedCategory] = useState('barter');
    const [completedItems, setCompletedItems] = useState({});
    const [completeBaskets, setCompleteBaskets] = useState({});
    const basketRefs = useRef({});
    const circleOneAnim = useRef(new Animated.Value(0)).current;
    const circleTwoAnim = useRef(new Animated.Value(0)).current;
    const circleThreeAnim = useRef(new Animated.Value(0)).current;
    const miniGameItems = levelOneData.miniGame.items;
    const visibleItems = miniGameItems.filter(item => !completedItems[item.label.en]);
    useBackgroundMusic('miniGame');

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

    const selectCategory = categoryKey => {
        AudioManager.playSound('tap');
        setSelectedCategory(categoryKey);
    };

    useEffect(() => {
        if (miniGameItems.length && Object.keys(completedItems).length === miniGameItems.length) {
            AudioManager.playSound('levelComplete');
            const timer = setTimeout(() => navigation.navigate(routes.quiz), 700);

            return () => clearTimeout(timer);
        }
    }, [completedItems, miniGameItems.length, navigation]);

    const findDropCategory = (dropPoint, onResult) => {
        const categories = levelOneData.miniGame.categories;
        let pendingMeasures = categories.length;
        let matchedCategory = null;

        categories.forEach(category => {
            const basketRef = basketRefs.current[category.key];

            if (!basketRef?.measureInWindow) {
                pendingMeasures -= 1;
                if (pendingMeasures === 0) {
                    onResult(matchedCategory);
                }
                return;
            }

            basketRef.measureInWindow((x, y, width, height) => {
                const insideBasket =
                    dropPoint.x >= x &&
                    dropPoint.x <= x + width &&
                    dropPoint.y >= y &&
                    dropPoint.y <= y + height;

                if (insideBasket) {
                    matchedCategory = category.key;
                }

                pendingMeasures -= 1;
                if (pendingMeasures === 0) {
                    onResult(matchedCategory);
                }
            });
        });
    };

    const handleDropItem = (item, dropPoint, resetPosition) => {
        findDropCategory(dropPoint, droppedCategory => {
            if (droppedCategory === item.answer) {
                AudioManager.playSound('coin');
                setSelectedCategory(item.answer);
                setCompleteBaskets(current => ({
                    ...current,
                    [item.answer]: true,
                }));
                setCompletedItems(current => ({
                    ...current,
                    [item.label.en]: true,
                }));
                return;
            }

            AudioManager.playSound('wrong');
            resetPosition();
        });
    };

    return (
        <View className="flex-1 gap-3 bg-psx-purple/20 p-4">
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
            <View className="flex-row items-center justify-between gap-4 rounded-lg bg-white px-4 py-3 shadow-lg">
                <MaterialCommunityIcons name="gamepad-variant" size={28} color="#18212F" />
                <Text className="mt-1 text-lg font-black text-psx-ink">
                    {getLocalizedText(levelOneData.miniGame.title, i18n.language)}

                </Text>
                <MaterialCommunityIcons name="volume-high" size={28} color="#18212F" />
            </View>

            {/* <LevelHeader title={getLocalizedText(levelOneData.miniGame.title, i18n.language)} /> */}
            <View className="rounded-lg bg-psx-green/10 p-3">
                <Text className="font-black text-center text-lg">
                    Put the items into the correct basket
                </Text>
            </View>
            <View className="flex-row items-start justify-between px-4 py-2">
                {levelOneData.miniGame.categories.map(category => (
                    <Pressable
                        accessibilityRole="button"
                        key={category.key}
                        ref={node => {
                            basketRefs.current[category.key] = node;
                        }}
                        onPress={() => selectCategory(category.key)}
                        className={classNames(
                            'flex-1 items-center rounded-lg border-2 p-1',
                            selectedCategory === category.key || completeBaskets[category.key]
                                ? 'border-psx-darkPurple bg-white/40'
                                : 'border-transparent',
                        )}
                    >
                        <Image
                            source={category.image}
                            resizeMode="contain"
                            className="h-28 w-full"
                        />

                        <AppText
                            text={category.label}
                            align="center"
                            className={classNames(
                                'mt-1 text-base font-extrabold',
                                category.key === 'barter' ? 'text-psx-green' : 'text-psx-blue',
                            )}
                        />

                        <AppText
                            text={category.hint}
                            align="center"
                            className="text-[11px] font-semibold text-psx-ink"
                        />
                    </Pressable>
                ))}
            </View>

            <View className="flex-1 flex-row flex-wrap justify-between" style={styles.itemsGrid}>
                {visibleItems.map(item => (
                    <DraggableMiniGameItem
                        key={item.label.en}
                        item={item}
                        onDrop={handleDropItem}
                    />
                ))}
            </View>
            {/* <AppButton
                label={i18n.language === 'ur' ? 'کوئز شروع کریں' : 'Start Quiz'}
                onPress={startQuiz}
                className='bg-psx-green'
            /> */}
        </View>
    );
};

const DraggableMiniGameItem = ({ item, onDrop }) => {
    const pan = useRef(new Animated.ValueXY()).current;
    const [isDragging, setIsDragging] = useState(false);

    const resetPosition = () => {
        Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            friction: 7,
            tension: 80,
            useNativeDriver: true,
        }).start(() => setIsDragging(false));
    };

    const panResponder = useRef(
        PanResponder.create({
            onMoveShouldSetPanResponder: (_, gesture) =>
                Math.abs(gesture.dx) > 4 || Math.abs(gesture.dy) > 4,
            onPanResponderGrant: () => {
                setIsDragging(true);
                pan.setValue({ x: 0, y: 0 });
            },
            onPanResponderMove: (_, gesture) => {
                pan.setValue({ x: gesture.dx, y: gesture.dy });
            },
            onPanResponderRelease: (_, gesture) => {
                onDrop(item, { x: gesture.moveX, y: gesture.moveY }, resetPosition);
            },
            onPanResponderTerminate: resetPosition,
        }),
    ).current;

    return (
        <Animated.View
            {...panResponder.panHandlers}
            className="items-center justify-center rounded-lg border border-gray-200 bg-white p-3"
            style={[
                styles.itemCard,
                styles.draggableCard,
                isDragging && styles.draggingCard,
                { transform: pan.getTranslateTransform() },
            ]}
        >
            {item.image ? (
                <Image
                    source={item.image}
                    resizeMode="contain"
                    style={styles.itemImage}
                />
            ) : (
                <AppText className="text-4xl">{item.icon}</AppText>
            )}
            <AppText text={item.label} align="center" className="mt-2 text-sm font-black" />
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    draggableCard: {
        height: 112,
        marginBottom: 8,
    },
    draggingCard: {
        elevation: 12,
        shadowColor: '#000',
        shadowOffset: { height: 8, width: 0 },
        shadowOpacity: 0.18,
        shadowRadius: 12,
        zIndex: 10,
    },
    itemCard: {
        width: '48%',
    },
    itemImage: {
        height: 54,
        width: '100%',
    },
    itemsGrid: {
        alignContent: 'flex-start',
        paddingBottom: 8,
    },
});

export default MiniGameScreen;
