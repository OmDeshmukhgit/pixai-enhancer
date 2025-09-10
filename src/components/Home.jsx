import ImageUpload from "./ImageUpload";
import ImagePreview from "./ImagePreview";
import { useState } from "react";
import { enhancedImageAPI } from "../utils/enhanceImageApi";
import { toast } from "react-toastify";

const Home = () => {
    const [uploadedImage, setUploadedImage] = useState(null);
    const [enhancedImage, setEnhancedImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [simulate, setSimulate] = useState(false);

    const UploadImageHandler = async (file) => {
        const localURL = URL.createObjectURL(file);
        setUploadedImage(localURL);
        setLoading(true);
        toast.info("Image uploaded successfully!");

        if (simulate) {
            setTimeout(() => {
                setEnhancedImage({ image: localURL });
                setLoading(false);
                toast.info("Simulated enhancement complete.");
            }, 1500);
            return;
        }

        try {
            const enhancedURL = await enhancedImageAPI(file);
            setEnhancedImage(enhancedURL);
            toast.success("Image enhanced successfully!");
        } catch (error) {
            console.error("Enhancement error:", error);
            toast.error("Enhancement failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setUploadedImage(null);
        setEnhancedImage(null);
        setLoading(false);
        toast("Reset complete.");
    };

    return (
        <div className="w-full max-w-4xl mx-auto">
            {/* Simulate Toggle */}
            <div className="mb-6 flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-3 rounded-lg shadow-md border border-white/20">
                <input
                    type="checkbox"
                    checked={simulate}
                    onChange={() => setSimulate(!simulate)}
                    className="cursor-pointer accent-indigo-500 scale-125"
                />
                <label className="text-sm text-white font-medium">
                    Simulate Enhancement (No API Call)
                </label>
            </div>

            {/* Upload Section */}
            <ImageUpload UploadImageHandler={UploadImageHandler} />

            {/* Preview Section */}
            <ImagePreview
                loading={loading}
                uploaded={uploadedImage}
                enhanced={enhancedImage?.image}
            />

            {/* Reset Button */}
            {(uploadedImage || enhancedImage) && (
                <div className="mt-6 text-center">
                    <button
                        onClick={handleReset}
                        className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 cursor-pointer transition-all duration-200 shadow-lg"
                    >
                        Reset
                    </button>
                </div>
            )}
        </div>
    );
};

export default Home;
