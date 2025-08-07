<template>
    <nav class="navbar">
      <div class="navbar-container">
        <div class="navbar-left">
          <router-link to="/">
            <img 
              src="@/assets/logo.png"
              alt="Logo" 
              class="navbar-logo"
            >
          </router-link>
        </div>

        <button 
          class="mobile-menu-toggle"
          @click="toggleMenu"
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>

        <div class="navbar-right desktop-menu">
          <router-link to="/chat" class="nav-icon">
            <img 
              src="@/assets/chatbot-icon-concept.png"              
              alt="CCL Assistant"
              class="assistant-icon"
              style="max-height: 40 px; max-width: 40px;"
            >
          </router-link>
          <router-link to="/" class="nav-link">Search</router-link>
          <router-link to="/upload" class="nav-link">Settings</router-link>
        </div>
      </div>

      <!-- Mobile menu inside navbar container -->
      <div class="mobile-menu" v-if="isMenuOpen">
        <router-link to="/" class="mobile-nav-link" @click="closeMenu">Search</router-link>
        <router-link to="/upload" class="mobile-nav-link" @click="closeMenu">Settings</router-link>
        <router-link to="/chat" class="mobile-nav-link" @click="closeMenu">Chat</router-link>
      </div>
    </nav>
</template>

<script>
export default {
  data() {
    return {
      isMenuOpen: false
    }
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen
    },
    closeMenu() {
      this.isMenuOpen = false
    }
  },
  watch: {
    $route() {
      this.closeMenu()
    }
  }
}
</script>


<style scoped>
.navbar {
  background-color: #f2f0f5;
  box-shadow: 0 2px 2px -1px rgba(0, 0, 0, 0.1);
  padding: 0.8rem 0;
  position: relative;
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.navbar-left a {
  display: flex;
  border-radius: 12px;
  overflow: hidden;
}

.navbar-logo {
  width: 120px; /* Adjusted for better desktop size */
  height: 60px; /* Adjusted for better desktop size */
  object-fit: cover;
  border-radius: 12px;
  transition: transform 0.3s ease;
}

.desktop-menu {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-link {
  color: #4c1d95;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  transition: all 0.3s ease;
}

.nav-link:hover {
  background-color: rgba(76, 29, 149, 0.1);
  transform: translateY(-1px);
}

.mobile-menu-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #4c1d95;
  cursor: pointer;
  padding: 0.5rem;
}

/* Mobile Styles */
@media (max-width: 768px) {
  .navbar {
    position: relative;
    padding: 0.5rem 0;
  }

  .navbar-container {
    width: 100%;
    padding: 0 1rem;
  }

  .navbar-logo {
    width: 80px; /* Slightly larger than previous mobile size */
    height: 50px; /* Slightly larger than previous mobile size */
    border-radius: 8px;
  }

  .desktop-menu {
    display: none;
  }

  .mobile-menu-toggle {
    display: block;
  }

  .mobile-menu {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background-color: #f2f0f5;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    z-index: 1000;
  }

  .mobile-nav-link {
    display: block;
    padding: 1rem;
    color: #4c1d95;
    text-decoration: none;
    text-align: center;
    border-top: 1px solid rgba(76, 29, 149, 0.1);
  }

  .mobile-nav-link:last-child {
    border-bottom: 1px solid rgba(76, 29, 149, 0.1);
  }

  /* Add new icon styles */
.nav-icon {
  display: flex;
  padding: 0.25rem;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.nav-icon:hover {
  background-color: rgba(76, 29, 149, 0.1);
  transform: translateY(-1px);
}

.assistant-icon {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

/* Adjust desktop menu spacing */
.desktop-menu {
  gap: 1.5rem;
}

/* Mobile menu addition */
@media (max-width: 768px) {
  .mobile-nav-link:last-child {
    border-bottom: none;
  }
}
}
</style>