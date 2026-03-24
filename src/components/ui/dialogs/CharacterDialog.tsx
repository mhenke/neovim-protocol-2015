import React from 'react';
import { DialogState } from '../../../hooks/useDialogSystem';

interface CharacterDialogProps {
  dialog: DialogState;
  onClose: () => void;
}

const CharacterDialog: React.FC<CharacterDialogProps> = ({ dialog, onClose }) => {
  if (!dialog.isOpen || dialog.type !== 'character') {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="relative bg-gray-800 border border-green-500 rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex items-start">
          {dialog.image && (
            <div className="flex-shrink-0 mr-4">
              <img 
                src={dialog.image} 
                alt={dialog.character} 
                className="w-16 h-16 rounded-full object-cover border border-green-500"
              />
            </div>
          )}
          <div className="flex-1">
            <h3 className="text-lg font-bold text-green-400 mb-2">
              {dialog.character}
            </h3>
            <p className="text-gray-200 whitespace-pre-line">
              {dialog.content}
            </p>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default CharacterDialog;