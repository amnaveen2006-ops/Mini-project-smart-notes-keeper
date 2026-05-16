import axios from "axios";

const API_KEY =
  "AIzaSyCyimQXG3Pd7HRaN2QtBWxRtIvZrYhButM";

export const summarizeNote =
  async (text) => {

    try {

      const response =
        await axios.post(

`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent`,

          {
            contents: [
              {
                parts: [
                  {
                    text:
`Summarize this note in short simple points:

${text}`
                  }
                ]
              }
            ]
          },

          {
            headers: {
              "Content-Type":
                "application/json",

              "X-goog-api-key":
                API_KEY
            }
          }

        );

      return response.data
        ?.candidates?.[0]
        ?.content?.parts?.[0]
        ?.text || "No summary generated";

    } catch (error) {

      console.log(
        "Gemini Error:",
        error.response?.data || error
      );

      return "Failed to generate summary";

    }

  };