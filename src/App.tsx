import { useState } from 'react';
import { MainPage } from './components/MainPage';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { UserMainPage } from './components/UserMainPage';
import { UserMatchingPage } from './components/UserMatchingPage';
import { UserCompanionSelectPage } from './components/UserCompanionSelectPage';
import { UserMatchStatusPage } from './components/UserMatchStatusPage';
import { CompanionMainPage } from './components/CompanionMainPage';
import { CompanionDashboard } from './components/CompanionDashboard';
import { GuardianMainPage } from './components/GuardianMainPage';

export type UserType = 'user' | 'companion' | 'guardian' | null;
export type PageType = 'main' | 'login' | 'signup' | 'user-main' | 'user-matching' | 'user-companion-select' | 'user-match-status' | 'companion-main' | 'companion-dashboard' | 'guardian-main';

export interface MatchingRequest {
  hospital: string;
  department: string;
  date: string;
  time: string;
  location: string;
}

export interface UserProfile {
  name: string;
  age: number;
  address: string;
  emergencyContact: string;
  notes: string[];
}

export interface CompanionProfile {
  name: string;
  certification: string;
  hasVehicle: boolean;
  rating: number;
  completedMatches: number;
  experience: string;
  photo?: string;
}

export interface RecordingData {
  id: number;
  date: string;
  hospital: string;
  department: string;
  duration: string;
  transcript: string;
  summary: {
    diagnosis: string;
    precautions: string[];
    nextVisit: string;
    prescription: string[];
  };
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('main');
  const [userType, setUserType] = useState<UserType>(null);
  const [matchingRequest, setMatchingRequest] = useState<MatchingRequest | null>(null);
  const [isMatched, setIsMatched] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | CompanionProfile | null>(null);
  const [selectedCompanion, setSelectedCompanion] = useState<CompanionProfile | null>(null);
  const [recordings, setRecordings] = useState<RecordingData[]>([
    {
      id: 1,
      date: '2026-01-25',
      hospital: '서울대학교병원',
      department: '내과',
      duration: '15:30',
      transcript: '의사: 혈압이 조금 높으시네요. 꾸준히 약을 드시고 계신가요?\n환자: 네, 매일 아침 먹고 있어요.\n의사: 좋습니다. 다만 염분 섭취를 줄이시는 것이 좋겠습니다. 짠 음식은 피해주세요.\n환자: 알겠습니다.\n의사: 다음 진료는 한 달 후에 오시면 됩니다. 처방전 드릴게요.',
      summary: {
        diagnosis: '고혈압 관리 중',
        precautions: ['염분 섭취 줄이기', '규칙적인 약 복용'],
        nextVisit: '2026-02-25',
        prescription: ['아모디핀 5mg - 1일 1회', '아스피린 100mg - 1일 1회']
      }
    },
    {
      id: 2,
      date: '2026-01-15',
      hospital: '삼성서울병원',
      department: '정형외과',
      duration: '12:20',
      transcript: '의사: 무릎 통증은 좀 어떠세요?\n환자: 계단 오르내릴 때 많이 아파요.\n의사: MRI 결과상 연골이 많이 닳아있습니다. 수술까지는 아니고, 물리치료와 약물치료를 병행하시죠.\n환자: 수술은 안 해도 되나요?\n의사: 네, 지금은 괜찮습니다. 다만 무리한 운동은 피하시고요.',
      summary: {
        diagnosis: '퇴행성 관절염',
        precautions: ['무리한 운동 피하기', '계단 이용 줄이기', '물리치료 주 2회'],
        nextVisit: '2026-02-15',
        prescription: ['소염진통제 - 1일 2회 (통증 시)']
      }
    }
  ]);

  // Mock data
  const userProfile: UserProfile = {
    name: '김순자',
    age: 75,
    address: '서울시 강남구 역삼동 123-45',
    emergencyContact: '010-1234-5678 (딸: 김민지)',
    notes: [
      '[1번째 매칭] 대기시간 길면 힘들어 함, 보행 속도 느림',
      '[2번째 매칭] 약 설명 천천히 해주시면 좋아함'
    ]
  };

  const companionProfile: CompanionProfile = {
    name: '이동행',
    certification: '간호조무사',
    hasVehicle: true,
    rating: 4.8,
    completedMatches: 5,
    experience: '5년간 병원에서의 경력',
    photo: 'https://example.com/photo.jpg'
  };

  const handleUserTypeSelect = (type: UserType) => {
    setUserType(type);
    setCurrentPage('login');
  };

