import { useState, useCallback } from 'react';

export type DialogType = 'character' | 'system' | 'choice';

export interface DialogOption {
  id: string;
  text: string;
  action: () => void;
}

export interface DialogState {
  isOpen: boolean;
  type: DialogType;
  title?: string;
  content?: string;
  character?: string;
  image?: string;
  options?: DialogOption[];
}

export const useDialogSystem = () => {
  const [dialogState, setDialogState] = useState<DialogState>({
    isOpen: false,
    type: 'character',
  });

  const openCharacterDialog = useCallback((character: string, content: string, image?: string) => {
    setDialogState({
      isOpen: true,
      type: 'character',
      character,
      content,
      image,
    });
  }, []);

  const openSystemDialog = useCallback((title: string, content: string) => {
    setDialogState({
      isOpen: true,
      type: 'system',
      title,
      content,
    });
  }, []);

  const openChoiceDialog = useCallback((title: string, options: DialogOption[]) => {
    setDialogState({
      isOpen: true,
      type: 'choice',
      title,
      options,
    });
  }, []);

  const closeDialog = useCallback(() => {
    setDialogState(prev => ({
      ...prev,
      isOpen: false,
    }));
  }, []);

  return {
    dialogState,
    openCharacterDialog,
    openSystemDialog,
    openChoiceDialog,
    closeDialog,
  };
};