import React from 'react';
import CharacterDialog from './CharacterDialog';
import { useDialogSystem } from '../../../hooks/useDialogSystem';

const DialogOverlay: React.FC = () => {
  const { dialogState, closeDialog } = useDialogSystem();
  
  // For now, we only implement CharacterDialog
  // In the future, we'll add SystemDialog and ChoiceDialog
  return (
    <>
      <CharacterDialog dialog={dialogState} onClose={closeDialog} />
    </>
  );
};

export default DialogOverlay;