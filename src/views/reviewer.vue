<template>
  <div class="reviewer-dashboard">

    <!-- ======================= APP BAR ======================= -->
    <header class="appbar">
      <div class="appbar-inner">

        <!-- Left Navigation -->
        <nav class="tabs">
          <button 
            class="tab" 
            :class="{active: activeTab === 'home'}" 
            @click="activeTab = 'home'"
          >Home</button>

          <button 
            class="tab" 
            :class="{active: activeTab === 'review'}" 
            @click="activeTab = 'review'"
          >Review Papers</button>
        </nav>

        <!-- Right Side -->
        <div class="actions">

          <!-- Notification -->
          <div class="notif">
            <i class="fas fa-bell">🔔</i>
            <span class="badge">5</span>
          </div>

          <!-- Avatar -->
          <div class="avatar">R</div>

        </div>
      </div>
    </header>

    <!-- ======================= HOME SECTION ======================= -->
    <section v-if="activeTab === 'home'" class="welcome-card">
      <h2>Welcome, Reviewer Name</h2>
      <p>Please review the general peer-review policies below</p>
    </section>

    <section v-if="activeTab === 'home'" class="policies-card">
      <h3>Please conduct the peer-review process according to scientific principles.</h3>
      <p>The peer-review of a scientific research paper or scholarly work should not be conducted arbitrarily; rather, it must be based on criteria and guidelines established by expert reviewers. These criteria aim to eliminate randomness and inconsistency in the review process, prevent reviewer bias toward any researcher, reduce contradictions in reviewers’ final judgments, and ensure transparency and integrity in evaluating scientific or scholarly work. The main scientific foundations for evaluating research can be summarized as follows:</p>
      <ul>
        <li>Review based on the completeness of the research: verifying that the scientific research or scholarly work contains all required elements from the first page to the final section.</li>
        <li>Review based on the presence and quality of research components: evaluating each section individually to ensure it is accurate and properly written, including the research title, research problem, objectives and significance, chapters, tables, and indexes.</li>
        <li>Review based on citation and referencing practices: assessing the percentage of cited material and determining its appropriateness, as well as evaluating whether the referencing method follows proper academic standards.</li>
        <li>Review based on the organization and formatting of the research: ensuring that the research follows a logical sequence and that its components are arranged according to standard scientific research principles.</li>
        <li>Review based on writing accuracy and technical correctness: confirming the absence of linguistic and typographical errors, and ensuring that the researcher has performed proper linguistic and grammatical proofreading.</li>
        <li>Review based on research ethics: verifying that the researcher adhered to ethical standards, ensuring the absence of plagiarism, and evaluating the objectivity, logic, honesty, and accuracy reflected in the scientific work.</li>
      </ul>
    </section>

    <!-- ======================= REVIEW PAPERS COMPONENT ======================= -->
    <ReviewPapers v-if="activeTab === 'review'" />

  </div>
</template>

<script>
import ReviewPapers from '@/components/reviewer/ReviewPapers.vue';


export default {
  name: "ReviewerDashboard",
  components: {
    ReviewPapers
  },
  data() {
    return {
      activeTab: 'home',
    };
  },
};
</script>

<style scoped>
/* ===== Reset & Base ===== */
body, html {
  margin: 0;
  padding: 0;
  font-family: 'Arial', sans-serif;
  background: #f9f9f9;
  color: #333;
}

/* ===== AppBar ===== */
.appbar {
  background: #1b396a;
  color: #fff;
  padding: 12px 20px;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.appbar-inner {
  max-width: 1400px;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Tabs */
.tabs {
  display: flex;
  gap: 15px;
}

.tab {
  background: transparent;
  border: none;
  color: #fff;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s;
}

.tab:hover,
.tab.active {
  background: rgba(255,255,255,0.2);
}

/* Actions: notifications and avatar */
.actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.notif {
  position: relative;
  font-size: 18px;
  cursor: pointer;
}

.badge {
  position: absolute;
  top: -5px;
  right: -8px;
  background: #FF5722;
  color: #fff;
  font-size: 10px;
  font-weight: bold;
  padding: 2px 5px;
  border-radius: 50%;
}

.avatar {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: #FF5722;
  color: #fff;
  font-weight: bold;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

/* ===== Welcome Card ===== */
.welcome-card {
  max-width: 1200px;
  margin: 20px auto;
  background: #fff;
  padding: 25px 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  text-align: center;
}

.welcome-card h2 {
  margin: 0 0 10px;
  font-size: 22px;
  color: #1b396a;
}

.welcome-card p {
  margin: 0;
  color: #555;
}

/* ===== Policies Card ===== */
.policies-card {
  max-width: 1200px;
  margin: 20px auto;
  background: #fff;
  padding: 25px 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.policies-card h3 {
  margin-top: 0;
  color: #1b396a;
  margin-bottom: 15px;
}

.policies-card p {
  color: #555;
  margin-bottom: 15px;
  line-height: 1.6;
}

.policies-card ul {
  padding-left: 20px;
  line-height: 1.6;
}

.policies-card ul li {
  margin-bottom: 8px;
}

/* ===== Responsive adjustments ===== */
@media screen and (max-width: 900px) {
  .tabs {
    flex-direction: column;
  }
  .welcome-card,
  .policies-card {
    padding: 20px;
  }
}
</style>

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">