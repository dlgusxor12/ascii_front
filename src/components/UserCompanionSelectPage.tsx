import { useState } from 'react';
import { ArrowLeft, User, Car, Star, CheckCircle, LogOut } from 'lucide-react';
import { CompanionProfile } from '../App';

interface UserCompanionSelectPageProps {
  onSelectCompanion: (companion: CompanionProfile) => void;
  onLogout: () => void;
  onBack: () => void;
}

export function UserCompanionSelectPage({ onSelectCompanion, onLogout, onBack }: UserCompanionSelectPageProps) {
  // Mock: 동행자들이 수락한 목록
  const availableCompanions: CompanionProfile[] = [
    {
      name: '이동행',
      certification: '간호조무사',
      hasVehicle: true,
      rating: 4.8,
      completedMatches: 127,
      experience: '5년'
    },
    {
      name: '박케어',
      certification: '요양보호사 1급',
      hasVehicle: false,
      rating: 4.9,
      completedMatches: 203,
      experience: '7년'
    },
    {
      name: '최헬퍼',
      certification: '사회복지사 2급',
      hasVehicle: true,
      rating: 4.7,
      completedMatches: 89,
      experience: '3년'
    },
    {
      name: '정동반',
      certification: '간호사',
      hasVehicle: true,
      rating: 5.0,
      completedMatches: 45,
      experience: '2년'
    }
  ];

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
              onClick={() => onSelectCompanion(companion)}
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
