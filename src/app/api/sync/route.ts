import { NextResponse } from 'next/server';

export async function POST() {
    const HF_API_URL = process.env.HF_API_URL || process.env.NEXT_PUBLIC_HF_API_URL;
    const HF_API_KEY = process.env.HF_API_KEY;

    if (!HF_API_URL || !HF_API_KEY) {
        return NextResponse.json(
            { error: "HF API configuration missing" },
            { status: 500 }
        );
    }

    console.log("SYNC DEBUG - Calling HF URL:", HF_API_URL);

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 60000); // 60s timeout

        const response = await fetch(HF_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-API-KEY": HF_API_KEY,
            },
            signal: controller.signal,
            cache: 'no-store'
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`HF API Error (${response.status}):`, errorText.substring(0, 500));

            let errorMessage = `API Error ${response.status}: ${response.statusText}`;
            try {
                const errorData = JSON.parse(errorText);
                errorMessage = errorData.detail || errorData.error || errorMessage;
            } catch (e) { }

            return NextResponse.json({ error: errorMessage }, { status: response.status });
        }

        const data = await response.json();
        console.log("SYNC DEBUG - Success Data:", data);
        return NextResponse.json(data);
    } catch (error: any) {
        if (error.name === 'AbortError') {
            return NextResponse.json({ error: "Sync timed out after 60 seconds. The model might be starting up." }, { status: 504 });
        }
        console.error("Sync API Error:", error);
        return NextResponse.json(
            { error: error.message || "Unknown error occurred" },
            { status: 500 }
        );
    }
}
