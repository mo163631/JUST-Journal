<template>
  <div class="reviewer-dashboard">

    <!-- ======================= APP BAR ======================= -->
    <header class="appbar">
      <div class="appbar-inner">

        <!-- Left Navigation -->
        <nav class="tabs">
          <button class="tab active">Home</button>
          <button class="tab">Review Papers</button>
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

    <!-- ======================= WELCOME SECTION ======================= -->
    <section class="welcome-card">
      <h2>Welcome, Reviewer Name</h2>
      <p>Please review the general peer-review policies below</p>
    </section>

    <!-- ======================= POLICIES ======================= -->
    <section class="policies-card">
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

  </div>
</template>

<script>
export default {
  name: "ReviewerDashboard",
};
</script>

<style scoped>
/* GLOBAL PAGE */
.reviewer-dashboard {
  max-width: 900px;
  margin: auto;
  padding: 25px;
  font-family: "Segoe UI", sans-serif;
}

/* ------------------- APP BAR ------------------- */
.appbar {
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 12px 0;
  margin-bottom: 25px;
  position: sticky;
  top: 0;
  z-index: 10;
}

.appbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* NAV TABS */
.tabs {
  display: flex;
  gap: 20px;
}

.tab {
  background: none;
  border: none;
  color: #475569;
  font-size: 15px;
  cursor: pointer;
  padding-bottom: 6px;
  transition: 0.3s;
}

.tab.active {
  color: #1b396a;
  font-weight: 600;
  border-bottom: 2px solid #1b396a;
}

/* ACTIONS AREA */
.actions {
  display: flex;
  align-items: center;
  gap: 18px;
}

/* NOTIFICATION ICON */
.notif {
  position: relative;
  font-size: 18px;
  color: #475569;
  cursor: pointer;
}

.badge {
  position: absolute;
  top: -6px;
  right: -6px;
  background: #ef4444;
  color: white;
  font-size: 10px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* AVATAR */
.avatar {
  width: 38px;
  height: 38px;
  background: #1b396a;
  color: white;
  border-radius: 50%;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ------------------- WELCOME CARD ------------------- */
.welcome-card {
  background: #f1f5f9;
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  margin-bottom: 25px;
}

.welcome-card h2 {
  color: #1b396a;
  font-size: 24px;
  margin-bottom: 8px;
}

.welcome-card p {
  color: #64748b;
  font-size: 15px;
}

/* ------------------- POLICIES CARD ------------------- */
.policies-card {
  background: white;
  padding: 28px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

.policies-card h3 {
  color: #1b396a;
  font-size: 20px;
  margin-bottom: 18px;
}

.policies-card ul {
  padding-left: 20px;
  line-height: 1.7;
  color: #475569;
}

.policies-card li {
  margin-bottom: 10px;
}
</style>

<link rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
