import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

window.Pusher = Pusher;

// Hàm lấy token động dựa vào user type
function getToken() {
    // Thử lấy token từ các key khác nhau
    const token = localStorage.getItem('quan_an_login') || 
                  localStorage.getItem('khach_hang_login') || 
                  localStorage.getItem('shipper_login') || 
                  localStorage.getItem('token') || 
                  '';
    
    // Log token để debug (chỉ trong development)
    if (import.meta.env.DEV && token) {
        console.log('🔑 Token found:', token.substring(0, 20) + '...');
    }
    
    return token;
}

// Hàm update token động khi subscribe
function updateEchoToken() {
    const token = getToken();
    if (echo.connector && echo.connector.pusher) {
        // Update auth headers
        if (echo.connector.options && echo.connector.options.auth) {
            echo.connector.options.auth.headers = {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
            };
        }
    }
}

const echo = new Echo({
    broadcaster: 'reverb',
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: import.meta.env.VITE_REVERB_HOST,
    wsPort: import.meta.env.VITE_REVERB_PORT ?? 8080,
    wssPort: import.meta.env.VITE_REVERB_PORT ?? 443,
    forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? 'https') === 'https',
    enabledTransports: ['ws', 'wss'],
    
    // Authentication cho private channels
    auth: {
        headers: {
            'Authorization': `Bearer ${getToken()}`,
            'Accept': 'application/json',
        }
    },
    
    // Endpoint để authorize private channels
    authEndpoint: `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/broadcasting/auth`,
});

// Connection state monitoring (optional - để debug)
if (echo.connector && echo.connector.pusher) {
    const pusher = echo.connector.pusher;
    
    pusher.connection.bind('connected', () => {
        console.log('✅ Connected to Reverb server!');
    });
    
    pusher.connection.bind('error', (error) => {
        console.error('❌ Reverb connection error:', error);
        
        if (error && error.code === 4001) {
            console.error('🔴 Error 4001: Application does not exist');
            console.error('💡 Fix: Ensure VITE_REVERB_APP_KEY matches REVERB_APP_KEY in backend .env');
        }
    });
    
    // Listen for authorization errors
    pusher.connection.bind('pusher:error', (error) => {
        if (error && error.status === 404) {
            console.error('🔴 404 Error: Broadcasting auth endpoint not found');
            console.error('💡 Backend chưa có route /api/broadcasting/auth');
            console.error('💡 Xem file BACKEND_SETUP_BROADCASTING_AUTH.md để setup');
        } else if (error && error.status === 403) {
            console.error('🔴 403 Error: Broadcasting authorization failed');
            console.error('💡 Backend từ chối quyền truy cập channel');
            console.error('💡 Token hiện tại:', getToken() ? getToken().substring(0, 20) + '...' : 'KHÔNG CÓ TOKEN');
            console.error('💡 Nguyên nhân có thể:');
            console.error('   1. Token không hợp lệ hoặc đã hết hạn');
            console.error('   2. User không có quyền truy cập channel');
            console.error('   3. Channel authorization logic return false');
            console.error('   4. Middleware không authenticate được user');
            console.error('💡 Xem file FIX_403_BROADCASTING_AUTH.md để fix');
            console.error('💡 BACKEND CẦN FIX: routes/api.php và routes/channels.php');
        }
    });
    
    // Listen for subscription errors
    pusher.bind('pusher:subscription_error', (status) => {
        if (status === 403) {
            console.error('🔴 Subscription Error 403: Không thể subscribe channel');
            console.error('💡 Có thể do:');
            console.error('   - Channel authorization return false');
            console.error('   - Token không hợp lệ');
            console.error('   - User không có quyền');
        }
    });
}

// Export function để update token
export function updateToken() {
    updateEchoToken();
}

// Export function để get token
export function getCurrentToken() {
    return getToken();
}

export default echo;

