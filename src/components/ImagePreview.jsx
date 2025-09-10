import Loading from "./Loading";
import { toast } from "react-toastify";

const ImagePreview = ({ uploaded, enhanced, loading }) => {
    const handleDownload = () => {
        toast.success("Download started!");
    };

    return (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {/* Original Image */}
            <div className="bg-white/10 backdrop-blur-md shadow-xl rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 border border-indigo-300">
                <h2 className="text-xl font-semibold text-center bg-gray-900 text-white py-2">
                    Original Image
                </h2>
                {uploaded ? (
                    <div className="aspect-w-4 aspect-h-3">
                        <img src={uploaded} alt="Original" className="object-contain w-full h-full" />
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-80 text-white/80">
                        <span className="text-4xl">🖼️</span>
                        <p>No Image Selected</p>
                    </div>
                )}
            </div>

            {/* Enhanced Image */}
            <div className="bg-white/10 backdrop-blur-md shadow-xl rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 border border-indigo-300">
                <h2 className="text-xl font-semibold text-center bg-indigo-900 text-white py-2">
                    Enhanced Image
                </h2>
                {loading ? (
                    <Loading />
                ) : enhanced ? (
                    <div className="relative aspect-w-4 aspect-h-3">
                        <img src={enhanced} alt="Enhanced" className="object-contain w-full h-full animate-fade-in" />
                        <a
                            href={enhanced}
                            download="enhanced-image.jpg"
                            onClick={handleDownload}
                            className="absolute bottom-3 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-blue-600
                text-white rounded-lg hover:bg-blue-700 shadow-lg transition-all duration-200"
                        >
                            Download ✨
                        </a>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-80 text-white/80">
                        <span className="text-4xl">✨</span>
                        <p>No Enhanced Image</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImagePreview;
