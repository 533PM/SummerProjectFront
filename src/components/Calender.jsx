import React, { useState } from 'react';
import styled from 'styled-components';

const MAIN_COLOR = '#4CAF50';

// 캘린더 관련 컴포넌트
const CalendarHeader = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-bottom: 8px;
`;
const MonthText = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #222;
  margin-left: 8px;
  letter-spacing: -0.32px;
`;
const DropdownIcon = styled.span`
  display: inline-block;
  margin-left: 4px;
  width: 20px;
  height: 20px;
  vertical-align: middle;
  svg { display: block; }
`;
const CalendarBox = styled.div`
  width: 354px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px 0 rgba(60, 60, 60, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 32px;
  padding: 24px 0 0 0;
  position: relative;
`;
const CalendarRow = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 314px;
  margin: 0 auto;
`;
const DayLabel = styled.div`
  color: #888;
  font-size: 18px;
  font-weight: 500;
  width: 32px;
  text-align: center;
  letter-spacing: -0.32px;
`;
const DateCell = styled.div`
  color: #222;
  font-size: 20px;
  font-weight: ${props => props.bold ? 700 : 400};
  width: 32px;
  height: 32px;
  text-align: center;
  line-height: 32px;
  border-radius: 50%;
  background: ${props => props.active ? '#F5F7F8' : 'none'};
  margin: 0 auto;
  letter-spacing: -0.32px;
`;
const ProgressWrapper = styled.div`
  width: 314px;
  margin: 16px auto 0 auto;
  position: relative;
`;
const ProgressBarBg = styled.div`
  width: 100%;
  height: 12px;
  background: #F1F5F2;
  border-radius: 6px;
`;
const ProgressBar = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 12px;
  background: linear-gradient(90deg, #B6E2C6 0%, #4CAF50 100%);
  border-radius: 6px;
`;
const ProgressLabel = styled.div`
  position: absolute;
  left: 80%;
  top: -28px;
  background: #F5F7F8;
  color: #4CAF50;
  font-size: 18px;
  font-weight: 700;
  padding: 2px 12px;
  border-radius: 8px;
  letter-spacing: -0.32px;
`;
const ViewAllBtn = styled.button`
  width: 100%;
  border: none;
  background: none;
  color: #888;
  font-size: 18px;
  font-weight: 500;
  padding: 18px 0 16px 0;
  border-top: 1px solid #F1F5F2;
  cursor: pointer;
  letter-spacing: -0.32px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
`;

// 탭 관련 컴포넌트
const TabWrapper = styled.div`
  width: 362px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  margin: 24px 0 0 0;
  background: #F5F7F8;
  border-bottom: 2px solid #222;
`;
const Tab = styled.div`
  width: 181px;
  height: 55px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  color: #222;
  letter-spacing: -0.32px;
  background: transparent;
  position: relative;
`;
const TabCount = styled.span`
  color: ${MAIN_COLOR};
  font-size: 22px;
  font-weight: 700;
  margin-left: 6px;
`;
const TabInactive = styled.div`
  width: 181px;
  height: 55px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  color: #888;
  letter-spacing: -0.32px;
  background: transparent;
`;

// 루틴 카드 관련 컴포넌트
const RoutineList = styled.div`
  width: 354px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 8px;
`;
const RoutineCard = styled.div`
  width: 361px;
  height: 145px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 24px 0 rgba(60, 60, 60, 0.08);
  display: flex;
  flex-direction: row;
  align-items: stretch;
  padding: 18px 18px 18px 18px;
  position: relative;
  margin-top: 18px;
  margin-bottom: 0;
  box-sizing: border-box;
`;
const LeftLine = styled.div`
  width: 4px;
  height: 109px;
  background: ${MAIN_COLOR};
  border-radius: 4px;
  margin-right: 14px;
  align-self: center;
`;
const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  min-width: 0;
`;
const TagRow = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
`;
const Tag = styled.span`
  color: ${MAIN_COLOR};
  font-size: 14px;
  font-weight: 700;
  margin-right: 12px;
  letter-spacing: -0.32px;
  font-family: 'Noto Sans KR', sans-serif;
`;
const DateText = styled.span`
  color: #bbb;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.32px;
  font-family: 'Noto Sans KR', sans-serif;
`;
const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #111;
  margin-bottom: 8px;
  letter-spacing: -0.32px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: 'Noto Sans KR', sans-serif;
