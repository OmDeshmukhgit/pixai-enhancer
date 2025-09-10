
// // {status: 200, message: "success", data: {task_id: "187b1adc-b35f-46d7-8670-47f88f89fd73"}}
import axios from "axios";

const API_KEY = import.meta.env.VITE_ENHANCE_API_KEY;
const BASE_URL = "https://techhk.aoscdn.com/";
const MAXIMUM_RETRIES = 20;

export const enhancedImageAPI = async (file) => {
    console.log("🔍 Starting enhancement process...");
    console.log("🔐 Loaded API Key:", API_KEY);

    try {
        const taskId = await uploadImage(file);
        console.log("✅ Image Uploaded Successfully, Task ID:", taskId);

        const enhancedImageData = await PollForEnhancedImage(taskId);
        console.log("🎯 Enhanced Image Data Received:", enhancedImageData);

        return enhancedImageData;
    } catch (error) {
        console.error("❌ Error enhancing image:", error.message);
    }
};

const uploadImage = async (file) => {
    console.log("📤 Uploading image...");

    const formData = new FormData();
    formData.append("image_file", file);

    const { data } = await axios.post(
        `${BASE_URL}/api/tasks/visual/scale`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
                "X-API-KEY": API_KEY,
            },
        }
    );

    console.log("📦 Upload response:", data);

    if (!data?.data?.task_id) {
        throw new Error("Failed to upload image! Task ID not found.");
    }

    return data.data.task_id;
};

const PollForEnhancedImage = async (taskId, retries = 0) => {
    console.log(`🔄 Polling for enhanced image (Attempt ${retries + 1})...`);

    const result = await fetchEnhancedImage(taskId);
    console.log("📡 Polling response:", result);

    if (result.state === 4) {
        console.log("⏳ Still processing...");

        if (retries >= MAXIMUM_RETRIES) {
            throw new Error("Max retries reached. Please try again later.");
        }

        await new Promise((resolve) => setTimeout(resolve, 2000));
        return PollForEnhancedImage(taskId, retries + 1);
    }

    if (result.state === 5 && result.image_url) {
        console.log("✅ Enhancement complete! Image URL:", result.image_url);
    } else {
        console.warn("⚠️ Enhancement finished but no image URL found.");
    }

    return result;
};

const fetchEnhancedImage = async (taskId) => {
    console.log("📥 Fetching enhanced image for Task ID:", taskId);

    const { data } = await axios.get(
        `${BASE_URL}/api/tasks/visual/scale/${taskId}`,
        {
            headers: {
                "X-API-KEY": API_KEY,
            },
        }
    );

    console.log("📨 Fetch response:", data);

    if (!data?.data) {
        throw new Error("Failed to fetch enhanced image! Image not found.");
    }

    return data.data;
};
