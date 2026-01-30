import { UserProfile, MatchingRequest } from '../App';
import { ArrowLeft, User, MapPin, Phone, Clock, Building2, Pill, Home, AlertCircle, CheckCircle2, LogOut, Mic, Square, Play, Pause, Save } from 'lucide-react';
import { useState, useEffect } from 'react';

interface CompanionDashboardProps {
  userProfile: UserProfile;
  matchingRequest: MatchingRequest;
  onSaveRecording: (recording: any) => void;
  onLogout: () => void;
  onBack: () => void;
}

interface TimelineItem {
  time: string;
  title: string;
  location: string;
  completed: boolean;
}

export function CompanionDashboard({ userProfile, matchingRequest, onSaveRecording, onLogout, onBack }: CompanionDashboardProps) {
  // Ensure matchingRequest exists with default values
  const safeMatchingRequest = matchingRequest || {
    hospital: '병원 정보 없음',
    department: '진료과 정보 없음',
    date: '',
    time: '',
    location: userProfile.address
  };

  // 녹음 상태 관리
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordedTranscript, setRecordedTranscript] = useState('');
  const [showRecordingResult, setShowRecordingResult] = useState(false);

  // 타임라인 상태 관리
  const [timelineSteps, setTimelineSteps] = useState<TimelineItem[]>([
    {
      time: '',
      title: '이용자 위치로 출발',
      location: userProfile.address,
      completed: false
    },
    {
      time: '',
      title: '이용자 픽업',
      location: userProfile.address,
      completed: false
    },
    {
      time: '',
      title: '병원 도착 및 접수',
      location: safeMatchingRequest.hospital,
      completed: false
    },
    {
      time: '',
      title: '진료 시작',
      location: `${safeMatchingRequest.hospital} ${safeMatchingRequest.department}`,
      completed: false
    },
    {
      time: '',
      title: '약국 방문',
      location: '병원 인근 약국',
      completed: false
    },
    {
      time: '',
      title: '귀가 완료',
      location: userProfile.address,
      completed: false
    }
  ]);

  // 녹음 시간 카운터
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording && !isPaused) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    setIsPaused(false);
    setRecordingTime(0);
    setRecordedTranscript('');
    setShowRecordingResult(false);
  };

  const handlePauseResume = () => {
    setIsPaused(!isPaused);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
    
    // Mock STT 결과 생성
    const mockTranscript = `의사: 안녕하세요, 오늘은 어디가 불편하세요?
환자: 요즘 허리가 너무 아파요. 앉았다 일어날 때 특히 심해요.
의사: 언제부터 아프셨나요?
환자: 한 2주 전부터요.
의사: MRI 촬영을 해보시죠. 디스크 문제일 수 있습니다.
환자: 네, 알겠습니다.
의사: 일단 소염진통제를 처방해드릴게요. 무거운 것은 들지 마시고 따뜻하게 찜질하세요.
환자: 감사합니다, 선생님.`;
    
    setRecordedTranscript(mockTranscript);
    setShowRecordingResult(true);
  };

  const handleSaveRecording = () => {
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0];
    
    // Mock AI 요약 생성
    const newRecording = {
      id: Date.now(),
      date: dateStr,
      hospital: safeMatchingRequest.hospital,
      department: safeMatchingRequest.department,
      duration: formatTime(recordingTime),
      transcript: recordedTranscript,
      summary: {
        diagnosis: '허리 통증, 디스크 의심',
        precautions: ['무거운 것 들지 않기', '따뜻하게 찜질하기', 'MRI 촬영 필요'],
        nextVisit: '2026-02-10',
        prescription: ['소염진통제 - 1일 3회 (식후)']
      }
    };

    onSaveRecording(newRecording);
    alert('진료 녹음이 저장되었습니다!\n보호자 페이지에서 확인할 수 있습니다.');
    setShowRecordingResult(false);
    setRecordingTime(0);
    setRecordedTranscript('');
  };

  // 타임라인 단계 완료 처리
  const handleCompleteStep = (index: number) => {
    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    setTimelineSteps(prev => prev.map((step, idx) => {
      if (idx === index) {
        return { ...step, completed: true, time: timeString };
      }
      return step;
    }));
  };

  // 다음 완료 가능한 단계 찾기
  const getNextIncompleteStepIndex = () => {
    return timelineSteps.findIndex(step => !step.completed);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="ml-4 text-xl font-semibold">동행 진행 중</h1>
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

      <div className="max-w-4xl mx-auto p-6">
        {/* 이용자 정보 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h3 className="font-semibold text-lg mb-4">이용자 정보</h3>
          
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div className="ml-4 flex-1">
              <h4 className="text-xl font-semibold">{userProfile.name}님</h4>
              <p className="text-gray-600">{userProfile.age}세</p>
            </div>
            <button className="bg-green-600 text-white rounded-lg px-4 py-2 flex items-center hover:bg-green-700 transition-colors">
              <Phone className="w-5 h-5 mr-2" />
              전화
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start">
              <MapPin className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-500">주소</p>
                <p className="text-gray-900">{userProfile.address}</p>
              </div>
            </div>

            <div className="flex items-start">
              <Phone className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-500">비상연락망</p>
                <p className="text-gray-900">{userProfile.emergencyContact}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 특이사항 */}
        <div className="bg-amber-50 rounded-2xl shadow-sm p-6 mb-6 border border-amber-100">
          <div className="flex items-center mb-3">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            <h3 className="ml-2 font-semibold text-gray-900">이용자 특이사항</h3>
          </div>
          <div className="space-y-2">
            {userProfile.notes.map((note, index) => (
              <div key={index} className="flex items-start">
                <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                <p className="text-sm text-gray-700 leading-relaxed">{note}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-amber-200">
            <label className="block">
              <span className="text-sm font-medium text-gray-900 mb-2 block">추가 메모 작성</span>
              <textarea
                placeholder="이용자의 특성을 기록해주세요. 다음 동행자에게 전달됩니다."
                className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                rows={3}
              />
            </label>
            <button className="mt-2 bg-amber-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-amber-700 transition-colors">
              메모 저장
            </button>
          </div>
        </div>

        {/* 진료 녹음 섹션 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-center mb-4">
            <Mic className="w-5 h-5 text-indigo-600 mr-2" />
            <h3 className="font-semibold text-gray-900">진료 녹음</h3>
          </div>

          {!isRecording && !showRecordingResult && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mic className="w-10 h-10 text-indigo-600" />
              </div>
              <p className="text-gray-600 mb-4">진료 내용을 녹음하여 보호자에게 전달하세요</p>
              <button
                onClick={handleStartRecording}
                className="bg-indigo-600 text-white rounded-xl px-6 py-3 hover:bg-indigo-700 transition-colors font-semibold flex items-center mx-auto"
              >
                <Mic className="w-5 h-5 mr-2" />
                녹음 시작
              </button>
            </div>
          )}

          {isRecording && (
            <div className="text-center py-8">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                isPaused ? 'bg-yellow-100' : 'bg-red-100 animate-pulse'
              }`}>
                <Mic className={`w-10 h-10 ${isPaused ? 'text-yellow-600' : 'text-red-600'}`} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{formatTime(recordingTime)}</div>
              <p className="text-gray-600 mb-6">
                {isPaused ? '일시정지됨' : '녹음 중...'}
              </p>
              
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handlePauseResume}
                  className="bg-yellow-600 text-white rounded-xl px-6 py-3 hover:bg-yellow-700 transition-colors font-semibold flex items-center"
                >
                  {isPaused ? (
                    <>
                      <Play className="w-5 h-5 mr-2" />
                      재개
                    </>
                  ) : (
                    <>
                      <Pause className="w-5 h-5 mr-2" />
                      일시정지
                    </>
                  )}
                </button>
                <button
                  onClick={handleStopRecording}
                  className="bg-red-600 text-white rounded-xl px-6 py-3 hover:bg-red-700 transition-colors font-semibold flex items-center"
                >
                  <Square className="w-5 h-5 mr-2" />
                  녹음 종료
                </button>
              </div>
            </div>
          )}

          {showRecordingResult && (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mr-2" />
                  <span className="font-semibold text-green-900">녹음이 완료되었습니다</span>
                </div>
                <p className="text-sm text-green-700">녹음 시간: {formatTime(recordingTime)}</p>
              </div>

              <div className="border border-gray-200 rounded-xl p-4">
                <h4 className="font-semibold mb-3 flex items-center">
                  <Mic className="w-5 h-5 mr-2 text-indigo-600" />
                  STT 변환 결과
                </h4>
                <div className="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
                  <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
                    {recordedTranscript}
                  </pre>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowRecordingResult(false);
                    setRecordingTime(0);
                    setRecordedTranscript('');
                  }}
                  className="flex-1 bg-gray-200 text-gray-700 rounded-xl py-3 px-4 hover:bg-gray-300 transition-colors font-semibold"
                >
                  취소
                </button>
                <button
                  onClick={handleSaveRecording}
                  className="flex-1 bg-indigo-600 text-white rounded-xl py-3 px-4 hover:bg-indigo-700 transition-colors font-semibold flex items-center justify-center"
                >
                  <Save className="w-5 h-5 mr-2" />
                  저장 및 보호자에게 전달
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 오늘 일정 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h3 className="font-semibold text-lg mb-4">오늘 일정</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center p-4 bg-blue-50 rounded-xl">
              <Building2 className="w-8 h-8 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">병원</p>
                <p className="font-semibold">{safeMatchingRequest.hospital}</p>
                <p className="text-sm text-gray-600">{safeMatchingRequest.department}</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-indigo-50 rounded-xl">
              <Clock className="w-8 h-8 text-indigo-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">예약 시간</p>
                <p className="font-semibold">{safeMatchingRequest.time}</p>
                <p className="text-sm text-gray-600">{safeMatchingRequest.date}</p>
              </div>
            </div>
          </div>

          {/* 타임라인 */}
          <div className="space-y-4">
            {timelineSteps.map((item, index) => {
              const nextStepIndex = getNextIncompleteStepIndex();
              const isNextStep = index === nextStepIndex;
              
              return (
                <div key={index} className="flex items-start">
                  <div className="flex flex-col items-center mr-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      item.completed 
                        ? 'bg-green-600' 
                        : isNextStep
                        ? 'bg-indigo-600 animate-pulse'
                        : 'bg-gray-300'
                    }`}>
                      {item.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : (
                        <div className="w-3 h-3 bg-white rounded-full" />
                      )}
                    </div>
                    {index < timelineSteps.length - 1 && (
                      <div className={`w-0.5 h-12 ${item.completed ? 'bg-green-600' : 'bg-gray-300'}`} />
                    )}
                  </div>
                  
                  <div className="flex-1 pb-4">
                    <div className="flex items-start justify-between mb-1 gap-3">
                      <div className="flex-1">
                        <h4 className={`font-semibold ${item.completed ? 'text-gray-900' : isNextStep ? 'text-indigo-600' : 'text-gray-500'}`}>
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-600">{item.location}</p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {item.completed && item.time && (
                          <span className="text-sm font-medium text-green-600">
                            {item.time}
                          </span>
                        )}
                        
                        {isNextStep && (
                          <button
                            onClick={() => handleCompleteStep(index)}
                            className="bg-indigo-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap"
                          >
                            완료 기록
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 주변 정보 */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="font-semibold text-lg mb-4">주변 정보</h3>
          
          <div className="space-y-3">
            <div className="flex items-center p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <Pill className="w-6 h-6 text-green-600 mr-3" />
              <div className="flex-1">
                <p className="font-medium">온누리약국</p>
                <p className="text-sm text-gray-600">병원에서 도보 2분</p>
              </div>
              <button className="text-indigo-600 text-sm font-medium">
                길찾기
              </button>
            </div>

            <div className="flex items-center p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <Pill className="w-6 h-6 text-green-600 mr-3" />
              <div className="flex-1">
                <p className="font-medium">중앙약국</p>
                <p className="text-sm text-gray-600">병원에서 도보 3분</p>
              </div>
              <button className="text-indigo-600 text-sm font-medium">
                길찾기
              </button>
            </div>
          </div>
        </div>

        {/* 동행 완료 버튼 */}
        <button 
          onClick={onBack}
          className="w-full bg-indigo-600 text-white rounded-2xl py-4 px-6 hover:bg-indigo-700 transition-colors shadow-lg font-semibold text-lg"
        >
          동행 완료 처리
        </button>
      </div>
    </div>
  );
}