`;
const Desc = styled.div`
  font-size: 14px;
  color: #222;
  font-weight: 400;
  line-height: 1.5;
  word-break: keep-all;
  letter-spacing: -0.32px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  font-family: 'Noto Sans KR', sans-serif;
`;
const EditIcon = styled.div`
  position: absolute;
  top: 14px;
  right: 18px;
  width: 24px;
  height: 24px;
  color: ${MAIN_COLOR};
  display: flex;
  align-items: center;
  justify-content: center;
`;
const ImageBox = styled.div`
  width: 80px;
  height: 80px;
  background: #F5F5F5;
  border-radius: 12px;
  margin-left: 18px;
  margin-top: 0;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  align-self: center;
`;

// 남은 루틴 카드 컴포넌트
function LeftRoutineCard({ routine }) {
  return (
    <div
      style={{
        width: 173,
        height: 172,
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 4px 24px 0 rgba(60, 60, 60, 0.08)',
        marginLeft: 16,
        position: 'relative',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        padding: 0,
      }}
    >
      {/* 레벨 뱃지 */}
      <span style={{ position: 'absolute', top: 10, right: 10, width: 41, height: 22, fontSize: 14, color: '#fff', background: '#F9A825', borderRadius: 6, padding: '4px 8px', fontWeight: 700, fontFamily: 'Noto Sans KR', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>{routine.level}</span>
      {/* 이미지 상단 중앙 */}
      <div style={{ width: 64, height: 64, margin: '18px auto 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={routine.image} alt="routine" style={{ width: '64px', height: '64px', objectFit: 'contain' }} />
      </div>
      {/* 텍스트 좌측 정렬 */}
      <div style={{ width: '100%', paddingLeft: 16, marginTop: 8 }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: '#111', fontFamily: 'Noto Sans KR', marginBottom: 4 }}>{routine.title}</div>
        <div style={{ fontSize: 20, color: MAIN_COLOR, fontWeight: 500, fontFamily: 'Noto Sans KR', marginBottom: 0 }}>{routine.desc}</div>
      </div>
      {/* 인증하기 버튼 좌측 하단 */}
      <button style={{ fontFamily: 'Noto Sans KR', fontSize: 18, fontWeight: 700, color: '#fff', background: MAIN_COLOR, border: 'none', borderRadius: 20, width: 75, height: 32, position: 'absolute', left: 16, bottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer' }}>인증하기</button>
    </div>
  );
}

// 메인 캘린더 컴포넌트
function RoutineCalendar() {
  const doneRoutines = [
    {
      tag: '1회 채식하기',
      tagColor: '#4CAF50',
      date: '2025.7.26',
      title: '몸이 건강해지는 느낌..',
      desc: '오늘 양상추, 치즈, 토마토로 직접 도시락 만들어서 1회 채식하기 미션을 해봤다. 고기도 안 먹고 건강해진 느낌!',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=80&q=80',
      leftLine: '#FFA8A8',
    },
    {
      tag: '텀블러 사용',
      tagColor: '#4CAF50',
      date: '2025.7.23',
      title: '스타벅스 텀블러 샀음',
      desc: '텀블러 원래 사려고 했었는데 딱 루틴에 떳길래 샀음. 10년은 써야겠다.',
      image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=80&q=80',
      leftLine: '#3F8AF4',
    },
    {
      tag: '에코백 사용',
      tagColor: '#4CAF50',
      date: '2025.7.23',
      title: '일쓰봉이 산더미였는데 깔끔!',
      desc: '에코백 들고다니니까 장볼때 일쓰봉 안사도 되고 너무 좋다~',
      image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=80&q=80',
      leftLine: '#FFA8A8',
    },
    {
      tag: '대중교통 이용',
      tagColor: '#4CAF50',
      date: '2025.7.21',
      title: '원래도 차가 없어서 거저먹는 루틴',
      desc: '오예~~!',
      image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=80&q=80',
      leftLine: '#4CAF50',
    },
  ];

  const leftRoutines = [
    {
      tag: '선풍기 사용',
      tagColor: '#4CAF50',
      level: '중급자',
      levelColor: '#F9A825',
      title: '선풍기 사용',
      desc: '0.6kg',
      image: 'https://cdn-icons-png.flaticon.com/512/168/168734.png',
      button: '인증하기',
    },
  ];

  const [activeTab, setActiveTab] = useState('done');

  return (
    <Container>
      {/* 캘린더 헤더 및 박스 */}
      <CalendarHeader>
        <MonthText>2025년 7월</MonthText>
        <DropdownIcon>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 8l4 4 4-4" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </DropdownIcon>
      </CalendarHeader>
      <CalendarBox>
        <CalendarRow>
          <DayLabel>월</DayLabel>
          <DayLabel>화</DayLabel>
          <DayLabel>수</DayLabel>
          <DayLabel>목</DayLabel>
          <DayLabel>금</DayLabel>
          <DayLabel>토</DayLabel>
          <DayLabel>일</DayLabel>
        </CalendarRow>
        <CalendarRow>
          <DateCell bold>21</DateCell>
          <DateCell>22</DateCell>
          <DateCell bold>23</DateCell>
          <DateCell>24</DateCell>
          <DateCell>25</DateCell>
          <DateCell active>26</DateCell>
          <DateCell>27</DateCell>
        </CalendarRow>
        <ProgressWrapper>
          <ProgressBarBg />
          <ProgressBar style={{ width: '80%' }} />
          <ProgressLabel>80%</ProgressLabel>
        </ProgressWrapper>
        <ViewAllBtn>
          전체 보기
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 5l4 4-4 4" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </ViewAllBtn>
      </CalendarBox>
      {/* 탭 */}
      <TabWrapper>
        <Tab
          style={{
            color: activeTab === 'done' ? '#222' : '#888',
            fontWeight: activeTab === 'done' ? 700 : 500,
            borderBottom: activeTab === 'done' ? '3px solid #222' : 'none',
            background: 'transparent',
            cursor: 'pointer',
          }}
          onClick={() => setActiveTab('done')}
        >
          완료한 루틴 <TabCount>4</TabCount>
        </Tab>
        <TabInactive
          style={{
            color: activeTab === 'left' ? '#222' : '#888',
            fontWeight: activeTab === 'left' ? 700 : 500,
            borderBottom: activeTab === 'left' ? '3px solid #222' : 'none',
            background: 'transparent',
            cursor: 'pointer',
          }}
          onClick={() => setActiveTab('left')}
        >
          남은 루틴 <span style={{ color: MAIN_COLOR, fontWeight: 700, marginLeft: 6 }}>1</span>
        </TabInactive>
      </TabWrapper>
      {/* 루틴 카드 리스트 */}
      {activeTab === 'done' ? (
        <RoutineList>
          {doneRoutines.map((routine, idx) => (
            <RoutineCard key={idx}>
              <LeftLine style={{ background: routine.leftLine }} />
              <CardContent>
                <TagRow>
                  <Tag style={{ color: routine.tagColor }}>{routine.tag}</Tag>
                  <DateText>{routine.date}</DateText>
                </TagRow>
                <Title>{routine.title}</Title>
                <Desc>{routine.desc}</Desc>
              </CardContent>
              <ImageBox>
                <img src={routine.image} alt="routine" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12 }} />
              </ImageBox>
              <EditIcon>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.5 3.5L16.5 5.5M15.207 2.793a1 1 0 0 1 1.414 1.414l-8.5 8.5a1 1 0 0 1-.293.207l-3 1a1 1 0 0 1-1.263-1.263l1-3a1 1 0 0 1 .207-.293l8.5-8.5Z" stroke={MAIN_COLOR} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </EditIcon>
            </RoutineCard>
          ))}
        </RoutineList>
      ) : (
        <RoutineList style={{ alignItems: 'flex-start' }}>
          {leftRoutines.map((routine, idx) => (
            <LeftRoutineCard key={idx} routine={routine} />
          ))}
        </RoutineList>
      )}
    </Container>
  );
}

const Container = styled.div`
  width: 393px;
  height: 852px;
  background: #F1F5F2;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Noto Sans KR', sans-serif;
  letter-spacing: -0.32px;
`;

export default RoutineCalendar;