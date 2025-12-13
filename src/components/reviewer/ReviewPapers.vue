<template>
  <section class="review-form">
    <h2>Research Papers for Review</h2>
    <table>
      <thead>
        <tr>
          <th>Research evaluation</th>
          <th>Research observations</th>
          <th>Research Title</th>
          <th>Research Type</th>
          <th>Research Field</th>
          <th>Research Description</th>
          <th>Research Presentation</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(paper, index) in papers" :key="paper.id">
          <td>
            <textarea
              placeholder="Add your observations..."
              v-model="paper.observations"
              rows="3"
              class="obs-input"
            ></textarea>
            <div class="buttons">
              <button 
                class="btn accept" 
                :disabled="paper.status === 'Accepted'" 
                @click="setStatus(index, 'Accepted')"
              >Accept</button>
              <button 
                class="btn reject" 
                :disabled="paper.status === 'Rejected'" 
                @click="setStatus(index, 'Rejected')"
              >Reject</button>
            </div>
            <div v-if="paper.status" class="status" :class="paper.status.toLowerCase()">
              Status: {{ paper.status }}
            </div>
          </td>
          <td>{{ paper.observations }}</td>
          <td>{{ paper.title }}</td>
          <td>{{ paper.type }}</td>
          <td>{{ paper.field }}</td>
          <td>{{ paper.description }}</td>
          <td>{{ paper.presentation }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script>
export default {
  name: "ReviewPapers",
  data() {
    return {
      papers: [
        {
          id: 1,
          title: 'Impact of AI on Education',
          type: 'Research Article',
          field: 'Computer Science',
          description: 'Study on AI usage in educational tools',
          presentation: 'PDF',
          observations: '',
          status: null,
        },
        {
          id: 2,
          title: 'Renewable Energy Sources',
          type: 'Review Article',
          field: 'Environmental Science',
          description: 'Comprehensive review of renewable sources',
          presentation: 'PowerPoint',
          observations: '',
          status: null,
        },
        {
          id: 3,
          title: 'Quantum Computing Algorithms',
          type: 'Research Article',
          field: 'Physics',
          description: 'Algorithms for quantum computers',
          presentation: 'PDF',
          observations: '',
          status: null,
        },
      ],
    };
  },
  methods: {
    setStatus(index, status) {
      this.papers[index].status = status;
    }
  }
};
</script>

<style scoped>
.review-form {
  max-width: 1200px;
  margin: 20px auto;
  background: #fff;
  border-radius: 8px;
  padding: 15px 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
.review-form h2 {
  color: #1b396a;
  margin-bottom: 15px;
}
table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  word-wrap: break-word;
}
th, td {
  border: 1px solid #333;
  padding: 8px 10px;
  text-align: left;
  vertical-align: top;
}
th {
  background: #f1f1f1;
  font-weight: 600;
}
.obs-input {
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 8px;
  padding: 6px 8px;
  resize: vertical;
}
.buttons {
  display: flex;
  gap: 8px;
}
.btn {
  padding: 6px 12px;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  color: #fff;
}
.btn.accept {
  background-color: #28a745; /* أخضر */
}
.btn.reject {
  background-color: #dc3545; /* أحمر */
}
.btn:disabled {
  background-color: #999;
  cursor: not-allowed;
}
.status {
  margin-top: 8px;
  font-weight: bold;
}
.status.accepted {
  color: #28a745;
}
.status.rejected {
  color: #dc3545;
}
</style>