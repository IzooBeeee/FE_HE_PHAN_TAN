<template>
  <TransitionGroup name="notification" tag="div" class="notification-container">
    <div
      v-for="notification in notifications"
      :key="notification.id"
      :class="['notification-toast', `notification-${notification.type}`]"
      @click="removeNotification(notification.id)"
    >
      <div class="notification-content">
        <span class="notification-icon">
          <span v-if="notification.type === 'success'">✅</span>
          <span v-else-if="notification.type === 'error'">❌</span>
          <span v-else-if="notification.type === 'warning'">⚠️</span>
          <span v-else>ℹ️</span>
        </span>
        <span class="notification-message">{{ notification.message }}</span>
      </div>
      <button class="notification-close" @click.stop="removeNotification(notification.id)">
        ×
      </button>
    </div>
  </TransitionGroup>
</template>

<script>
export default {
  name: 'GlobalNotification',
  data() {
    return {
      notifications: []
    };
  },
  mounted() {
    // Listen cho custom event
    window.addEventListener('show-notification', (e) => {
      const notification = {
        id: Date.now() + Math.random(),
        message: e.detail.message,
        type: e.detail.type || 'info',
        duration: e.detail.duration || 5000
      };

      this.notifications.push(notification);

      setTimeout(() => {
        this.removeNotification(notification.id);
      }, notification.duration);
    });
  },
  beforeUnmount() {
    // Cleanup event listener
    window.removeEventListener('show-notification', this.handleNotification);
  },
  methods: {
    removeNotification(id) {
      const index = this.notifications.findIndex(n => n.id === id);
      if (index > -1) {
        this.notifications.splice(index, 1);
      }
    }
  }
};
</script>

<style scoped>
.notification-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  pointer-events: none;
}

.notification-toast {
  min-width: 300px;
  max-width: 400px;
  padding: 16px 20px;
  margin-bottom: 12px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: all;
  cursor: pointer;
  transition: all 0.3s ease;
}

.notification-toast:hover {
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.notification-success {
  border-left: 4px solid #4CAF50;
}

.notification-error {
  border-left: 4px solid #f44336;
}

.notification-warning {
  border-left: 4px solid #ff9800;
}

.notification-info {
  border-left: 4px solid #2196F3;
}

.notification-content {
  display: flex;
  align-items: center;
  flex: 1;
}

.notification-icon {
  font-size: 20px;
  margin-right: 12px;
}

.notification-message {
  font-size: 14px;
  color: #333;
  line-height: 1.4;
  flex: 1;
}

.notification-close {
  background: none;
  border: none;
  font-size: 24px;
  color: #999;
  cursor: pointer;
  padding: 0;
  margin-left: 12px;
  line-height: 1;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.notification-close:hover {
  color: #333;
}

.notification-enter-active,
.notification-leave-active {
  transition: all 0.3s ease;
}

.notification-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.notification-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>

