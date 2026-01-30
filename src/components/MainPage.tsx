import { UserType } from '../App';
import { Users, Heart } from 'lucide-react';

interface MainPageProps {
  onSelectUserType: (type: UserType) => void;
}

export function MainPage({ onSelectUserType }: MainPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-6 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center mb-8 md:mb-12">
        <div className="flex items-center justify-center mb-3 md:mb-4">
          <Heart className="w-10 h-10 md:w-12 md:h-12 text-indigo-600" fill="currentColor" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">함께동행</h1>
        <p className="text-base md:text-lg text-gray-600">어르신을 위한 병원 동행 서비스</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full max-w-md md:max-w-4xl">
        {/* 이용자 카드 */}
        <button
          onClick={() => onSelectUserType('user')}
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
        >
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-100 rounded-full flex items-center justify-center mb-3 md:mb-4">
              <Users className="w-8 h-8 md:w-10 md:h-10 text-blue-600" />
            </div>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">이용자</h2>
            <p className="text-sm md:text-base text-gray-600 text-center">
              병원 동행이 필요한<br />어르신 및 보호자
            </p>
          </div>
        </button>

        {/* 동행자 카드 */}
        <button
          onClick={() => onSelectUserType('companion')}
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
        >
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-3 md:mb-4">
              <Heart className="w-8 h-8 md:w-10 md:h-10 text-indigo-600" />
            </div>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">동행자</h2>
            <p className="text-sm md:text-base text-gray-600 text-center">
              어르신의 병원 방문을<br />도와드리는 전문가
            </p>
          </div>
        </button>
      </div>

      <div className="mt-8 md:mt-12 text-center text-xs md:text-sm text-gray-500">
        <p>자격증을 보유한 전문 동행자가 함께합니다</p>
      </div>
    </div>
  );
}
