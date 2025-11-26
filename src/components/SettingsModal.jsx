import React, { useState } from 'react';
import { X } from 'lucide-react';

export function SettingsModal({ isOpen, onClose, emailLimit, onEmailLimitChange }) {
    const [tempLimit, setTempLimit] = useState(emailLimit);

    const handleSave = () => {
        onEmailLimitChange(tempLimit);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white w-[400px] rounded-lg shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b bg-gray-50">
                    <h2 className="font-bold text-lg">설정</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-black">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            메일 가져오기 개수
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            {[10, 20, 50, 100].map(limit => (
                                <button
                                    key={limit}
                                    onClick={() => setTempLimit(limit)}
                                    className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${tempLimit === limit
                                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                                            : 'border-gray-200 hover:border-gray-300 text-gray-700'
                                        }`}
                                >
                                    최근 {limit}개
                                </button>
                            ))}
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            백그라운드에서 가져올 메일의 최대 개수를 설정합니다.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-2 p-4 border-t bg-gray-50">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        취소
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                    >
                        저장
                    </button>
                </div>
            </div>
        </div>
    );
}
