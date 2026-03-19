export const detectTireSize = async (base64Image: string) => {
  const apiKey = "AIzaSyD0ebAQJKxwHskJ4FO8gFebMhv5J_m1KS4";
  const apiUrl =
    "https://vision.googleapis.com/v1/images:annotate?key=" + apiKey;

  const requestBody = {
    requests: [
      {
        image: {
          content: base64Image,
        },
        features: [
          {
            type: "TEXT_DETECTION",
            maxResults: 5,
          },
        ],
      },
    ],
  };

  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  const data = await response.json();

  if (data.responses) {
    console.log("data.responses", data.responses);
    for (let i = 0; i < data.responses.length; i++) {
      if (data.responses[i].textAnnotations) {
        for (let j = 0; j < data.responses[i].textAnnotations.length; j++) {
          const size = extractTireSize(
            data.responses[i].textAnnotations[j].description
          );
          if (size) {
            const [width, aspectRatio, rim] = size.split(/[\/R]/);
            return {
              width: parseInt(width),
              height: parseInt(aspectRatio),
              rim: parseInt(rim),
            };
          }
        }
      }
    }
  }
  return false;
};

const extractTireSize = (text: string) => {
  const patterns = [/\d{3}\/\d{2}[RZD]\d{2}/];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) return match[0];
  }
  return null;
};
