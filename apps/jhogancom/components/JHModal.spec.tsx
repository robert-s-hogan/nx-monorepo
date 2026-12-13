import { fireEvent, render, screen } from '@testing-library/react';
import JHModal from './JHModal';

// jsdom has no showModal()/close(); these mirror what the browser does to the element.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
});

function renderOpenModal(onClose: () => void) {
  render(
    <JHModal isOpen onClose={onClose} title="Contact Me">
      <textarea aria-label="Message" />
    </JHModal>
  );
  return screen.getByRole('dialog');
}

describe('JHModal backdrop', () => {
  it('closes when a click starts and ends on the backdrop', () => {
    const onClose = jest.fn();
    const dialog = renderOpenModal(onClose);

    fireEvent.mouseDown(dialog);
    fireEvent.click(dialog);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('stays open when a drag starts inside and ends on the backdrop', () => {
    const onClose = jest.fn();
    const dialog = renderOpenModal(onClose);

    // Browsers target the click at the common ancestor, the <dialog> itself.
    fireEvent.mouseDown(screen.getByRole('textbox', { name: 'Message' }));
    fireEvent.click(dialog);

    expect(onClose).not.toHaveBeenCalled();
  });
});
