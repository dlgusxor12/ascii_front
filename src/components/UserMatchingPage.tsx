import { useState } from 'react';
import { MatchingRequest, UserProfile, CompanionProfile } from '../App';
import { ArrowLeft, Building2, Calendar, Clock, MapPin, User, Car, Star, Loader2, CheckCircle, Phone, LogOut } from 'lucide-react';

interface UserMatchingPageProps {
  profile: UserProfile;
  matchingRequest: MatchingRequest | null;
  isMatched: boolean;
  companionProfile: CompanionProfile;
  onSubmitRequest: (request: MatchingRequest) => void;
  onLogout: () => void;
  onBack: () => void;
}

export function UserMatchingPage({
  profile,
  matchingRequest,
  isMatched,
  companionProfile,
  onSubmitRequest,
  onLogout,
  onBack
}: UserMatchingPageProps) {
  const [step, setStep] = useState<'select' | 'confirm' | 'matching' | 'selecting-companion'>('select');
  const [formData, setFormData] = useState<MatchingRequest>({
    hospital: '',
    department: '',
    date: '',
    time: '',
    location: profile.address
  });
  const [isCompleted, setIsCompleted] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [availableCompanions, setAvailableCompanions] = useState<CompanionProfile[]>([]);
  const [selectedCompanion, setSelectedCompanion] = useState<CompanionProfile | null>(null);

  const hospitals = [
    { name: '서울대학교병원', departments: ['내과', '정형외과', '안과', '피부과'] },
    { name: '삼성서울병원', departments: ['내과', '신경과', '이비인후과', '치과'] },
    { name: '강남세브란스병원', departments: ['내과', '심장내과', '소화기내과', '호흡기내과'] }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirm');
    onSubmitRequest(formData);
    
    // 2초 후 이용자 홈으로 돌아가기
    setTimeout(() => {
      onBack();
    }, 2000);
  };

  const handleSelectCompanion = (companion: CompanionProfile) => {
    setSelectedCompanion(companion);
    // 잠시 후 매칭 완료 처리
    setTimeout(() => {
      setStep('matching');
    }, 500);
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
    alert(`리뷰가 제출되었습니다!\n별점: ${rating}점\n${reviewComment ? `코멘트: ${reviewComment}` : ''}`);
    setShowReview(false);
    // 실제로는 백엔드에 리뷰 저장
  };

  if (step === 'select') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="ml-4 text-xl font-semibold">병원 선택</h1>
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
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 병원 선택 */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <label className="block mb-3">
                <div className="flex items-center mb-2">
                  <Building2 className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="font-semibold text-gray-900">병원</span>
                </div>
                <select
                  value={formData.hospital}
                  onChange={(e) => setFormData({ ...formData, hospital: e.target.value, department: '' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  <option value="">병원을 선택해주세요</option>
                  {hospitals.map(h => (
                    <option key={h.name} value={h.name}>{h.name}</option>
                  ))}
                </select>
              </label>

              {formData.hospital && (
                <label className="block mt-4">
                  <div className="flex items-center mb-2">
                    <Building2 className="w-5 h-5 text-gray-600 mr-2" />
                    <span className="font-semibold text-gray-900">진료과</span>
                  </div>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  >
                    <option value="">진료과를 선택해주세요</option>
                    {hospitals.find(h => h.name === formData.hospital)?.departments.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            {/* 날짜 및 시간 */}
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <label className="block">
                <div className="flex items-center mb-2">
                  <Calendar className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="font-semibold text-gray-900">날짜</span>
                </div>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </label>

              <label className="block">
                <div className="flex items-center mb-2">
                  <Clock className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="font-semibold text-gray-900">예약 시간</span>
                </div>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </label>
            </div>

            {/* 출발지 */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <label className="block">
                <div className="flex items-center mb-2">
                  <MapPin className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="font-semibold text-gray-900">출발지</span>
                </div>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white rounded-2xl py-4 px-6 hover:bg-indigo-700 transition-colors shadow-lg font-semibold text-lg"
            >
              매칭 요청하기
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 매칭 요청 완료 화면
  if (step === 'confirm') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="ml-4 text-xl font-semibold">매칭 요청</h1>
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

        <div className="max-w-2xl mx-auto p-6 flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center w-full">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">매칭 요청이 완료되었습니다</h2>
            <p className="text-gray-600">동행자가 수락하면 알림을 보내드립니다</p>
          </div>
        </div>
      </div>
    );
  }

  // 동행자 선택 화면
  if (step === 'selecting-companion') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="ml-4 text-xl font-semibold">동행자 선택</h1>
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
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-6">
            <h2 className="font-semibold text-blue-900 mb-2 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              {availableCompanions.length}명의 동행자가 수락했습니다
            </h2>
            <p className="text-sm text-blue-700">원하시는 동행자를 선택해주세요</p>
          </div>

          <div className="space-y-4">
            {availableCompanions.map((companion, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer border-2 border-transparent hover:border-indigo-200"
                onClick={() => handleSelectCompanion(companion)}
              >
                <div className="flex items-start mb-4">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-8 h-8 text-indigo-600" />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-xl font-semibold">{companion.name}</h3>
                      <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full">
                        <Star className="w-5 h-5 text-yellow-400 fill-current" />
                        <span className="ml-1 font-semibold text-gray-900">{companion.rating}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-2">{companion.certification}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>경력 {companion.experience}</span>
                      <span>•</span>
                      <span>완료 {companion.completedMatches}건</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {companion.hasVehicle && (
                    <div className="inline-flex items-center bg-green-50 text-green-700 rounded-lg px-3 py-1.5 text-sm">
                      <Car className="w-4 h-4 mr-1.5" />
                      <span>차량 보유</span>
                    </div>
                  )}
                </div>

                <button className="w-full mt-4 bg-indigo-600 text-white rounded-xl py-3 px-4 hover:bg-indigo-700 transition-colors font-semibold">
                  이 동행자 선택하기
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 매칭 중 & 완료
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
          {!isMatched ? (
            <>
              <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
              </div>
              <h2 className="text-2xl font-semibold mb-2">동행자를 찾고 있습니다</h2>
              <p className="text-gray-600">잠시만 기다려주세요...</p>
            </>
          ) : (
            <>
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-semibold mb-2">매칭이 완료되었습니다!</h2>
              <p className="text-gray-600">동행자가 곧 출발합니다</p>
            </>
          )}
        </div>

        {isMatched && (
          <>
            {/* 동행자 정보 */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <h3 className="font-semibold text-lg mb-4">동행자 정보</h3>
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-indigo-600" />
                </div>
                <div className="ml-4 flex-1">
                  <h4 className="text-xl font-semibold">{selectedCompanion ? selectedCompanion.name : companionProfile.name}</h4>
                  <p className="text-gray-600">{selectedCompanion ? selectedCompanion.certification : companionProfile.certification}</p>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                    {selectedCompanion && (
                      <>
                        <span>경력 {selectedCompanion.experience}</span>
                        <span>•</span>
                        <span>완료 {selectedCompanion.completedMatches}건</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="ml-1 font-semibold">{selectedCompanion ? selectedCompanion.rating : companionProfile.rating}</span>
                </div>
              </div>
              
              {(selectedCompanion ? selectedCompanion.hasVehicle : companionProfile.hasVehicle) && (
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
                    <p className="font-medium">{matchingRequest?.hospital}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Building2 className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">진료과</p>
                    <p className="font-medium">{matchingRequest?.department}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">날짜</p>
                    <p className="font-medium">{matchingRequest?.date}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">시간</p>
                    <p className="font-medium">{matchingRequest?.time}</p>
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
                <button
                  onClick={() => setShowReview(true)}
                  className="text-indigo-600 hover:text-indigo-700 font-medium text-sm"
                >
                  리뷰 다시 작성하기
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}