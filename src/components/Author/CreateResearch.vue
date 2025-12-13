<template>
  <div class="create-research">
    <h3>Create New Research</h3>
    <form @submit.prevent="submitResearch">

      <!-- Research Title -->
      <div class="form-group">
        <label for="title">Research Title:</label>
        <input type="text" id="title" v-model="research.title" required />
      </div>

      <!-- Research Type -->
      <div class="form-group">
        <label for="type">Research Type:</label>
        <select id="type" v-model="research.type" required>
          <option disabled value="">Select Type</option>
          <option>Original Research</option>
          <option>Review</option>
          <option>Case Study</option>
          <option>Short Communication</option>
        </select>
      </div>

      <!-- Research Field -->
      <div class="form-group">
        <label for="field">Research Field:</label>
        <input type="text" id="field" v-model="research.field" required />
      </div>

      <!-- Research Description -->
      <div class="form-group">
        <label for="description">Research Description:</label>
        <textarea id="description" v-model="research.description" rows="4" required></textarea>
      </div>

      <!-- File Upload -->
      <div class="form-group">
        <label for="file">Upload File:</label>
        <input type="file" id="file" @change="handleFileUpload" required />
      </div>

      <!-- Agree to Publication Policy -->
      <div class="form-group policy-check">
        <input type="checkbox" id="agree" v-model="research.agree" required />
        <label for="agree">I agree to the publication policy</label>
      </div>

      <!-- Submit Button -->
      <button type="submit" class="btn-primary">Submit Research</button>
    </form>
  </div>
</template>

<script>
export default {
  name: "CreateResearch",
  data() {
    return {
      research: {
        title: "",
        type: "",
        field: "",
        description: "",
        file: null,
        agree: false
      }
    };
  },
  methods: {
    handleFileUpload(event) {
      this.research.file = event.target.files[0];
    },
    submitResearch() {
      if (!this.research.agree) {
        alert("You must agree to the publication policy before submitting.");
        return;
      }
      // هنا يمكنك إضافة كود إرسال البيانات إلى API
      console.log("Submitting research:", this.research);
      alert("Research submitted successfully!");
      // إعادة ضبط الفورم
      this.research = {
        title: "",
        type: "",
        field: "",
        description: "",
        file: null,
        agree: false
      };
      this.$refs.fileInput.value = "";
    }
  }
};
</script>

<style scoped>
.create-research {
  background: #fff;
  padding: 20px;
  border-radius: 6px;
  box-shadow: 0 0 8px rgba(0,0,0,0.1);
  max-width: 700px;
  margin: 20px auto;
}

.form-group {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

label {
  font-weight: 500;
  margin-bottom: 5px;
}

input[type="text"],
select,
textarea,
input[type="file"] {
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

textarea {
  resize: vertical;
}

.policy-check {
  flex-direction: row;
  align-items: center;
}

.policy-check label {
  margin-left: 8px;
  font-weight: 400;
}

.btn-primary {
  background: #1b396a;
  color: #fff;
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.btn-primary:hover {
  background: #12264c;
}
</style>