import { ReactNode, useState } from "react";
import { Modal } from "react-bootstrap";
import "./image-zoom.scss";

interface IProps {
    /** Accessible name of the button, also the title of the dialog */
    label: string;
    children: ReactNode;
    /** The large picture */
    image: ReactNode;
}

/** A picture that opens in a dialog when it is clicked */
const ImageZoom = ({ label, children, image }: IProps) => {
    const [show, setShow] = useState(false);

    return (
        <>
            <button type="button" className="image-zoom" aria-label={label} onClick={() => setShow(true)}>
                {children}
            </button>
            <Modal show={show} onHide={() => setShow(false)} size="xl" centered className="image-zoom-modal">
                <Modal.Header closeButton>
                    <Modal.Title as="h6">{label}</Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-2">{image}</Modal.Body>
            </Modal>
        </>
    )
}

export default ImageZoom;
