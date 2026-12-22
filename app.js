console.log("TOP OF JS FILE REACHED");

// 🔗 Replace this with your REAL Railway backend URL
const API_URL = "https://speech-translation-backend-production-5d7076f9.up.railway.app";

window.onload = () => {

    console.log("JS LOADED SUCCESSFULLY");

    // -----------------------------
    // CASCADED MODE HANDLER
    // -----------------------------
    document.getElementById("uploadBtn").onclick = async () => {

        const fileInput = document.getElementById("audioInput");
        const status = document.getElementById("status");

        if (!fileInput.files.length) {
            status.textContent = "Please select an audio file.";
            return;
        }

        const formData = new FormData();
        formData.append("file", fileInput.files[0]);

        status.textContent = "Processing...";

        try {
            const response = await fetch(`${API_URL}/s2st`, {
                method: "POST",
                body: formData
            });

            if (!response.ok) {
                throw new Error(`Backend error: ${response.status}`);
            }

            const data = await response.json();
            console.log("DATA RECEIVED:", data);

            status.textContent = "Done!";

            // Cascaded audio players
            document.getElementById("yorubaPlayer_cascaded").src = data.download_url;
            document.getElementById("yorubaPlayer_cascaded").load();

            document.getElementById("englishPlayer_cascaded").src = data.english_audio_url;
            document.getElementById("englishPlayer_cascaded").load();

            // Cascaded text
            document.getElementById("asrText").value = data.asr_text || "";
            document.getElementById("mtText").value = data.mt_text || "";

        } catch (err) {
            console.error(err);
            status.textContent = "Error: " + err.message;
        }
    };


    // -----------------------------
    // DIRECT MODE HANDLER
    // -----------------------------
    document.getElementById("uploadBtn2").onclick = async () => {

        const fileInput = document.getElementById("audioInput2");
        const status = document.getElementById("status2");

        if (!fileInput.files.length) {
            status.textContent = "Please select an audio file.";
            return;
        }

        const formData = new FormData();
        formData.append("file", fileInput.files[0]);

        status.textContent = "Processing...";

        try {
            const response = await fetch(`${API_URL}/s2st`, {
                method: "POST",
                body: formData
            });

            if (!response.ok) {
                throw new Error(`Backend error: ${response.status}`);
            }

            const data = await response.json();
            console.log("DATA RECEIVED:", data);

            status.textContent = "Done!";

            // Direct audio players
            document.getElementById("yorubaPlayer_direct").src = data.download_url;
            document.getElementById("yorubaPlayer_direct").load();

            document.getElementById("englishPlayer_direct").src = data.english_audio_url;
            document.getElementById("englishPlayer_direct").load();

            // Direct text
            document.getElementById("asrText2").value = data.asr_text || "";
            document.getElementById("mtText2").value = data.mt_text || "";

        } catch (err) {
            console.error(err);
            status.textContent = "Error: " + err.message;
        }
    };
};
