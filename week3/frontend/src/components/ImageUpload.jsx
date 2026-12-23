import { useState } from "react";
import API from "../services/api";

function ImageUpload({ task, onImageUploaded }) {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [message, setMessage] = useState("");

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
            setMessage("");
        }
    };

    const handleUpload = async () => {
        if (!image) {
            setMessage("Please select an image first.");
            return;
        }

        const formData = new FormData();
        formData.append("image", image);

        try {
            await API.post(`/upload/${task._id}`, formData);
            setMessage("Image uploaded successfully!");
            setImage(null);
            setPreview("");
            onImageUploaded();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Image upload failed"
            );
        }
    };

    return (
        <div className="image-upload">
            <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
            />

            {preview && (
                <img
                    src={preview}
                    alt="Image preview"
                    width="120"
                />
            )}

            <button onClick={handleUpload}>
                Upload Image
            </button>

            {message && <p>{message}</p>}
        </div>
    );
}

export default ImageUpload;