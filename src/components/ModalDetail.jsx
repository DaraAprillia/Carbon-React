import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader
} from "flowbite-react";

export default function ModalDetail({ openModal, handleClose, data, title }) {
  if (!data) return null;

  const index = data.intensity?.index;
  const colorClass =
    index === 'very high' ? 'text-red-500' :
    index === 'moderate'  ? 'text-yellow-500' :
    index === 'low'       ? 'text-green-400' :
    'text-green-600';

  return (
    <Modal dismissible show={openModal} onClose={handleClose}>
      <ModalHeader>
        {title}
      </ModalHeader>

      <ModalBody>
        <div className="space-y-6">

          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <p className="text-xs text-white">Dari</p>
              <p className="text-white font-small">
                {new Date(data.from).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
            <div>
              <p className="text-xs text-white">Sampai</p>
              <p className="text-white font-small">
                {new Date(data.to).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-sm text-white">Carbon Intensity</p>
            <h2 className={`text-4xl font-bold ${colorClass}`}>
              {data.intensity?.actual ?? data.intensity?.forecast ?? 0}
              <span className="text-sm text-gray-400 ml-1">
                gCO₂/kWh
              </span>
            </h2>
            <p className="text-sm text-gray-400">
              Index: {data.intensity?.index}
            </p>
          </div>

        </div>
      </ModalBody>

      <ModalFooter className="flex justify-end">
        <Button color="green" onClick={handleClose}>
          Tutup
        </Button>
      </ModalFooter>

    </Modal>
  );
}