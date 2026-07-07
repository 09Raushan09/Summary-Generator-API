const express = require('express');
const cors = require('cors');
const { YouTubeTranscript } = require('youtube-transcript');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable Cross-Origin requests so RapidAPI can proxy it safely
app.use(cors());
app.use(express.json());

// API Base Endpoint Path Mapping
app.get('/api/transcript/:videoId', async (req, res) => {
  try {
    const { videoId } = req.params;
    
    if (!videoId || videoId.length !== 11) {
      return res.status(400).json({ error: "Invalid 11-character Video ID." });
    }

    console.log(`📡 Fetching transcript for video: ${videoId}`);
    
    // Core open-source library executing direct scrapers
    const rawTranscript = await YouTubeTranscript.fetchTranscript(videoId);
    
    // Map array layers into clean objects to mimic high-performance APIs
    const formattedLines = rawTranscript.map(line => ({
      text: line.text,
      start: line.offset / 1000, // Convert to seconds
      duration: line.duration / 1000
    }));

    // Return pure clean structured data layout
    return res.status(200).json({
      success: true,
      video_id: videoId,
      lines: formattedLines
    });

  } catch (error) {
    console.error("Pipeline Fault:", error.message);
    return res.status(500).json({ 
      error: "Could not retrieve transcript. Captions might be disabled or unavailable." 
    });
  }
});

app.listen(PORT, () => console.log(`🚀 API Server running on port ${PORT}`));