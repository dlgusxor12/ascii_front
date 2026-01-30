import { useState } from 'react';
import { UserProfile, CompanionProfile, MatchingRequest } from '../App';
import { ArrowLeft, LogOut, User, Phone, MapPin, AlertCircle, Calendar, Clock, Building2, Pill, Car, Star, CheckCircle, Mic, FileText, Edit3, Play, Download } from 'lucide-react';

interface GuardianMainPageProps {
  elderProfile: UserProfile;
  matchingRequest: MatchingRequest | null;
  companionProfile: CompanionProfile | null;
  recordings: {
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
    }
  }[];
  onLogout: () => void;
  onBack: () => void;
}

type TabType = 'overview' | 'recording' | 'notes';

export function GuardianMainPage({ 
  elderProfile, 
  matchingRequest, 
  companionProfile,
  recordings,
  onLogout, 
  onBack 
}: GuardianMainPageProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [specialNotes, setSpecialNotes] = useState(elderProfile.notes.join('\n'));

  const isMatched = !!companionProfile && !!matchingRequest;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="ml-4 text-xl font-semibold">보호자 페이지</h1>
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

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-4 font-medium transition-colors relative ${
                activeTab === 'overview'
                  ? 'text-indigo-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              현황 및 정보
              {activeTab === 'overview' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('recording')}
              className={`px-6 py-4 font-medium transition-colors relative ${
                activeTab === 'recording'
                  ? 'text-indigo-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              진료 기록
              {activeTab === 'recording' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('notes')}
              className={`px-6 py-4 font-medium transition-colors relative ${
                activeTab === 'notes'
                  ? 'text-indigo-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              특이사항 관리
              {activeTab === 'notes' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* 현황 및 정보 탭 */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* 이용자 정보 */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold text-lg mb-4">보호하시는 분의 정보</h3>
              
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h4 className="text-2xl font-semibold">{elderProfile.name}님</h4>
                  <p className="text-gray-600">{elderProfile.age}세</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500">주소</p>
                    <p className="text-gray-900">{elderProfile.address}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500">비상연락망</p>
                    <p className="text-gray-900">{elderProfile.emergencyContact}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 매칭 현황 */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold text-lg mb-4">매칭 현황</h3>
              
              {!isMatched ? (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="w-10 h-10 text-gray-400" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">현재 매칭된 동행이 없습니다</h4>
                  <p className="text-gray-600">병원 동행이 필요하시면 매칭을 요청해주세요.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center bg-green-50 border border-green-200 rounded-xl p-4">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-green-900">매칭이 완료되었습니다</p>
                      <p className="text-sm text-green-700">동행자가 배정되어 병원 방문을 도와드립니다</p>
                    </div>
                  </div>

                  {/* 동행자 정보 */}
                  <div>
                    <h4 className="font-semibold mb-3">동행자 정보</h4>
                    <div className="border border-gray-200 rounded-xl p-4">
                      <div className="flex items-center mb-3">
                        <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div className="ml-3 flex-1">
                          <h5 className="font-semibold text-lg">{companionProfile.name}</h5>
                          <p className="text-sm text-gray-600">{companionProfile.certification}</p>
                        </div>
                        <div className="flex items-center">
                          <Star className="w-5 h-5 text-yellow-400 fill-current" />
                          <span className="ml-1 font-semibold">{companionProfile.rating}</span>
                        </div>
                      </div>
                      {companionProfile.hasVehicle && (
                        <div className="flex items-center text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
                          <Car className="w-5 h-5 mr-2" />
                          <span>차량 보유</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 병원 및 약국 정보 (매칭 후) */}
            {isMatched && matchingRequest && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="font-semibold text-lg mb-4">방문 예정 정보</h3>
                
                <div className="space-y-4">
                  {/* 병원 정보 */}
                  <div className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center mb-3">
                      <Building2 className="w-6 h-6 text-blue-600 mr-3" />
                      <h4 className="font-semibold">병원 정보</h4>
                    </div>
                    <div className="ml-9 space-y-2">
                      <div>
                        <p className="text-sm text-gray-500">병원명</p>
                        <p className="font-medium">{matchingRequest.hospital}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">진료과</p>
                        <p className="font-medium">{matchingRequest.department}</p>
                      </div>
                      <div className="flex gap-4">
                        <div>
                          <p className="text-sm text-gray-500">날짜</p>
                          <p className="font-medium flex items-center">
                            <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                            {matchingRequest.date}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">시간</p>
                          <p className="font-medium flex items-center">
                            <Clock className="w-4 h-4 mr-1 text-gray-400" />
                            {matchingRequest.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 약국 정보 */}
                  <div className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center mb-3">
                      <Pill className="w-6 h-6 text-green-600 mr-3" />
                      <h4 className="font-semibold">약국 정보</h4>
                    </div>
                    <div className="ml-9 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">온누리약국</p>
                          <p className="text-sm text-gray-600">병원에서 도보 2분</p>
                        </div>
                        <button className="text-indigo-600 text-sm font-medium hover:underline">
                          길찾기
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">중앙약국</p>
                          <p className="text-sm text-gray-600">병원에서 도보 3분</p>
                        </div>
                        <button className="text-indigo-600 text-sm font-medium hover:underline">
                          길찾기
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 진료 기록 탭 */}
        {activeTab === 'recording' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">진료 녹음 및 요약</h3>
                <span className="text-sm text-gray-500">{recordings.length}건의 기록</span>
              </div>

              {recordings.length === 0 ? (
                <div className="text-center py-8">
                  <Mic className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">아직 진료 기록이 없습니다</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recordings.map((record) => (
                    <div key={record.id} className="border border-gray-200 rounded-xl p-5">
                      {/* 기록 헤더 */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-lg mb-1">{record.hospital}</h4>
                          <div className="flex items-center gap-3 text-sm text-gray-600">
                            <span>{record.department}</span>
                            <span>•</span>
                            <span>{record.date}</span>
                            <span>•</span>
                            <span className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {record.duration}
                            </span>
                          </div>
                        </div>
                        <button className="text-indigo-600 hover:bg-indigo-50 rounded-lg p-2 transition-colors">
                          <Download className="w-5 h-5" />
                        </button>
                      </div>

                      {/* 요약 정보 */}
                      <div className="bg-blue-50 rounded-lg p-4 mb-4">
                        <h5 className="font-semibold text-blue-900 mb-3 flex items-center">
                          <FileText className="w-5 h-5 mr-2" />
                          진료 요약
                        </h5>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm font-medium text-blue-800 mb-1">진단 결과</p>
                            <p className="text-sm text-blue-900">{record.summary.diagnosis}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-blue-800 mb-1">주의사항</p>
                            <ul className="text-sm text-blue-900 list-disc list-inside space-y-1">
                              {record.summary.precautions.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-blue-800 mb-1">처방약</p>
                            <ul className="text-sm text-blue-900 list-disc list-inside space-y-1">
                              {record.summary.prescription.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-blue-800 mb-1">다음 진료 일정</p>
                            <p className="text-sm text-blue-900">{record.summary.nextVisit}</p>
                          </div>
                        </div>
                      </div>

                      {/* 전체 대화 내용 (STT) */}
                      <details className="group">
                        <summary className="cursor-pointer list-none">
                          <div className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-900">
                            <Play className="w-4 h-4 mr-2 group-open:rotate-90 transition-transform" />
                            전체 대화 내용 보기
                          </div>
                        </summary>
                        <div className="mt-3 p-4 bg-gray-50 rounded-lg">
                          <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
                            {record.transcript}
                          </pre>
                        </div>
                      </details>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 특이사항 관리 탭 */}
        {activeTab === 'notes' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center mb-4">
                <Edit3 className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="font-semibold text-lg">특이사항 작성</h3>
              </div>
              
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-amber-800">
                  <AlertCircle className="w-4 h-4 inline mr-1" />
                  작성하신 특이사항은 동행자에게 전달되어 더 나은 케어를 제공하는 데 도움이 됩니다.
                </p>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">현재 등록된 특이사항</h4>
                {elderProfile.notes.length > 0 ? (
                  <div className="space-y-2">
                    {elderProfile.notes.map((note, index) => (
                      <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                        <p className="text-sm text-gray-700">{note}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">등록된 특이사항이 없습니다.</p>
                )}
              </div>

              <div>
                <label className="block mb-2">
                  <span className="font-medium text-gray-900">새로운 특이사항 추가</span>
                  <p className="text-sm text-gray-500 mt-1 mb-3">
                    예: 대기시간이 길면 힘들어 하심, 보행 속도가 느림, 귀가 잘 안 들림 등
                  </p>
                </label>
                <textarea
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder="특이사항을 자세히 작성해주세요. 여러 줄로 작성 가능합니다."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  rows={6}
                />
              </div>

              <button className="mt-4 bg-indigo-600 text-white rounded-xl py-3 px-6 hover:bg-indigo-700 transition-colors font-semibold">
                저장하기
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}