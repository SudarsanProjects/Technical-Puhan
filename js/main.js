document.addEventListener('DOMContentLoaded', () => {

    // --- YouTube Video Data ---

    // IMPORTANT: To feature a live stream, update the ID and title below.
    // This can be an upcoming stream or a past live stream recording.
    const featuredLiveStream = { 
        id: 'iWWjr0mRpFQ', 
        title: 'LIVE BGMI Shorts | Full Rush Gameplay | Crazy Highlights 😍' 
    };

    // IMPORTANT: To add a video, add a new object to this list.
    // Get the ID from the YouTube URL (the part after 'v=')
    // Copy the full video title.
    const videos = [
        { id: 'LFxfUSfVq9M', title: 'Vlog #02 | UKG Family Day 2025 | Full Masti | 🎤 Akriti Kakar' },
        { id: 'i4R5i9H4Woo', title: 'Vlog #01 Part - 2 | Team Outing To Rurban Resort ' },
        { id: 'KLXgM_6kBZU', title: 'We couldn\'t create a new partition or locate an existing one problem FIX|windows installation fix' },
    ];

    // IMPORTANT: To add a short, do the same thing here.
    // The ID is the part of the URL after '/shorts/'
    const shorts = [
        { id: 'K0lpJl-zVpE', title: 'Unboxing this stunning Tommy Hilfiger watch! You won’t believe the details! ⌚️✨' },
        { id: 'CMiDf3JrjH8', title: 'UKG Employee Appreciation Day Gift #ukg #shorts @TechnicalPuhan' },
        { id: 'Iso69P91H1g', title: 'JBL Tune 310C USB-C in-ear headphones. #shorts' },
    ];

    const videoGrid = document.getElementById('video-grid');
    const shortsGrid = document.getElementById('shorts-grid');
    const liveStreamContainer = document.getElementById('live-stream-card-container');


    // --- Create a Video Card ---
    function createCard(video, isShort = false) {
        const card = document.createElement('div');
        card.className = isShort ? 'short-card' : 'video-card';
        card.dataset.videoId = video.id; // Store the video ID on the element

        // Use YouTube's high-quality thumbnail service
        const thumbnailUrl = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;

        card.innerHTML = `
            <div class="video-thumbnail" style="background-image: url('${thumbnailUrl}');">
                <div class="play-button-overlay">
                    <svg class="play-icon" viewBox="0 0 200 200">
                        <circle cx="100" cy="100" r="90" fill="rgba(0,0,0,0.5)" stroke-width="8" stroke="#fff"/>
                        <polygon points="80, 60 80, 140 140, 100" fill="#fff" />
                    </svg>
                </div>
            </div>
            <h4>${video.title}</h4>
            <a href="https://www.youtube.com/${isShort ? 'shorts/' : 'watch?v='}${video.id}" target="_blank" class="cta-button">Watch on YouTube</a>
        `;
        return card;
    }

    // --- Populate Grids and Live Stream ---
    if (liveStreamContainer && featuredLiveStream) {
        const liveCard = createCard(featuredLiveStream, false);
        liveStreamContainer.appendChild(liveCard);
    }

    if (videoGrid) {
        videos.forEach(video => {
            const card = createCard(video, false);
            videoGrid.appendChild(card);
        });
    }

    if (shortsGrid) {
        shorts.forEach(short => {
            const card = createCard(short, true);
            shortsGrid.appendChild(card);
        });
    }
    
    // --- Click-to-Play Event Handler ---
    document.body.addEventListener('click', function(event) {
        const thumbnail = event.target.closest('.video-thumbnail');
        if (thumbnail) {
            const card = thumbnail.closest('.video-card, .short-card');
            const videoId = card.dataset.videoId;

            if (videoId) {
                const iframe = document.createElement('iframe');
                iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
                iframe.frameBorder = "0";
                iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
                iframe.allowFullscreen = true;
                
                // Replace the thumbnail div with the iframe
                card.replaceChild(iframe, thumbnail);
                // Adjust card padding after play
                card.classList.add('video-playing');
            }
        }
    });

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});
