import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";

export const ConfirmDialog = ({ open, title, onClose, onConfirm }) => (
  <Modal open={open} title={title} onClose={onClose}>
    <div className="flex justify-end gap-2">
      <Button variant="ghost" onClick={onClose}>Cancel</Button>
      <Button onClick={onConfirm}>Confirm</Button>
    </div>
  </Modal>
);
