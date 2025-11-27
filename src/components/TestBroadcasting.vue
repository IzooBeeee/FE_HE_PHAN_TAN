<template>
  <div class="test-broadcasting">
    <h2>Test Broadcasting</h2>
    <p>Connection: {{ connectionStatus }}</p>
    <button @click="testSubscribe">Test Subscribe</button>
    <div v-if="lastEvent">
      <h3>Last Event:</h3>
      <pre>{{ JSON.stringify(lastEvent, null, 2) }}</pre>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TestBroadcasting',
  data() {
    return {
      connectionStatus: 'Connecting...',
      lastEvent: null,
    };
  },

  mounted() {
    // Check connection
    this.$echo.connector.pusher.connection.bind('connected', () => {
      this.connectionStatus = '✅ Connected';
      console.log('Connected to Reverb!');
    });

    this.$echo.connector.pusher.connection.bind('disconnected', () => {
      this.connectionStatus = '❌ Disconnected';
    });
  },

  methods: {
    testSubscribe() {
      const userId = 1; // Thay bằng ID user thật
      
      console.log(`Subscribing to khach-hang.${userId}...`);
      
      this.$echo.private(`khach-hang.${userId}`)
        .listen('.don-hang.da-nhan', (data) => {
          console.log('✅ Event received:', data);
          this.lastEvent = data;
          alert(`Nhận được event: ${data.message}`);
        })
        .listen('.don-hang.da-xong', (data) => {
          console.log('✅ Event received:', data);
          this.lastEvent = data;
          alert(`Nhận được event: ${data.message}`);
        });

      alert('Đã subscribe! Bây giờ trigger event từ backend để test.');
    }
  }
};
</script>

<style scoped>
.test-broadcasting {
  padding: 20px;
}

button {
  background: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin: 10px 0;
}

button:hover {
  background: #45a049;
}

pre {
  background: #f5f5f5;
  padding: 15px;
  border-radius: 5px;
  overflow: auto;
}
</style>

