import { LEEDCalculator, leedCategories } from './leed-data.js';
import _ from 'lodash';

class LEEDTrackerApp {
  constructor() {
    this.calculator = new LEEDCalculator();
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadCategory('sustainable-sites');
    this.updateDashboard();
    this.updateCertificationLevel();
    this.updateProgressDashboard();
  }

  setupEventListeners() {
    // Category tabs
    document.querySelectorAll('.category-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        const category = e.target.dataset.category;
        this.switchCategory(category);
      });
    });

    // Save progress button
    const saveBtn = document.getElementById('save-progress');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        this.calculator.saveProgress();
        this.showNotification('Progress saved successfully!', 'success');
      });
    }

    // Export report button
    const exportBtn = document.getElementById('export-report');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        this.exportReport();
      });
    }

    // Reset calculator button
    const resetBtn = document.getElementById('reset-calculator');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
          this.calculator.reset();
          this.updateDashboard();
          this.updateCertificationLevel();
          this.updateProgressDashboard();
          this.loadCategory(this.calculator.currentCategory);
          this.showNotification('Calculator reset successfully!', 'info');
        }
      });
    }
  }

  switchCategory(categoryKey) {
    // Update active tab
    document.querySelectorAll('.category-tab').forEach(tab => {
      tab.classList.remove('active');
    });
    document.querySelector(`[data-category="${categoryKey}"]`).classList.add('active');

    // Load category content
    this.loadCategory(categoryKey);
    this.calculator.currentCategory = categoryKey;
  }

  loadCategory(categoryKey) {
    const category = leedCategories[categoryKey];
    const content = document.getElementById('category-content');
    
    if (!content || !category) return;

    content.innerHTML = `
      <div class="space-y-6">
        <div class="bg-gradient-to-r from-${category.color}-50 to-${category.color}-100 rounded-xl p-6 border border-${category.color}-200">
          <h3 class="text-xl font-bold text-gray-900 mb-2">${category.name}</h3>
          <p class="text-gray-600 mb-4">Maximum possible points: ${category.maxPoints}</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="text-center">
              <div class="text-2xl font-bold text-${category.color}-600" id="cat-earned-${categoryKey}">0</div>
              <div class="text-sm text-gray-600">Points Earned</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-gray-600">${category.maxPoints}</div>
              <div class="text-sm text-gray-600">Points Possible</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-purple-600" id="cat-percent-${categoryKey}">0%</div>
              <div class="text-sm text-gray-600">Completion</div>
            </div>
          </div>
        </div>

        ${category.prerequisites.length > 0 ? `
        <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div class="bg-red-50 px-6 py-4 border-b border-red-100">
            <h4 class="text-lg font-semibold text-red-800 flex items-center">
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
              </svg>
              Prerequisites (Required)
            </h4>
          </div>
          <div class="p-6 space-y-4">
            ${category.prerequisites.map(prereq => `
              <div class="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <label class="flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    class="w-5 h-5 text-red-600 rounded focus:ring-red-500"
                    data-name="prerequisite-${prereq.id}"
                    data-description="Mark prerequisite ${prereq.name} as completed"
                    data-prereq="${prereq.id}"
                    data-category="${categoryKey}"
                    ${this.calculator.progress[categoryKey]?.prerequisites[prereq.id] ? 'checked' : ''}
                  >
                  <span class="ml-3 text-sm font-medium text-gray-900">${prereq.name}</span>
                </label>
                <div class="flex-1">
                  <p class="text-sm text-gray-600">${prereq.description}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        ` : ''}

        <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div class="bg-${category.color}-50 px-6 py-4 border-b border-${category.color}-100">
            <h4 class="text-lg font-semibold text-${category.color}-800 flex items-center">
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              Available Credits
            </h4>
          </div>
          <div class="p-6 space-y-4">
            ${category.credits.map(credit => `
              <div class="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg hover:border-${category.color}-300 transition-colors duration-200">
                <div class="flex-shrink-0">
                  <div class="w-12 h-12 bg-${category.color}-100 rounded-lg flex items-center justify-center">
                    <span class="text-${category.color}-600 font-bold">${credit.points}</span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <h5 class="text-sm font-semibold text-gray-900 mb-1">${credit.name}</h5>
                  <p class="text-sm text-gray-600 mb-3">${credit.description}</p>
                  <div class="flex items-center space-x-4">
                    <label class="text-sm font-medium text-gray-700">Points Earned:</label>
                    <select 
                      class="credit-select px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-${category.color}-500 focus:border-${category.color}-500"
                      data-name="credit-${credit.id}-select"
                      data-description="Select points earned for credit ${credit.name}"
                      data-credit="${credit.id}"
                      data-category="${categoryKey}"
                      data-max-points="${credit.points}"
                    >
                      ${Array.from({length: credit.points + 1}, (_, i) => `
                        <option value="${i}" ${this.calculator.progress[categoryKey]?.credits[credit.id] === i ? 'selected' : ''}>${i}</option>
                      `).join('')}
                    </select>
                    <span class="text-sm text-gray-500">/ ${credit.points} pts</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Add event listeners for the newly created elements
    this.setupCategoryEventListeners(categoryKey);
    this.updateCategoryStats(categoryKey);
  }

  setupCategoryEventListeners(categoryKey) {
    // Prerequisites
    document.querySelectorAll(`input[data-category="${categoryKey}"][data-prereq]`).forEach(checkbox => {
      checkbox.addEventListener('change', (e) => {
        const prereqId = e.target.dataset.prereq;
        this.calculator.updatePrerequisite(categoryKey, prereqId, e.target.checked);
        this.updateDashboard();
      });
    });

    // Credits
    document.querySelectorAll(`select[data-category="${categoryKey}"][data-credit]`).forEach(select => {
      select.addEventListener('change', (e) => {
        const creditId = e.target.dataset.credit;
        const points = parseInt(e.target.value);
        this.calculator.updateCredit(categoryKey, creditId, points);
        this.updateCategoryStats(categoryKey);
        this.updateDashboard();
        this.updateCertificationLevel();
        this.updateProgressDashboard();
      });
    });
  }

  updateCategoryStats(categoryKey) {
    const stats = this.calculator.getCategoryPoints(categoryKey);
    
    const earnedEl = document.getElementById(`cat-earned-${categoryKey}`);
    const percentEl = document.getElementById(`cat-percent-${categoryKey}`);
    
    if (earnedEl) earnedEl.textContent = stats.earned;
    if (percentEl) percentEl.textContent = `${stats.percentage}%`;

    // Update main category summary
    const categoryEarned = document.getElementById('category-earned');
    const categoryPossible = document.getElementById('category-possible');
    const categoryPercentage = document.getElementById('category-percentage');
    const categoryStatus = document.getElementById('category-status');

    if (categoryEarned) categoryEarned.textContent = stats.earned;
    if (categoryPossible) categoryPossible.textContent = stats.possible;
    if (categoryPercentage) categoryPercentage.textContent = `${stats.percentage}%`;
    if (categoryStatus) {
      let status = 'Not Started';
      if (stats.percentage === 100) status = 'Complete';
      else if (stats.percentage > 0) status = 'In Progress';
      categoryStatus.textContent = status;
    }
  }

  updateDashboard() {
    const totalPoints = this.calculator.getTotalPoints();
    
    // Update project overview
    const currentPointsEl = document.getElementById('current-points');
    const progressPercentageEl = document.getElementById('progress-percentage');
    
    if (currentPointsEl) currentPointsEl.textContent = totalPoints;
    if (progressPercentageEl) {
      const percentage = Math.round((totalPoints / 110) * 100); // 110 is max possible points
      progressPercentageEl.textContent = `${percentage}%`;
    }

    // Update category counts
    let completed = 0, inProgress = 0, notStarted = 0;
    
    _.forEach(leedCategories, (category, key) => {
      const stats = this.calculator.getCategoryPoints(key);
      if (stats.percentage === 100) completed++;
      else if (stats.percentage > 0) inProgress++;
      else notStarted++;
    });

    const completedEl = document.getElementById('completed-categories');
    const progressEl = document.getElementById('progress-categories');
    const pendingEl = document.getElementById('pending-categories');

    if (completedEl) completedEl.textContent = `${completed}/7`;
    if (progressEl) progressEl.textContent = inProgress;
    if (pendingEl) pendingEl.textContent = notStarted;
  }

  updateCertificationLevel() {
    const totalPoints = this.calculator.getTotalPoints();
    const certification = this.calculator.getCertificationLevel(totalPoints);
    
    // Update total points display
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.textContent = totalPoints;

    // Update current level
    const currentLevelEl = document.getElementById('current-level');
    if (currentLevelEl) currentLevelEl.textContent = certification.level;

    // Update points to next level
    const pointsToNextEl = document.getElementById('points-to-next');
    if (pointsToNextEl) {
      if (certification.next) {
        pointsToNextEl.textContent = `${certification.next.points} points needed for ${certification.next.level}`;
      } else {
        pointsToNextEl.textContent = 'Highest level achieved!';
      }
    }

    // Update progress circle
    const progressCircle = document.getElementById('progress-circle');
    if (progressCircle) {
      const percentage = Math.min((totalPoints / 110) * 100, 100);
      const circumference = 314;
      const offset = circumference - (percentage / 100) * circumference;
      progressCircle.style.strokeDashoffset = offset;
    }

    // Update certification level indicators
    document.querySelectorAll('.certification-level').forEach(level => {
      level.classList.remove('active');
    });

    let activeLevel = 'certified-level';
    if (totalPoints >= 80) activeLevel = 'platinum-level';
    else if (totalPoints >= 60) activeLevel = 'gold-level';
    else if (totalPoints >= 50) activeLevel = 'silver-level';
    else if (totalPoints >= 40) activeLevel = 'certified-level';

    const activeLevelEl = document.getElementById(activeLevel);
    if (activeLevelEl && totalPoints >= 40) {
      activeLevelEl.classList.add('active');
    }

    // Update points needed for each level
    const levels = [
      { id: 'certified-level', points: 40 },
      { id: 'silver-level', points: 50 },
      { id: 'gold-level', points: 60 },
      { id: 'platinum-level', points: 80 }
    ];

    levels.forEach(level => {
      const levelEl = document.getElementById(level.id);
      if (levelEl) {
        const pointsNeeded = Math.max(0, level.points - totalPoints);
        const neededEl = levelEl.querySelector('.text-gray-400');
        if (neededEl) {
          if (pointsNeeded === 0 && totalPoints >= level.points) {
            neededEl.textContent = 'Achieved!';
            neededEl.classList.remove('text-gray-400');
            neededEl.classList.add('text-emerald-600', 'font-semibold');
          } else {
            neededEl.textContent = `${pointsNeeded} pts needed`;
          }
        }
      }
    });
  }

  updateProgressDashboard() {
    document.querySelectorAll('.category-progress').forEach(progressEl => {
      const category = progressEl.dataset.category;
      const stats = this.calculator.getCategoryPoints(category);
      
      const earnedEl = progressEl.querySelector('.earned');
      const progressBar = progressEl.querySelector('.bg-emerald-500, .bg-blue-500, .bg-orange-500, .bg-purple-500, .bg-teal-500, .bg-pink-500, .bg-indigo-500');
      
      if (earnedEl) earnedEl.textContent = stats.earned;
      if (progressBar) {
        progressBar.style.width = `${stats.percentage}%`;
      }
    });
  }

  exportReport() {
    const data = this.calculator.exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `leed-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    this.showNotification('Report exported successfully!', 'success');
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300 transform translate-x-full`;
    
    const colors = {
      success: 'bg-emerald-500 text-white',
      error: 'bg-red-500 text-white',
      info: 'bg-blue-500 text-white',
      warning: 'bg-amber-500 text-white'
    };
    
    notification.className += ` ${colors[type]}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
      notification.classList.add('translate-x-full');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new LEEDTrackerApp();
});
