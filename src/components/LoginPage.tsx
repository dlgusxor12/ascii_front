import { useState } from 'react';
import { UserType } from '../App';
import { ArrowLeft, Mail, Lock, User, Heart, Phone, Shield } from 'lucide-react';

interface LoginPageProps {
  userType: UserType;
  onLogin: (type: UserType) => void;
  onSignup: () => void;
  onBack: () => void;
}

type LoginTab = 'user' | 'guardian';

export function LoginPage({ userType, onLogin, onSignup, onBack }: LoginPageProps) {
  const [loginTab, setLoginTab] = useState<LoginTab>('user');
  
  // 일반 이용자 로그인
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // 보호자 로그인
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [sentCode, setSentCode] = useState('');

  const handleUserLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(userType);
  };

  const handleSendCode = () => {
    // Mock: 인증번호 전송 (실제로는 백엔드 API 호출)
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setSentCode(code);
    setIsCodeSent(true);
    alert(`인증번호가 전송되었습니다: ${code}\n(실제 서비스에서는 SMS로 전송됩니다)`);
  };

  const handleGuardianLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock: 인증번호 확인
    if (verificationCode === sentCode) {
      onLogin('guardian'); // 보호자로 로그인
    } else {
      alert('인증번호가 일치하지 않습니다.');
    }
  };

  const isUser = userType === 'user';
  const isCompanion = userType === 'companion';

  // 동행자는 일반 로그인만 가능
  if (isCompanion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
        <div className="p-4">
          <button onClick={onBack} className="p-2 hover:bg-white/50 rounded-lg transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center p-4 md:p-6">
          <div className="w-full max-w-md">
            <div className="text-center mb-6 md:mb-8">
              <div className="flex items-center justify-center mb-3 md:mb-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 md:w-8 md:h-8 text-indigo-600" />
                </div>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">동행자 로그인</h1>
              <p className="text-sm md:text-base text-gray-600">어르신을 도와주세요</p>
            </div>

            <form onSubmit={handleUserLogin} className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-4 md:space-y-6">
              <div>
                <label className="block mb-2">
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
              </div>

              <div>
                <label className="block mb-2">
                  <div className="flex items-center mb-2">
                    <Lock className="w-5 h-5 text-gray-600 mr-2" />
                    <span className="font-medium text-gray-900">비밀번호</span>
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white rounded-xl py-3 px-4 hover:bg-indigo-700 transition-colors font-semibold text-base md:text-lg shadow-lg"
              >
                로그인
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={onSignup}
                  className="text-sm md:text-base text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  계정이 없으신가요? 회원가입
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // 이용자 로그인 (일반 이용자 + 보호자)
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <div className="p-4">
        <button onClick={onBack} className="p-2 hover:bg-white/50 rounded-lg transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center p-4 md:p-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-6 md:mb-8">
            <div className="flex items-center justify-center mb-3 md:mb-4">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
              </div>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">이용자 로그인</h1>
            <p className="text-sm md:text-base text-gray-600">병원 동행 서비스를 이용하세요</p>
          </div>

          {/* 탭 선택 */}
          <div className="bg-white rounded-t-2xl shadow-xl">
            <div className="flex border-b">
              <button
                onClick={() => setLoginTab('user')}
                className={`flex-1 py-3 md:py-4 px-3 md:px-6 font-semibold text-sm md:text-base transition-colors ${
                  loginTab === 'user'
                    ? 'text-indigo-600 border-b-2 border-indigo-600 bg-white'
                    : 'text-gray-500 hover:text-gray-700 bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center">
                  <User className="w-4 h-4 md:w-5 md:h-5 mr-1 md:mr-2" />
                  <span className="hidden sm:inline">이용자 로그인</span>
                  <span className="sm:hidden">이용자</span>
                </div>
              </button>
              <button
                onClick={() => setLoginTab('guardian')}
                className={`flex-1 py-3 md:py-4 px-3 md:px-6 font-semibold text-sm md:text-base transition-colors ${
                  loginTab === 'guardian'
                    ? 'text-indigo-600 border-b-2 border-indigo-600 bg-white'
                    : 'text-gray-500 hover:text-gray-700 bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center">
                  <Shield className="w-4 h-4 md:w-5 md:h-5 mr-1 md:mr-2" />
                  <span className="hidden sm:inline">보호자 로그인</span>
                  <span className="sm:hidden">보호자</span>
                </div>
              </button>
            </div>

            {/* 일반 이용자 로그인 폼 */}
            {loginTab === 'user' && (
              <form onSubmit={handleUserLogin} className="p-8 space-y-6">
                <div>
                  <label className="block mb-2">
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
                </div>

                <div>
                  <label className="block mb-2">
                    <div className="flex items-center mb-2">
                      <Lock className="w-5 h-5 text-gray-600 mr-2" />
                      <span className="font-medium text-gray-900">비밀번호</span>
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      required
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white rounded-xl py-3 px-4 hover:bg-indigo-700 transition-colors font-semibold text-lg shadow-lg"
                >
                  로그인
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={onSignup}
                    className="text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    계정이 없으신가요? 회원가입
                  </button>
                </div>
              </form>
            )}

            {/* 보호자 로그인 폼 */}
            {loginTab === 'guardian' && (
              <form onSubmit={handleGuardianLogin} className="p-8 space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-blue-800">
                    <Shield className="w-4 h-4 inline mr-1" />
                    보호자님은 전화번호 인증으로 간편하게 로그인하실 수 있습니다.
                  </p>
                </div>

                <div>
                  <label className="block mb-2">
                    <div className="flex items-center mb-2">
                      <Phone className="w-5 h-5 text-gray-600 mr-2" />
                      <span className="font-medium text-gray-900">전화번호</span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="010-0000-0000"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                      />
                      <button
                        type="button"
                        onClick={handleSendCode}
                        disabled={!phoneNumber || isCodeSent}
                        className={`px-4 py-3 rounded-xl font-medium whitespace-nowrap transition-colors ${
                          !phoneNumber || isCodeSent
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700'
                        }`}
                      >
                        {isCodeSent ? '전송완료' : '인증번호 전송'}
                      </button>
                    </div>
                  </label>
                </div>

                {isCodeSent && (
                  <div className="animate-fadeIn">
                    <label className="block mb-2">
                      <div className="flex items-center mb-2">
                        <Lock className="w-5 h-5 text-gray-600 mr-2" />
                        <span className="font-medium text-gray-900">인증번호</span>
                      </div>
                      <input
                        type="text"
                        value={verificationCode}
                        onChange={(e) => setVerificationCode(e.target.value)}
                        placeholder="6자리 인증번호 입력"
                        maxLength={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-center text-2xl tracking-widest"
                        required
                      />
                      <p className="text-sm text-gray-500 mt-2">
                        인증번호가 전송되었습니다. 문자를 확인해주세요.
                      </p>
                    </label>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!isCodeSent || !verificationCode}
                  className={`w-full rounded-xl py-3 px-4 transition-colors font-semibold text-lg shadow-lg ${
                    !isCodeSent || !verificationCode
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  로그인
                </button>

                <div className="text-center pt-4 border-t">
                  <p className="text-sm text-gray-600 mb-2">보호자 계정이 처음이신가요?</p>
                  <button
                    type="button"
                    onClick={onSignup}
                    className="text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    보호자 회원가입
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}