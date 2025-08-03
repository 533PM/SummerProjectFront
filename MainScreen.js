import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Icon from 'react-native-vector-icons/Ionicons'; // routine icons 용
import styles from './styles';

const { width } = Dimensions.get('window');

// 프로그레스 서클 상수
const SIZE = 200;
const STROKE_WIDTH = 12;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const MainScreen = () => {
  const [progress] = useState(2 / 3);
  const routineItems = [
    { id: 1, icon: 'carrot-outline', title: '1회 채식하기', amount: '1.5kg', difficulty: '상급자', status: 'pending' },
    { id: 2, icon: 'cafe-outline',    title: '텀블러 사용',   amount: '0.2kg', difficulty: '초심자', status: 'completed' },
    { id: 3, icon: 'snow-outline',    title: '선풍기 사용',   amount: '0.6kg', difficulty: '중급자', status: 'pending' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f1f5f2" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerText}>
          제연님 덕분에 지구가 {'\n'}이번 주도 건강해지고 있어요 🍃
        </Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity>
            <Image
              source={require('./assets/recommendation.png')}
              style={styles.headerIcon}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image
              source={require('./assets/bell.png')}
              style={styles.headerIcon}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Progress Circle */}
        <View style={styles.progressContainer}>
          <View style={{ width: SIZE, height: SIZE }}>
            <Svg width={SIZE} height={SIZE}>
              <Circle
                stroke="#e6e6e6"
                fill="none"
                cx={SIZE/2}
                cy={SIZE/2}
                r={RADIUS}
                strokeWidth={STROKE_WIDTH}
              />
              <Circle
                stroke="#4caf50"
                fill="none"
                cx={SIZE/2}
                cy={SIZE/2}
                r={RADIUS}
                strokeWidth={STROKE_WIDTH}
                strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
                strokeLinecap="round"
                rotation="-90"
                origin={`${SIZE/2}, ${SIZE/2}`}
              />
            </Svg>

            {/* 트리 이미지 */}
            <View
              style={{
                position: 'absolute',
                top: STROKE_WIDTH,
                left: STROKE_WIDTH,
                width: SIZE - STROKE_WIDTH * 2,
                height: SIZE - STROKE_WIDTH * 2,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Image
                source={require('./assets/tree.png')}
                style={{ width: '100%', height: '100%', resizeMode: 'contain' }}
              />
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>이번 주 나무심기</Text>
            <Text style={styles.statValue}>3그루</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>감축량</Text>
            <Text style={styles.statValue}>2.1kg</Text>
          </View>
        </View>

        {/* Routine Section */}
        <View style={styles.routineSection}>
          <Text style={styles.sectionTitle}>이번 주 루틴</Text>
          <View style={styles.routineGrid}>
            {routineItems.map(item => (
              <View key={item.id} style={styles.routineCard}>
                <View style={styles.routineIconContainer}>
                  <Icon name={item.icon} size={32} color="#333" />
                  <View
                    style={[
                      styles.routineTag,
                      item.difficulty === '상급자' && { backgroundColor: '#f36062' },
                      item.difficulty === '초심자' && { backgroundColor: '#4caf50' },
                      item.difficulty === '중급자' && { backgroundColor: '#FFA500' },
                    ]}
                  >
                    <Text style={styles.routineTagText}>{item.difficulty}</Text>
                  </View>
                </View>
                <Text style={styles.routineTitle}>{item.title}</Text>
                <Text style={styles.routineAmount}>{item.amount}</Text>
                <TouchableOpacity
                  style={[
                    styles.routineButton,
                    item.status === 'completed' && styles.routineButtonCompleted,
                  ]}
                >
                  <Text
                    style={[
                      styles.routineButtonText,
                      item.status === 'completed' && styles.routineButtonTextCompleted,
                    ]}
                  >
                    {item.status === 'completed' ? '인증완료' : '인증하기'}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* News Section */}
        <View style={styles.newsSection}>
          <View style={styles.newsSectionHeader}>
            <Text style={styles.sectionTitle}>친환경 소식</Text>
            <TouchableOpacity>
              <Text style={styles.moreButton}>더보기</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.newsCard} />
          <View style={styles.newsCard} />
        </View>
      </ScrollView>

      {/* Floating Bottom Navigation */}
      <View style={[styles.bottomNav, { width: width - 40, left: 20, bottom: 20 }]}>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.navIconActive}>
            <Icon name="home" size={24} color="#fff" />
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="calendar-outline" size={24} color="#999" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="person-outline" size={24} color="#999" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default MainScreen;
