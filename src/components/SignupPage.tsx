import { useState } from 'react';
import { UserType } from '../App';
import { ArrowLeft, Mail, Lock, User, Phone, MapPin, Calendar, Upload, Car, CheckCircle, Heart } from 'lucide-react';

interface SignupPageProps {
  userType: UserType;
  onSignup: (type: UserType) => void;
  onBack: () => void;
}

export function SignupPage({ userType, onSignup, onBack }: SignupPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  // User specific
  const [address, setAddress] = useState('');
  const [birthdate, setBirthdate] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [emergencyName, setEmergencyName] = useState('');
  
  // Companion specific
  const [certification, setCertification] = useState('');
  const [certFile, setCertFile] = useState<string | null>(null);
  const [hasVehicle, setHasVehicle] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock signup - in real app, send to backend
    onSignup(userType);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCertFile(file.name);
    }
  };

  const isUser = userType === 'user';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="ml-4 text-xl font-semibold">
            {isUser ? '이용자 회원가입' : '동행자 회원가입'}
          </h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-6">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-4">
            {isUser ? (
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-blue-600" />
              </div>
            ) : (
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-indigo-600" />
              </div>
            )}
          </div>
          <p className="text-gray-600">
            {isUser 
              ? '병원 동행 서비스 이용을 위해 정보를 입력해주세요' 
              : '어르신을 도와주시기 위해 인증이 필요합니다'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 공통 정보 */}
          <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
            <h3 className="font-semibold text-lg mb-4">기본 정보</h3>
            
            <label className="block">
              <div className="flex items-center mb-2">
                <User className="w-5 h-5 text-gray-600 mr-2" />
                <span className="font-medium text-gray-900">이름</span>
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </label>

            <label className="block">
              <div className="flex items-center mb-2">
                <Mail className="w-5 h-5 text-gray-600 mr-2" />
                <span className="font-medium text-gray-900">이메일</span>
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </label>

            <label className="block">
              <div className="flex items-center mb-2">
                <Lock className="w-5 h-5 text-gray-600 mr-2" />
                <span className="font-medium text-gray-900">비밀번호</span>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="8자 이상 입력해주세요"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
                minLength={8}
              />
            </label>

            <label className="block">
              <div className="flex items-center mb-2">
                <Phone className="w-5 h-5 text-gray-600 mr-2" />
                <span className="font-medium text-gray-900">휴대폰 번호</span>
              </div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="010-0000-0000"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </label>
          </div>

          {/* 이용자 전용 정보 */}
          {isUser && (
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <h3 className="font-semibold text-lg mb-4">추가 정보</h3>
              
              <label className="block">
                <div className="flex items-center mb-2">
                  <MapPin className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="font-medium text-gray-900">주소</span>
                </div>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="서울시 강남구 역삼동 123-45"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </label>

              <label className="block">
                <div className="flex items-center mb-2">
                  <Calendar className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="font-medium text-gray-900">생년월일</span>
                </div>
                <input
                  type="date"
                  value={birthdate}
                  onChange={(e) => setBirthdate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </label>

              <label className="block">
                <div className="flex items-center mb-2">
                  <User className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="font-medium text-gray-900">비상연락망 (이름)</span>
                </div>
                <input
                  type="text"
                  value={emergencyName}
                  onChange={(e) => setEmergencyName(e.target.value)}
                  placeholder="딸: 김민지"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </label>

              <label className="block">
                <div className="flex items-center mb-2">
                  <Phone className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="font-medium text-gray-900">비상연락망 (번호)</span>
                </div>
                <input
                  type="tel"
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  placeholder="010-1234-5678"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </label>
            </div>
          )}

          {/* 동행자 전용 정보 */}
          {!isUser && (
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <h3 className="font-semibold text-lg mb-4">자격 인증</h3>
              
              <label className="block">
                <div className="flex items-center mb-2">
                  <CheckCircle className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="font-medium text-gray-900">자격증 종류</span>
                </div>
                <select
                  value={certification}
                  onChange={(e) => setCertification(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  <option value="">선택해주세요</option>
                  <option value="사회복지사">사회복지사</option>
                  <option value="간호조무사">간호조무사</option>
                  <option value="요양보호사">요양보호사</option>
                </select>
              </label>

              <label className="block">
                <div className="flex items-center mb-2">
                  <Upload className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="font-medium text-gray-900">자격증 이미지 업로드 (OCR 인증)</span>
                </div>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="cert-upload"
                    required
                  />
                  <label
                    htmlFor="cert-upload"
                    className="flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl hover:border-indigo-500 cursor-pointer transition-colors"
                  >
                    {certFile ? (
                      <span className="text-green-600 font-medium flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        {certFile}
                      </span>
                    ) : (
                      <span className="text-gray-600">파일 선택하기</span>
                    )}
                  </label>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  * 자격증 사진을 업로드하면 OCR로 자동 인증됩니다
                </p>
              </label>

              <label className="flex items-center p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasVehicle}
                  onChange={(e) => setHasVehicle(e.target.checked)}
                  className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <Car className="w-5 h-5 text-gray-600 ml-3 mr-2" />
                <span className="font-medium text-gray-900">차량 보유</span>
              </label>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white rounded-2xl py-4 px-6 hover:bg-indigo-700 transition-colors shadow-lg font-semibold text-lg"
          >
            가입 완료
          </button>
        </form>
      </div>
    </div>
  );
}