  const handleLogin = (type: UserType) => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === 'user') {
      setCurrentUser(userProfile);
      setCurrentPage('user-main');
    } else if (type === 'companion') {
      setCurrentUser(companionProfile);
      setCurrentPage('companion-main');
    } else if (type === 'guardian') {
      setCurrentUser(userProfile); // 보호자는 이용자 정보를 관리
      setCurrentPage('guardian-main');
    }
  };

  const handleSignup = (type: UserType) => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === 'user') {
      setCurrentUser(userProfile);
      setCurrentPage('user-main');
    } else if (type === 'companion') {
      setCurrentUser(companionProfile);
      setCurrentPage('companion-main');
    } else if (type === 'guardian') {
      setCurrentUser(userProfile);
      setCurrentPage('guardian-main');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setUserType(null);
    setMatchingRequest(null);
    setIsMatched(false);
    setCurrentPage('main');
  };

  const handleMatchingRequest = (request: MatchingRequest) => {
    setMatchingRequest(request);
    setCurrentPage('user-matching');
    // Simulate matching process
    setTimeout(() => {
      setIsMatched(true);
    }, 2000);
  };

  const handleCompanionAccept = () => {
    // Create matching request from selected user if not already set
    if (!matchingRequest) {
      setMatchingRequest({
        hospital: '서울대학교병원',
        department: '내과',
        date: '2026-02-03',
        time: '10:00',
        location: userProfile.address
      });
    }
    setCurrentPage('companion-dashboard');
  };

  const handleSaveRecording = (recording: RecordingData) => {
    setRecordings(prev => [recording, ...prev]);
  };

  const handleBack = () => {
    if (currentPage === 'login') {
      setCurrentPage('main');
      setUserType(null);
    } else if (currentPage === 'signup') {
      setCurrentPage('login');
    } else if (currentPage === 'user-matching') {
      setCurrentPage('user-main');
      setIsMatched(false);
      setMatchingRequest(null);
    } else if (currentPage === 'user-companion-select') {
      setCurrentPage('user-main');
    } else if (currentPage === 'user-match-status') {
      setCurrentPage('user-companion-select');
    } else if (currentPage === 'user-main' || currentPage === 'companion-main' || currentPage === 'guardian-main') {
      setCurrentPage('main');
      setUserType(null);
    } else if (currentPage === 'companion-dashboard') {
      setCurrentPage('companion-main');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage === 'main' && (
        <MainPage onSelectUserType={handleUserTypeSelect} />
      )}
      
      {currentPage === 'login' && (
        <LoginPage 
          userType={userType}
          onLogin={handleLogin}
          onSignup={() => setCurrentPage('signup')}
          onBack={handleBack}
        />
      )}
      
      {currentPage === 'signup' && (
        <SignupPage
          userType={userType}
          onSignup={handleSignup}
          onBack={handleBack}
        />
      )}
      
      {currentPage === 'user-main' && (
        <UserMainPage 
          profile={userProfile}
          onMatchingRequest={() => setCurrentPage('user-matching')}
          onViewMatches={() => setCurrentPage('user-companion-select')}
          onLogout={handleLogout}
          onBack={handleBack}
        />
      )}
      
      {currentPage === 'user-matching' && (
        <UserMatchingPage
          profile={userProfile}
          matchingRequest={matchingRequest}
          isMatched={isMatched}
          companionProfile={companionProfile}
          onSubmitRequest={handleMatchingRequest}
          onLogout={handleLogout}
          onBack={handleBack}
        />
      )}
      
      {currentPage === 'user-companion-select' && (
        <UserCompanionSelectPage
          onSelectCompanion={(companion) => {
            setSelectedCompanion(companion);
            setCurrentPage('user-match-status');
          }}
          onLogout={handleLogout}
          onBack={handleBack}
        />
      )}
      
      {currentPage === 'user-match-status' && selectedCompanion && (
        <UserMatchStatusPage
          selectedCompanion={selectedCompanion}
          onLogout={handleLogout}
          onBack={handleBack}
        />
      )}
      
      {currentPage === 'companion-main' && (
        <CompanionMainPage
          profile={companionProfile}
          onAcceptMatching={handleCompanionAccept}
          onLogout={handleLogout}
          onBack={handleBack}
        />
      )}
      
      {currentPage === 'companion-dashboard' && (
        <CompanionDashboard
          userProfile={userProfile}
          matchingRequest={matchingRequest || {
            hospital: '서울대학교병원',
            department: '내과',
            date: '2026-02-03',
            time: '10:00',
            location: userProfile.address
          }}
          onSaveRecording={handleSaveRecording}
          onLogout={handleLogout}
          onBack={handleBack}
        />
      )}
      
      {currentPage === 'guardian-main' && (
        <GuardianMainPage
          elderProfile={userProfile}
          matchingRequest={matchingRequest}
          companionProfile={isMatched ? companionProfile : null}
          recordings={recordings}
          onLogout={handleLogout}
          onBack={handleBack}
        />
      )}
    </div>
  );
}

export default App;