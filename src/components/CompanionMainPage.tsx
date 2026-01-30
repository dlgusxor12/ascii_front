import { useState } from 'react';
import { CompanionProfile } from '../App';
import { ArrowLeft, User, Award, Car, Star, MapPin, Power, Calendar, Clock, AlertCircle, LogOut } from 'lucide-react';

interface CompanionMainPageProps {
  profile: CompanionProfile;
  onAcceptMatching: () => void;
  onLogout: () => void;
  onBack: () => void;
}

interface NearbyUser {
  id: number;
  name: string;
  age: number;
  hospital: string;
  department: string;
  date: string;
  time: string;
  distance: number;
  address: string;
  notes: string[];
  position: { x: number; y: number };
  emergencyContact: string;
}

type ViewMode = 'map' | 'matched-list';

export function CompanionMainPage({ profile, onAcceptMatching, onLogout, onBack }: CompanionMainPageProps) {
  const [isActive, setIsActive] = useState(false);
  const [selectedUser, setSelectedUser] = useState<NearbyUser | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [acceptedRequests, setAcceptedRequests] = useState<number[]>([]);
  const [matchedUsers, setMatchedUsers] = useState<NearbyUser[]>([]);

  const nearbyUsers: NearbyUser[] = [
    {
      id: 1,
      name: '김순자',
      age: 75,
      hospital: '서울대학교병원',
      department: '내과',
      date: '2026-02-03',
      time: '10:00',
      distance: 0.8,
      address: '서울시 강남구 역삼동 123-45',
      notes: ['대기시간 길면 힘들어 함', '보행 속도 느림'],
      position: { x: 35, y: 45 },
      emergencyContact: '010-1234-5678'
    },
    {
      id: 2,
      name: '이영희',
      age: 68,
      hospital: '삼성서울병원',
      department: '정형외과',
      date: '2026-02-03',
      time: '14:30',
      distance: 1.2,
      address: '서울시 강남구 대치동 456-78',
      notes: ['보청기 착용 중'],
      position: { x: 60, y: 30 },
      emergencyContact: '010-8765-4321'
    },
    {
      id: 3,
      name: '박철수',
      age: 72,
      hospital: '강남세브란스병원',
      department: '안과',
      date: '2026-02-03',
      time: '11:00',
      distance: 1.5,
      address: '서울시 강남구 삼성동 789-12',
      notes: ['시력이 좋지 않음', '천천히 안내 필요'],
      position: { x: 45, y: 65 },
      emergencyContact: '010-5555-5555'
    }
  ];

  const handleAcceptRequest = (user: NearbyUser) => {
    if (!acceptedRequests.includes(user.id)) {
      setAcceptedRequests(prev => [...prev, user.id]);
      
      // Mock: 이용자가 선택했다고 가정하고 2초 후 매칭된 목록에 추가
      setTimeout(() => {
        setMatchedUsers(prev => [...prev, user]);
      }, 2000);
    }
  };

  const handleStartService = (user: NearbyUser) => {
    setSelectedUser(user);
    onAcceptMatching();
  };

  // 매칭된 동행 목록 화면
  if (viewMode === 'matched-list') {
    return (
      <div className="min-h-screen bg-gray-50 overflow-y-auto scrollbar-hide">
        {/* Header */}
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center">
              <button onClick={() => setViewMode('map')} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="ml-4 text-xl font-semibold">매칭된 동행 목록</h1>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5 mr-1" />
              <span className="text-sm font-medium">로그아웃</span>
            </button>
          </div>
        </div>

        <div className="max-w-2xl mx-auto p-6">
          {matchedUsers.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
              <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">매칭된 이용자가 없습니다</h2>
              <p className="text-gray-600 mb-6">이용자가 선택할 때까지 기다려주세요</p>
              <button
                onClick={() => setViewMode('map')}
                className="bg-indigo-600 text-white rounded-xl py-3 px-6 hover:bg-indigo-700 transition-colors font-semibold"
              >
                지도로 돌아가기
              </button>
            </div>
          ) : (
            <>
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-6">
                <h2 className="font-semibold text-green-900 mb-2 flex items-center">
                  <Star className="w-5 h-5 mr-2" />
                  {matchedUsers.length}명의 이용자가 회원님을 선택했습니다
                </h2>
                <p className="text-sm text-green-700">동행할 이용자를 선택해주세요</p>
              </div>

              <div className="space-y-4">
                {matchedUsers.map(user => (
                  <div
                    key={user.id}
                    className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer border-2 border-transparent hover:border-indigo-200"
                    onClick={() => handleStartService(user)}
                  >
                    <div className="flex items-start mb-4">
                      <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-8 h-8 text-indigo-600" />
                      </div>
                      <div className="ml-4 flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-xl font-semibold">{user.name}님</h3>
                          <span className="text-sm text-gray-500">{user.age}세</span>
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1.5 text-gray-400" />
                            <span>{user.address}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1.5 text-gray-400" />
                            <span>{user.date} {user.time}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">병원 정보</span>
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium">{user.hospital}</p>
                        <p className="text-sm text-gray-600">{user.department}</p>
                        <div className="flex items-center text-sm text-gray-500 mt-2">
                          <MapPin className="w-4 h-4 mr-1" />
                          <span>거리 {user.distance}km</span>
                        </div>
                      </div>
                    </div>

                    {user.notes.length > 0 && (
                      <div className="bg-amber-50 rounded-lg p-3 border border-amber-100 mb-4">
                        <div className="flex items-start mb-2">
                          <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 mr-2 flex-shrink-0" />
                          <span className="text-sm font-semibold text-gray-900">특이사항</span>
                        </div>
                        {user.notes.map((note, idx) => (
                          <p key={idx} className="text-sm text-gray-700 ml-6">{note}</p>
                        ))}
                      </div>
                    )}

                    <button className="w-full bg-indigo-600 text-white rounded-xl py-3 px-4 hover:bg-indigo-700 transition-colors font-semibold">
                      이 이용자와 동행 시작하기
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // 메인 지도 화면
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="ml-4 text-xl font-semibold">동행자 홈</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsActive(!isActive)}
              className={`flex items-center px-4 py-2 rounded-lg font-semibold transition-colors ${
                isActive 
                  ? 'bg-green-600 text-white hover:bg-green-700' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <Power className="w-5 h-5 mr-2" />
              {isActive ? '매칭 활성화됨' : '매칭 비활성화'}
            </button>
            
            <button
              onClick={onLogout}
              className="flex items-center px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5 mr-1" />
              <span className="text-sm font-medium">로그아웃</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 왼쪽: 프로필 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-indigo-600" />
                </div>
                <div className="ml-4">
                  <h2 className="text-2xl font-semibold">{profile.name}님</h2>
                  <div className="flex items-center mt-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-medium">{profile.rating}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                  <Award className="w-5 h-5 text-blue-600 mr-3" />
                  <span className="text-sm font-medium">{profile.certification}</span>
                </div>
                
                {profile.hasVehicle && (
                  <div className="flex items-center p-3 bg-green-50 rounded-lg">
                    <Car className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-sm font-medium">차량 보유</span>
                  </div>
                )}
              </div>
            </div>

            {!isActive && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-4">
                <p className="text-sm text-amber-800 text-center">
                  매칭을 활성화하면 주변 이용자를<br />확인할 수 있습니다
                </p>
              </div>
            )}

            {/* 매칭된 이용자 보기 버튼 - 항상 표시 */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <button
                onClick={() => setViewMode('matched-list')}
                className="w-full bg-green-600 text-white rounded-xl py-4 px-4 hover:bg-green-700 transition-colors font-semibold text-lg"
              >
                매칭된 이용자 보기 ({matchedUsers.length})
              </button>
            </div>

            {isActive && selectedUser && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="font-semibold text-lg mb-4">선택한 이용자</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xl font-semibold mb-1">{selectedUser.name}님</h4>
                    <p className="text-gray-600">{selectedUser.age}세</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-start">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5 mr-2 flex-shrink-0" />
                      <p className="text-sm text-gray-600">{selectedUser.address}</p>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                      <p className="text-sm text-gray-600">{selectedUser.date} {selectedUser.time}</p>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                      <p className="text-sm text-gray-600">{selectedUser.distance}km 거리</p>
                    </div>
                  </div>

                  {selectedUser.notes.length > 0 && (
                    <div className="bg-amber-50 rounded-lg p-3 border border-amber-100">
                      <div className="flex items-start mb-2">
                        <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 mr-2 flex-shrink-0" />
                        <span className="text-sm font-semibold text-gray-900">특이사항</span>
                      </div>
                      {selectedUser.notes.map((note, idx) => (
                        <p key={idx} className="text-sm text-gray-700 ml-6">{note}</p>
                      ))}
                    </div>
                  )}

                  {acceptedRequests.includes(selectedUser.id) ? (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                      <p className="text-sm font-medium text-green-700">수락 완료 - 이용자의 선택을 기다리는 중</p>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleAcceptRequest(selectedUser)}
                      className="w-full bg-indigo-600 text-white rounded-xl py-3 px-4 hover:bg-indigo-700 transition-colors font-semibold"
                    >
                      동행 수락하기
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 오른쪽: 지도 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden h-[600px]">
              <div className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 relative">
                {/* 지도 배경 */}
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="gray" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                {isActive && nearbyUsers.map(user => (
                  <button
                    key={user.id}
                    onClick={() => setSelectedUser(user)}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-110 ${
                      selectedUser?.id === user.id ? 'scale-125 z-10' : ''
                    }`}
                    style={{ 
                      left: `${user.position.x}%`, 
                      top: `${user.position.y}%` 
                    }}
                  >
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${
                        selectedUser?.id === user.id 
                          ? 'bg-indigo-600 ring-4 ring-indigo-200' 
                          : 'bg-blue-600'
                      }`}>
                        <User className="w-6 h-6 text-white" />
                      </div>
                      
                      {selectedUser?.id === user.id && (
                        <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-xl p-3 w-48 z-20">
                          <p className="font-semibold text-sm">{user.name}님</p>
                          <p className="text-xs text-gray-600 mt-1">{user.hospital}</p>
                          <p className="text-xs text-gray-600">{user.department}</p>
                          <div className="flex items-center mt-2 text-xs text-gray-500">
                            <MapPin className="w-3 h-3 mr-1" />
                            {user.distance}km
                          </div>
                        </div>
                      )}
                    </div>
                  </button>
                ))}

                {!isActive && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Power className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 font-medium">매칭을 활성화해주세요</p>
                    </div>
                  </div>
                )}

                {isActive && (
                  <div className="absolute bottom-4 right-4 bg-white rounded-lg px-4 py-3 shadow-md">
                    <p className="text-sm font-medium text-gray-900">주변 이용자: {nearbyUsers.length}명</p>
                    <p className="text-xs text-gray-500 mt-1">마커를 클릭하여 상세정보를 확인하세요</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}