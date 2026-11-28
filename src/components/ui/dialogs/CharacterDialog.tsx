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
      <div className="absolute inset-0 bg-surface/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-surface-container-high rounded-none p-6 max-w-md w-full mx-4 backdrop-blur">
        <div className="flex items-start">
          {dialog.image && (
            <div className="flex-shrink-0 mr-4">
              <img 
                src={dialog.image} 
                alt={dialog.character} 
                className="w-16 h-16 rounded-none object-cover"
              />
            </div>
          )}
          <div className="flex-1">
            <h3 className="text-lg font-headline font-bold text-primary-container mb-2">
              {dialog.character}
            </h3>
            <p className="text-on-surface whitespace-pre-line font-body">
              {dialog.content}
            </p>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-primary-container text-on-primary rounded-none font-headline font-bold hover:bg-primary-fixed-dim focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-surface"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default CharacterDialog;