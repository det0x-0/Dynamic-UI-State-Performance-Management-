const chartData = {
    week: [65, 45, 78, 32, 90, 55, 60],
    month: [40, 20, 55, 98, 70, 85, 30, 45, 60, 40]
};

const app = {
    body: document.getElementById('appBody'),
    themeBtn: document.getElementById('themeToggle'),
    barGrid: document.getElementById('barGrid'),
    filterBtns: document.querySelectorAll('.filter-btn'),

    toggleTheme() {
        if (this.body.classList.contains('theme-light')) {
            this.body.classList.remove('theme-light');
            this.body.classList.add('theme-dark');
            this.themeBtn.textContent = '☀️ Switch to Light';
        } else {
            this.body.classList.remove('theme-dark');
            this.body.classList.add('theme-light');
            this.themeBtn.textContent = '🌙 Switch to Dark';
        }
    },

    renderChart(range) {
        const data = chartData[range];
        this.barGrid.innerHTML = data.map(val => `
            <div class="bar" style="height: ${val}%" data-val="${val}%"></div>
        `).join('');
    },

    init() {
        this.themeBtn.addEventListener('click', () => this.toggleTheme());

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.renderChart(btn.dataset.range);
            });
        });

        // Initial render
        this.renderChart('week');
    }
};

document.addEventListener('DOMContentLoaded', () => app.init());
