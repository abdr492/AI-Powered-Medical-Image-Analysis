document.addEventListener('DOMContentLoaded', () => {
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('file-input');
    const scanOverlay = document.getElementById('scanning-overlay');
    const terminalFeed = document.getElementById('terminal-feed');
    const scanPreview = document.getElementById('scan-preview');
    
    const viewUpload = document.getElementById('view-upload');
    const viewDashboard = document.getElementById('view-dashboard');
    
    const systemStatus = document.getElementById('system-status');
    const btnNewScan = document.getElementById('btn-new-scan');

    let telemetryChart = null;

    // --- Drag and Drop Logic ---
    dropzone.addEventListener('click', () => fileInput.click());

    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.style.borderColor = 'var(--accent-cyan)';
    });

    dropzone.addEventListener('dragleave', () => {
        dropzone.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    });

    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        if (e.dataTransfer.files.length > 0) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    btnNewScan.addEventListener('click', () => {
        viewDashboard.classList.remove('active');
        btnNewScan.classList.add('hidden');
        setTimeout(() => viewUpload.classList.add('active'), 600);
        fileInput.value = "";
    });

    function handleFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            scanPreview.src = e.target.result;
            startScanning(file);
        };
        reader.readAsDataURL(file);
    }

    let tipInterval;
    const loadingTips = [
        "Analyzing high-density pixel regions...",
        "Applying Deep CNN convolution filters...",
        "Cross-referencing learned pathology markers...",
        "Isolating bronchovascular structures...",
        "Almost there, computing diagnostic confidence...",
        "Generating spatial edge density map..."
    ];

    async function startScanning(file) {
        scanOverlay.classList.add('active');
        systemStatus.textContent = "Processing Deep Analysis...";
        terminalFeed.innerHTML = '<p class="matrix-text">Initializing tensors...</p>';
        
        let tipIndex = 0;
        const tipEl = document.getElementById('loading-tip');
        tipEl.textContent = loadingTips[0];
        
        tipInterval = setInterval(() => {
            tipEl.style.opacity = 0;
            setTimeout(() => {
                tipIndex = (tipIndex + 1) % loadingTips.length;
                tipEl.textContent = loadingTips[tipIndex];
                tipEl.style.opacity = 0.8;
            }, 500);
        }, 2500);

        let ws;
        try {
            ws = new WebSocket('ws://' + window.location.host + '/scan-stream');
            ws.onmessage = (event) => {
                const data = JSON.parse(event.data);
                const msg = data.message;
                
                const p = document.createElement('p');
                p.className = 'matrix-text';
                p.textContent = msg;
                terminalFeed.appendChild(p);
                terminalFeed.scrollTop = terminalFeed.scrollHeight;
            };
        } catch(e) { console.log(e); }

        const formData = new FormData();
        formData.append("image", file);

        try {
            // Updated to relative path so it works when served by FastAPI
            const response = await fetch('/predict', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) throw new Error("API failed");
            const resultData = await response.json();
            if (resultData.error) throw new Error(resultData.error);

            setTimeout(() => {
                clearInterval(tipInterval);
                if (ws && ws.readyState === WebSocket.OPEN) ws.close();
                scanOverlay.classList.remove('active');
                populateDashboard(resultData);
            }, 1000);

        } catch (error) {
            clearInterval(tipInterval);
            terminalFeed.innerHTML += `<p class="matrix-text" style="color: #ef4444">Error: ${error.message}</p>`;
            setTimeout(() => {
                scanOverlay.classList.remove('active');
                systemStatus.textContent = "System Error";
            }, 3000);
        }
    }

    function populateDashboard(data) {
        viewUpload.classList.remove('active');
        btnNewScan.classList.remove('hidden');
        setTimeout(() => viewDashboard.classList.add('active'), 100);

        systemStatus.textContent = "Analysis Complete";

        document.getElementById('result-image').src = "data:image/jpeg;base64," + data.ImageBase64;

        const diagText = document.getElementById('diagnosis-text');
        
        // Matrix decode effect
        const finalDiagnosis = data.Diagnosis.toUpperCase();
        const chars = '!<>-_\\\\/[]{}—=+*^?#_';
        let iteration = 0;
        const interval = setInterval(() => {
            diagText.innerText = finalDiagnosis.split("").map((letter, index) => {
                if (index < iteration) return finalDiagnosis[index];
                return chars[Math.floor(Math.random() * chars.length)];
            }).join("");
            if (iteration >= finalDiagnosis.length) clearInterval(interval);
            iteration += 1 / 3;
        }, 30);
        
        let confPercent = (data.Confidence * 100).toFixed(1);
        document.getElementById('confidence-text').textContent = `${confPercent}%`;
        document.getElementById('confidence-fill').style.width = `${confPercent}%`;

        if (data.Diagnosis.toLowerCase().includes('pneumonia')) {
            diagText.className = 'diagnosis-pneumonia';
        } else {
            diagText.className = 'diagnosis-normal';
        }

        document.getElementById('metric-contrast').textContent = data.Telemetry.contrastDeviation;
        document.getElementById('metric-edge').textContent = data.Telemetry.edgeDensity;
        document.getElementById('metric-noise').textContent = data.Telemetry.noiseLevel;
        document.getElementById('metric-volume').textContent = data.Telemetry.lungVolumeEstimate + " L";

        renderChart(data.Telemetry);
    }

    function renderChart(telemetry) {
        const ctx = document.getElementById('telemetryChart').getContext('2d');
        if (telemetryChart) telemetryChart.destroy();

        telemetryChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Brightness', 'Contrast', 'Edge Dens.', 'Noise Level'],
                datasets: [{
                    label: 'Image Metrics',
                    data: [telemetry.meanBrightness, telemetry.contrastDeviation, telemetry.edgeDensity * 10, telemetry.noiseLevel * 10],
                    backgroundColor: ['rgba(6, 182, 212, 0.6)', 'rgba(16, 185, 129, 0.6)', 'rgba(99, 102, 241, 0.6)', 'rgba(239, 68, 68, 0.6)'],
                    borderColor: ['#06b6d4', '#10b981', '#6366f1', '#ef4444'],
                    borderWidth: 1, borderRadius: 4
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#a1a1aa' } },
                    x: { grid: { display: false }, ticks: { color: '#a1a1aa' } }
                },
                plugins: { legend: { display: false } }
            }
        });
    }
});
