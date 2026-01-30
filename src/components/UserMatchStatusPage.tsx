import { useState } from 'react';
import { ArrowLeft, User, MapPin, Calendar, Clock, Star, CheckCircle, LogOut, Building2, Car, Phone } from 'lucide-react';
import { CompanionProfile } from '../App';

interface UserMatchStatusPageProps {
  selectedCompanion: CompanionProfile;
  onLogout: () => void;
  onBack: () => void;
}

export function UserMatchStatusPage({ selectedCompanion, onLogout, onBack }: UserMatchStatusPageProps) {
  const [isCompleted, setIsCompleted] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const matchingInfo = {
    hospital: '서울대학교병원',
    department: '내과',
    date: '2026-02-03',
    time: '10:00',
    location: '서울시 강남구 역삼동 123-45'
  };

  const handleCompleteService = () => {
    setIsCompleted(true);
    setShowReview(true);
  };

  const handleSubmitReview = () => {
    if (rating === 0) {
      alert('별점을 선택해주세요.');
      return;
    }
    alert(`리뷰가 제출되었습니다!\n별점: ${rating}점`);
    setShowReview(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="ml-4 text-xl font-semibold">매칭 현황</h1>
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
        {/* 매칭 상태 */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">매칭이 완료되었습니다!</h2>
          <p className="text-gray-600">동행자가 곧 출발합니다</p>
        </div>

        {/* 동행자 정보 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h3 className="font-semibold text-lg mb-4">동행자 정보</h3>
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-indigo-600" />
            </div>
            <div className="ml-4 flex-1">
              <h4 className="text-xl font-semibold">{selectedCompanion.name}</h4>
              <p className="text-gray-600">{selectedCompanion.certification}</p>
              <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                <span>경력 {selectedCompanion.experience}</span>
                <span>•</span>
                <span>완료 {selectedCompanion.completedMatches}건</span>
              </div>
            </div>
            <div className="flex items-center">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="ml-1 font-semibold">{selectedCompanion.rating}</span>
            </div>
          </div>
          
          {selectedCompanion.hasVehicle && (
            <div className="flex items-center text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
              <Car className="w-5 h-5 mr-2" />
              <span>차량 보유</span>
            </div>
          )}

          <button className="w-full mt-4 bg-green-600 text-white rounded-xl py-3 px-4 flex items-center justify-center hover:bg-green-700 transition-colors">
            <Phone className="w-5 h-5 mr-2" />
            전화 연결
          </button>
        </div>

        {/* 예약 정보 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h3 className="font-semibold text-lg mb-4">예약 정보</h3>
          <div className="space-y-3">
            <div className="flex items-center">
              <Building2 className="w-5 h-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-500">병원</p>
                <p className="font-medium">{matchingInfo.hospital}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Building2 className="w-5 h-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-500">진료과</p>
                <p className="font-medium">{matchingInfo.department}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Calendar className="w-5 h-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-500">날짜</p>
                <p className="font-medium">{matchingInfo.date}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Clock className="w-5 h-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-500">시간</p>
                <p className="font-medium">{matchingInfo.time}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 지도 (Mock) */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="h-64 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center relative">
            <MapPin className="w-12 h-12 text-indigo-600 absolute top-1/4 left-1/2 transform -translate-x-1/2" />
            <div className="absolute bottom-4 left-4 bg-white rounded-lg px-3 py-2 shadow-md">
              <p className="text-sm font-medium">동행자가 이동 중입니다</p>
              <p className="text-xs text-gray-500">약 5분 소요</p>
            </div>
          </div>
        </div>

        {/* 동행 완료 버튼 (Mock) */}
        {!isCompleted && (
          <button
            onClick={handleCompleteService}
            className="w-full mt-6 bg-green-600 text-white rounded-2xl py-4 px-6 hover:bg-green-700 transition-colors shadow-lg font-semibold text-lg"
          >
            동행 서비스 완료
          </button>
        )}

        {/* 리뷰 작성 섹션 */}
        {showReview && (
          <div className="mt-6 bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-semibold text-lg mb-4">동행자 리뷰 작성</h3>
            
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-3">동행 서비스는 어떠셨나요?</p>
              <div className="flex items-center justify-center gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-12 h-12 ${
                        star <= (hoverRating || rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <p className="text-center text-sm text-gray-500">
                {rating === 0 && '별점을 선택해주세요'}
                {rating === 1 && '⭐ 많이 아쉬워요'}
                {rating === 2 && '⭐⭐ 아쉬워요'}
                {rating === 3 && '⭐⭐⭐ 보통이에요'}
                {rating === 4 && '⭐⭐⭐⭐ 좋아요'}
                {rating === 5 && '⭐⭐⭐⭐⭐ 아주 좋아요'}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowReview(false)}
                className="flex-1 bg-gray-200 text-gray-700 rounded-xl py-3 px-4 hover:bg-gray-300 transition-colors font-semibold"
              >
                나중에 하기
              </button>
              <button
                onClick={handleSubmitReview}
                disabled={rating === 0}
                className="flex-1 bg-indigo-600 text-white rounded-xl py-3 px-4 hover:bg-indigo-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                리뷰 제출
              </button>
            </div>
          </div>
        )}

        {/* 리뷰 완료 메시지 */}
        {isCompleted && !showReview && (
          <div className="mt-6 bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold text-lg text-green-900 mb-2">동행 서비스가 완료되었습니다</h3>
            <p className="text-green-700 mb-4">리뷰를 작성해 주셔서 감사합니다!</p>
          </div>
        )}
      </div>
    </div>
  );
}
