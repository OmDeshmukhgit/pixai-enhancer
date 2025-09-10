const ImageUpload = ({ UploadImageHandler }) => {
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            UploadImageHandler(file);
        }
    };

    return (
        <div className="bg-white/10 backdrop-blur-md shadow-xl rounded-2xl p-6 w-full transition-all duration-300 border border-white/20">
            <label
                htmlFor="fileInput"
                className="block w-full cursor-pointer border-2 border-dashed border-indigo-300 rounded-lg p-6 text-center hover:border-indigo-400 hover:bg-white/10 transition-all duration-300"
            >
                <input
                    type="file"
                    id="fileInput"
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileChange}
                />
                <div className="flex flex-col items-center justify-center space-y-2">
                    <span className="text-4xl animate-bounce text-white">📤</span>
                    <span className="text-lg font-semibold text-white">
                        Click or drag to upload your image
                    </span>
                </div>
            </label>
        </div>
    );
};

export default ImageUpload;
