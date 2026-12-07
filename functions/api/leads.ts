interface Env {
    [key: string]: any;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
    try {
        const body: any = await context.request.json();
        const { name, phone, email, cluster, configuration, enquiryType, message, source, url } = body;

        if (!name || !phone) {
            return new Response(JSON.stringify({ success: false, error: "Name and phone number are required." }), {
                status: 400,
                headers: { "Content-Type": "application/json" }
            });
        }

        const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
        const cleanPhone = String(phone).replace(/[^0-9]/g, '');

        // FormSubmit payload (Clean JSON format for guaranteed delivery)
        const formSubmitPayload = {
            _subject: `🚨 NEW LEAD: ${name} - ${cluster || 'Life Republic'} (${configuration || 'General'})`,
            _captcha: "false",
            _template: "table",
            "Applicant Name": name,
            "Mobile Number": cleanPhone,
            "Email Address": email || "Not Provided",
            "Interested Cluster": cluster || "Life Republic Township",
            "Configuration": configuration || "Not Specified",
            "Inquiry Type": enquiryType || "Pricing & Brochure",
            "Message": message || "Requesting cost sheet and site visit walkthrough.",
            "Source": source || "life-republic.in",
            "Page URL": url || "https://life-republic.in",
            "Submission Timestamp (IST)": timestamp
        };

        if (email && email.includes('@')) {
            (formSubmitPayload as any)._replyto = email;
        }

        let formSubmitSuccess = false;
        const recipientEmail = context.env?.LEAD_RECIPIENT_EMAIL || 'propsmartrealty@gmail.com';
        const web3FormsKey = context.env?.WEB3FORMS_KEY || 'b28972bc-8e15-4fe5-86b7-82b12ee0e82b';

        try {
            const formSubmitRes = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
                    "Origin": "https://life-republic.in",
                    "Referer": "https://life-republic.in/"
                },
                body: JSON.stringify(formSubmitPayload)
            });

            formSubmitSuccess = formSubmitRes.ok;
        } catch (err: any) {
            console.error("Server-side relay error:", err);
        }

        // Secondary server-side backup via Web3Forms if primary FormSubmit relay fails
        if (!formSubmitSuccess && web3FormsKey) {
            try {
                const w3Res = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        access_key: web3FormsKey,
                        subject: formSubmitPayload._subject,
                        from_name: "Life Republic Portal",
                        "Applicant Name": name,
                        "Mobile Number": cleanPhone,
                        "Email Address": email || "Not Provided",
                        "Interested Cluster": cluster || "Life Republic Township",
                        "Configuration": configuration || "Not Specified",
                        "Inquiry Type": enquiryType || "Pricing & Brochure",
                        "Message": message || "Requesting cost sheet and site visit walkthrough.",
                        "Source": source || "life-republic.in",
                        "Page URL": url || "https://life-republic.in",
                        "Submission Timestamp (IST)": timestamp
                    })
                });
                formSubmitSuccess = w3Res.ok;
            } catch (w3Err: any) {
                console.error("Secondary relay error:", w3Err);
            }
        }

        return new Response(JSON.stringify({
            success: true,
            message: "Lead processed successfully",
            dispatched: formSubmitSuccess,
            timestamp
        }), {
            status: 200,
            headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*"
            }
        });
    } catch (error: any) {
        console.error("Error in /api/leads:", error);
        return new Response(JSON.stringify({ success: false, error: error.message || "Internal lead processing error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
};

export const onRequestGet: PagesFunction<Env> = async () => {
    return new Response(JSON.stringify({
        status: "active",
        service: "Life Republic Lead Dispatch Relay",
        relay: "server-side-secured",
        timestamp: new Date().toISOString()
    }), {
        status: 200,
        headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
        }
    });
};

export const onRequestOptions: PagesFunction = async () => {
    return new Response(null, {
        status: 204,
        headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type, Accept"
        }
    });
};
