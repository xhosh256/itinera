import './ConfirmModal.css'

const ConfirmModal = (props) => {
    const {
        confirmText = "Подтвердить",
        cancelText = "Отменить",
        onConfirm,
        onCancel,
        isOpen,
        title,
        description
    } = props;

    if(!isOpen){
        return null;
    }

    return (
        <div className="confirm-modal-overlay">
            <div className="confirm-modal">
                <div className="confirm-modal-header">
                    <p>{title}</p>
                    <p>{description}</p>
                </div>


                <div className="confirm-modal-actions">
                    <button onClick={onConfirm}>
                        {confirmText}
                    </button>

                    <button onClick={onCancel}>
                        {cancelText}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmModal;