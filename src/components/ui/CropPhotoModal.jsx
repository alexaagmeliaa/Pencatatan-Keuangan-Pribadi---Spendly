import { useState } from "react";
import Cropper from "react-easy-crop";

function CropPhotoModal({ image, onClose, onCropDone }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = (_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  };

  const handleDone = async () => {
    if (!croppedAreaPixels) return;

    const canvas = document.createElement("canvas");
    const img = new Image();

    img.src = image;

    await new Promise((resolve) => {
      img.onload = resolve;
    });

    canvas.width = croppedAreaPixels.width;
    canvas.height = croppedAreaPixels.height;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(
      img,
      croppedAreaPixels.x,
      croppedAreaPixels.y,
      croppedAreaPixels.width,
      croppedAreaPixels.height,
      0,
      0,
      croppedAreaPixels.width,
      croppedAreaPixels.height
    );

    canvas.toBlob((blob) => {
      if (!blob) return;

      const file = new File([blob], "profile.jpg", {
        type: "image/jpeg",
      });

      onCropDone(file);
    }, "image/jpeg");
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.container}>
        <div style={styles.cropArea}>
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={1}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </div>

        <div style={styles.controls}>
          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            style={styles.slider}
          />

          <div style={styles.buttons}>
            <button type="button" style={styles.cancelBtn} onClick={onClose}>
              Batal
            </button>

            <button type="button" style={styles.useBtn} onClick={handleDone}>
              Gunakan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 99999,
  },
  container: {
    width: "420px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "16px",
  },
  cropArea: {
    position: "relative",
    width: "100%",
    height: "320px",
    backgroundColor: "#111111",
    borderRadius: "12px",
    overflow: "hidden",
  },
  controls: {
    marginTop: "14px",
  },
  slider: {
    width: "100%",
  },
  buttons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "14px",
  },
  cancelBtn: {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    backgroundColor: "#ffffff",
    cursor: "pointer",
  },
  useBtn: {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#6c5ce7",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
  },
};

export default CropPhotoModal;