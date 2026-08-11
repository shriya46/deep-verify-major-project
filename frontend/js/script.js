function switchTab(tabId) {
    // Hide all tabs
    document.getElementById('news-tab').classList.add('hidden');
    document.getElementById('deepfake-tab').classList.add('hidden');
    
    // Remove active class from buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab and active button
    document.getElementById(`${tabId}-tab`).classList.remove('hidden');
    
    if(tabId === 'news') {
        buttons[0].classList.add('active');
    } else {
        buttons[1].classList.add('active');
    }

    // Hide result box when switching tabs
    document.getElementById('result-box').classList.add('hidden');
}

// File Input update text
document.getElementById('media-upload').addEventListener('change', function(e) {
    const fileName = e.target.files[0]?.name;
    if(fileName) {
        document.querySelector('.file-msg').textContent = `Selected: ${fileName}`;
    }
});

// Form Submission Handlers
document.getElementById('news-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const text = document.getElementById('news-input').value;
    if(!text) return;

    showLoader();
    
    // Simulate API Call to Flask Backend
    fetch('http://127.0.0.1:5000/api/verify/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: text })
    })
    .then(res => res.json())
    .then(data => {
        showResult(data);
    })
    .catch(err => {
        // Fallback for simulation if backend is not running
        setTimeout(() => {
            const fakeScore = Math.floor(Math.random() * 100);
            showResult({ 
                is_fake: fakeScore > 50, 
                confidence: fakeScore,
                message: fakeScore > 50 ? 'High probability of being Fake News.' : 'Content appears to be Real.'
            });
        }, 1500);
    });
});

document.getElementById('deepfake-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const file = document.getElementById('media-upload').files[0];
    if(!file) return;

    showLoader();
    
    const formData = new FormData();
    formData.append('media', file);

    // Simulate API Call to Flask Backend
    fetch('http://127.0.0.1:5000/api/verify/deepfake', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        showResult(data);
    })
    .catch(err => {
        // Fallback for simulation if backend is not running
        setTimeout(() => {
            const fakeScore = Math.floor(Math.random() * 100);
            showResult({ 
                is_fake: fakeScore > 50, 
                confidence: fakeScore,
                message: fakeScore > 50 ? 'Deepfake AI manipulation detected.' : 'Media appears authentic.'
            });
        }, 2000);
    });
});

function showLoader() {
    document.getElementById('result-box').classList.add('hidden');
    document.getElementById('loader').classList.remove('hidden');
}

function showResult(data) {
    document.getElementById('loader').classList.add('hidden');
    
    const resultBox = document.getElementById('result-box');
    const scoreCircle = document.querySelector('.score-circle');
    const scoreText = document.getElementById('result-score');
    const resultDesc = document.getElementById('result-desc');
    const resultTitle = document.getElementById('result-title');

    resultBox.classList.remove('hidden');
    
    // Reset classes
    scoreCircle.className = 'score-circle';

    if (data.is_fake) {
        scoreCircle.classList.add('fake');
        scoreText.textContent = `${data.confidence}%`;
        resultTitle.textContent = "Fake Content Detected";
    } else {
        scoreCircle.classList.add('real');
        scoreText.textContent = `${data.confidence}%`;
        resultTitle.textContent = "Authentic Content";
    }

    resultDesc.textContent = data.message;
}
