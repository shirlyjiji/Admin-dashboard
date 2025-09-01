function Modal({ title, message, onConfirm, onCancel }) {
    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1000,
            }}
        >
            <div
                style={{
                    backgroundColor: "#fff",
                    padding: "2rem",
                    borderRadius: "8px",
                    minWidth: "300px",
                    textAlign: "center",
                }}
            >
                <h3>{title}</h3>
                <p>{message}</p>
                <div style={{ display: "flex", justifyContent: "space-around", marginTop: "1rem" }}>
                    <button className="btn btn-danger" onClick={onConfirm}>
                        Yes
                    </button>
                    <button className="btn btn-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Modal;
