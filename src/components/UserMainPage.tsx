import { UserProfile } from '../App';
import { ArrowLeft, User, Phone, MapPin, Calendar, AlertCircle, LogOut, ClipboardCheck } from 'lucide-react';

interface UserMainPageProps {
  profile: UserProfile;
  onMatchingRequest: () => void;
  onViewMatches: () => void;
  onLogout: () => void;
  onBack: () => void;
}

export function UserMainPage({ profile, onMatchingRequest, onViewMatches, onLogout, onBack }: UserMainPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="ml-4 text-xl font-semibold">이용자 홈</h1>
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
        {/* 사용자 정보 카드 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <h2 className="text-2xl font-semibold">{profile.name}님</h2>
              <p className="text-gray-600">{profile.age}세</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start">
              <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
              <div className="ml-3">
                <p className="text-sm text-gray-500">주소</p>
                <p className="text-gray-900">{profile.address}</p>
              </div>
            </div>

            <div className="flex items-start">
              <Phone className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
              <div className="ml-3">
                <p className="text-sm text-gray-500">비상연락망</p>
                <p className="text-gray-900">{profile.emergencyContact}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 매칭 요청 버튼 */}
        <button
          onClick={onMatchingRequest}
          className="w-full bg-indigo-600 text-white rounded-2xl py-4 px-6 flex items-center justify-center hover:bg-indigo-700 transition-colors shadow-lg mb-4"
        >
          <Calendar className="w-6 h-6 mr-2" />
          <span className="text-lg font-semibold">병원 동행 요청하기</span>
        </button>

        {/* 매칭 확인 버튼 */}
        <button
          onClick={onViewMatches}
          className="w-full bg-white border-2 border-indigo-600 text-indigo-600 rounded-2xl py-4 px-6 flex items-center justify-center hover:bg-indigo-50 transition-colors shadow-sm"
        >
          <ClipboardCheck className="w-6 h-6 mr-2" />
          <span className="text-lg font-semibold">매칭 확인하기</span>
        </button>

        {/* 안내 문구 */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>자격증을 보유한 전문 동행자가</p>
          <p>병원 방문을 도와드립니다</p>
        </div>
      </div>
    </div>
  );
}