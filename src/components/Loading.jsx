const Loading = ({ message = "Enhancing image..." }) => {
    return (
        <div className="flex flex-col items-center justify-center h-80 text-white">
            {/* Spinner */}
            <div className="animate-spin rounded-full h-14 w-14 border-4 border-white/40 border-t-transparent mb-4 shadow-lg"></div>

            {/* Message */}
            <p className="text-sm font-semibold text-white/80 animate-pulse">
                {message}
            </p>
        </div>
    );
};

export default Loading;
