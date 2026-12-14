import { useEffect, useId, useRef } from 'react';
import { FiX } from '@with-nx/icons';

import { Flex, IconButton } from '@with-nx/react-ui';
import { useHandleBackdropClick } from '@with-nx/react-hooks';

interface JHModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  fullScreen?: boolean;
}

const JHModal: React.FC<JHModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  fullScreen,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const screenSize = fullScreen ? 'max-w-7xl' : 'max-w-xl';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useHandleBackdropClick(dialogRef, onClose);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={title ? titleId : undefined}
      // Esc closes the dialog natively, so report it to the parent. Skip it
      // when the parent already closed it: onClose may be a toggle.
      onClose={() => {
        if (isOpen) onClose();
      }}
      className={`${screenSize} m-auto w-[calc(100%-2rem)] rounded-2xl bg-surface-color p-0 text-left text-inherit opacity-0 shadow-xl transition-[opacity,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-black/25 open:opacity-100 starting:open:opacity-0`}
    >
      {/* Padding lives here, not on <dialog>, so a click on the dialog element itself is always a backdrop click. */}
      <div className="p-6">
        <Flex className="justify-between items-center mb-6">
          <h2
            id={titleId}
            className="font-medium leading-6 text-on-primary-color"
          >
            {title}
          </h2>
          <IconButton
            type="button"
            onClick={onClose}
            label="Close Modal"
            icon={<FiX size="1.5rem" />}
            className="icon-button p-0 border-none"
          />
        </Flex>
        {children}
      </div>
    </dialog>
  );
};

export default JHModal;
