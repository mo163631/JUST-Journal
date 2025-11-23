<template>
  <div class="editor-dashboard">

    <!-- ==================== APP BAR ==================== -->
    <header class="appbar">
      <div class="appbar-container">

        <!-- Left Side: Tabs -->
        <nav class="tabs">
          <a href="#" class="tab home">Home</a>
          <a href="#" class="tab">View All Research</a>
          <a href="#" class="tab">Send Research for Review</a>
          <a href="#" class="tab">Final Decision</a>
          <a href="#" class="tab">Researcher Promotion</a>
          <a href="#" class="tab">Visitor Reviews</a>
        </nav>

        <!-- Right Side: Notifications -->
        <div class="appbar-actions">
          <div class="notif-icon">
            <i class="fas fa-bell"></i>
            <span class="notif-badge">5</span>
          </div>
          <div class="user-avatar">E</div>
        </div>

      </div>
    </header>

    <!-- ==================== WELCOME AND INFO ==================== -->
    <div class="welcome-box">
      <div class="welcome-content">
        <h2>Welcome, Editor, to JUST Journal</h2>
        <p>You have the following main responsibilities:</p>
        <ul class="responsibilities-list">
          <li>Receive research submissions from publishers.</li>
          <li>Send research papers for peer review.</li>
          <li>Receive reviewers' decisions and comments on the research.</li>
          <li>Give final decisions on research submissions.</li>
          <li>Promote researchers to reviewers within the journal.</li>
        </ul>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: "EditorDashboard",
};
</script>

<style scoped>
/* GENERAL PAGE LAYOUT */
.editor-dashboard {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px 40px;
  font-family: "Segoe UI", Roboto, -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: #f8fafc;
  min-height: 100vh;
}

/* ==================== APP BAR ==================== */
.appbar {
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  padding: 12px 0;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
}

.appbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Tabs */
.tabs {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
}

.tab {
  font-size: 15px;
  font-weight: 500;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 8px 0;
  position: relative;
  white-space: nowrap;
}

.tab:hover {
  color: #1b396a;
}

.tab.home::after {
  content: '';
  position: absolute;
  bottom: -13px;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #1b396a, #3b82f6);
  border-radius: 2px;
}

/* Right side: Notification + Avatar */
.appbar-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

/* Bell Icon */
.notif-icon {
  font-size: 18px;
  color: #64748b;
  cursor: pointer;
  position: relative;
  transition: color 0.3s;
}

.notif-icon:hover {
  color: #1b396a;
}

.notif-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: #ef4444;
  color: white;
  font-size: 10px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

/* Avatar */
.user-avatar {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #1b396a, #3b82f6);
  color: white;
  font-weight: bold;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: default;
  user-select: none;
}

/* ==================== BREADCRUMB ==================== */
.breadcrumb {
  color: #64748b;
  margin: 20px 0 30px;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.breadcrumb .current {
  color: #1b396a;
  font-weight: 500;
}

/* ==================== WELCOME BOX ==================== */
.welcome-box {
  background: white;
  border-radius: 16px;
  padding: 30px 30px 30px 40px;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
  margin-bottom: 40px;
  color: #475569;
}

.welcome-content h2 {
  font-size: 24px;
  color: #1b396a;
  margin-bottom: 16px;
  font-weight: 600;
}

.welcome-content p {
  font-size: 16px;
  margin-bottom: 20px;
  color: #64748b;
}

.responsibilities-list {
  list-style: none;
  padding-left: 20px;
}

.responsibilities-list li {
  margin-bottom: 12px;
  position: relative;
  padding-left: 20px;
  line-height: 1.6;
  color: #475569;
}

.responsibilities-list li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: #3b82f6;
  font-weight: bold;
  font-size: 20px;
  line-height: 1;
}

/* Responsive */
@media (max-width: 768px) {
  .appbar-container {
    padding: 0 15px;
  }

  .tabs {
    gap: 15px;
    flex-wrap: wrap;
  }
}

@media (max-width: 480px) {
  .tab {
    font-size: 14px;
  }
  
  .welcome-content h2 {
    font-size: 20px;
  }
}
</style>

<!-- Font Awesome for Icons -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
