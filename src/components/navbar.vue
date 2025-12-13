<template>
  <nav class="navbar">
    <div class="nav-container">
      <div class="nav-brand">
        <h1 class="logo">JUST Journal</h1>
        <span class="tagline">Scientific Research Publishing</span>
      </div>

      <!-- روابط الصفحات -->
      <ul class="nav-links" v-if="showLinks">
        <router-link to="/" class="nav-link" active-class="active-link"
          >Home</router-link
        >
        <router-link to="/about" class="nav-link" active-class="active-link"
          >About</router-link
        >
        <router-link to="/policies" class="nav-link" active-class="active-link"
          >Policies</router-link
        >
      </ul>

      <!-- البحث -->
      <div class="search-box" v-if="showSearch">
        <input type="text" placeholder="Search articles..." />
        <button>Search</button>
      </div>

      <!-- أزرار الدخول -->
      <div class="nav-actions" v-if="showAuth">
        <router-link to="/login" class="btn-outline">Login</router-link>
        <router-link to="/signup" class="btn-primary">Sign Up</router-link>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "Navbar",
  props: {
    showLinks: {
      type: Boolean,
      default: true,
    },
    showSearch: {
      type: Boolean,
      default: true,
    },
    showAuth: {
      type: Boolean,
      default: true,
    },
  },
};
</script>
<style>
.navbar {
  background: #ffffff;
  border-bottom: 1px solid #e2e2e2;
  padding: 15px 0;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-container {
  max-width: 1400px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  padding: 0 20px;
}

.logo {
  font-size: 28px;
  font-weight: bold;
  color: #1b396a;
}

.tagline {
  font-size: 12px;
  color: #555;
  display: block;
}

.nav-links {
  display: flex;
  gap: 25px;
}

.nav-link {
  font-weight: 500;
  color: #333;
  transition: 0.3s;
  position: relative;
}

.nav-link:hover {
  color: #1b396a;
}

/* الرابط النشط - اسم الصفحة الحالية */
.active-link {
  color: #1b396a; /* لون مختلف للصفحة الحالية */
  font-weight: bold;
}

/* يمكن إضافة خط سفلي صغير للرابط النشط - اختياري */
.active-link::after {
  content: "";
  display: block;
  height: 2px;
  background: #1b396a;
  width: 100%;
  margin-top: 4px;
  border-radius: 2px;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.search-box {
  display: flex;
  align-items: center;
  background: #f1f1f1;
  border-radius: 6px;
  overflow: hidden;
}

.search-box input {
  border: none;
  background: transparent;
  padding: 8px 12px;
  width: 160px;
  outline: none;
}

.search-box button {
  background: #1b396a;
  color: white;
  padding: 8px 12px;
  border: none;
  cursor: pointer;
}

.btn-primary,
.btn-outline {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
}

.btn-primary {
  background: #1b396a;
  color: white;
}

.btn-outline {
  border: 1px solid #1b396a;
  color: #1b396a;
  background: transparent;
}

.btn-outline:hover {
  background: #1b396a;
  color: white;
}
</style>

<!-- <template>
  <nav class="navbar">
    <div class="nav-container">
      <div class="nav-brand">
        <h1 class="logo">JUST Journal</h1>
        <span class="tagline">Scientific Research Publishing</span>
      </div>

      <ul class="nav-links">
        <router-link to="/" class="nav-link" exact>Home</router-link>
        <router-link to="/research" class="nav-link">Research</router-link>
          <router-link to="/authors" class="nav-link">Authors</router-link>
        <router-link to="/about" class="nav-link">About</router-link>
        <router-link to="/policies" class="nav-link">Policies</router-link>
      </ul>

      <div class="nav-actions">
        <div class="search-box">
          <input type="text" placeholder="Search articles..." />
          <button>Search</button>
        </div>

        <router-link to="/login" class="btn-outline">Login</router-link>
        <router-link to="/signup" class="btn-primary">Sign Up</router-link>
      </div>
    </div>
  </nav>
</template> -->
